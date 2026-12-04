#!/usr/bin/env node
/**
 * tests/run-tests.mjs (training-data-pipeline)
 *
 * Fake downloader + synthetic audit chains only — NO NETWORK.
 * Each case prints PASS/FAIL; exit 1 on any failure.
 */

import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';

import { createChain, appendEntry, serializeChain } from '../../router-phase2/lib/audit-chain.mjs';
import { openAuditLog } from '../../littlebrother/lib/audit-log.mjs';
import { harvestChain, harvestFile } from '../tools/exhaust-harvester.mjs';
import { classifyLicense, registerDataset, fakeDownloader } from '../lib/dataset-intake.mjs';
import { buildCorpus } from '../lib/corpus-builder.mjs';

const tmp = mkdtempSync(`${tmpdir()}/tdp-test-`);
let failures = 0;
function check(name, cond, extra = '') {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${cond ? '' : '  ' + extra}`);
  if (!cond) failures++;
}

// ---------- 1. Harvester: synthetic governed-router chain ----------
{
  const chain = createChain('test-router-genesis');
  const A = 'governed-router';
  const put = (action, detail, meta) => appendEntry(chain, { actor: A, action, detail, meta });

  // Task 1 — routed, verified, ok → gold
  put('route.intent', 'rename var x to const', { taskId: 't1' });
  put('route.evidence', 'complexity 1 (low)', { taskId: 't1', complexity: 1, bucket: 'low' });
  put('route.decision', 'cheap-1 (cheap) for low task', { taskId: 't1', model: 'cheap-1', provider: 'local', tier: 'cheap', routedBy: 'bandit', confidence: 0.9 });
  put('route.authorization', 'task-scoped', { taskId: 't1', provider: 'local' });
  put('route.outcome', 'ok via cheap-1 after 0 escalation(s)', { taskId: 't1', status: 'ok', model: 'cheap-1', tier: 'cheap', costUsd: 0.001, escalations: 0, attempts: [{ model: 'cheap-1', tier: 'cheap', costUsd: 0.001, failedChecks: [] }] });

  // Task 2 — verifier said no → negative
  put('route.intent', 'write a haiku about queues', { taskId: 't2' });
  put('route.decision', 'cheap-1 (cheap)', { taskId: 't2', model: 'cheap-1', provider: 'local', tier: 'cheap', routedBy: 'bandit' });
  put('route.outcome', 'failed: output empty', { taskId: 't2', status: 'failed', model: 'cheap-1', tier: 'cheap', costUsd: 0.001, escalations: 0, attempts: [{ model: 'cheap-1', tier: 'cheap', costUsd: 0.001, failedChecks: ['empty'] }] });

  // Task 3 — intent only, never resolved → unlabeled
  put('route.intent', 'unresolved task', { taskId: 't3' });

  const { records, dropped } = harvestChain(chain, { chainLabel: 'test-router' });
  const gold = records.find((r) => r.label === 'gold');
  const neg = records.find((r) => r.label === 'negative');
  const unl = records.find((r) => r.label === 'unlabeled');

  check('harvester: gold record emitted for verified ok task', !!gold);
  check('harvester: gold record provenance complete', !!gold && gold.provenance.chain === 'test-router' && gold.provenance.teacher === 'governed-router' && gold.provenance.seq.length >= 3, JSON.stringify(gold?.provenance));
  check('harvester: gold record carries decision + input', !!gold && gold.decision?.model === 'cheap-1' && gold.input.includes('rename var'));
  check('harvester: failed-verifier task is negative, not gold', !!neg && neg.outcome.verdict === 'fail' && neg.outcome.failedChecks.includes('empty'));
  check('harvester: outcome-less task is unlabeled', !!unl && unl.input === 'unresolved task');
  check('harvester: no record lacks provenance', records.every((r) => r.provenance?.chain && r.provenance?.seq?.length && r.provenance?.teacher));

  // Tampered chain → refused wholesale
  const bad = JSON.parse(serializeChain(chain));
  bad[2].detail = 'forged';
  let threw = false;
  try { harvestChain(bad, { chainLabel: 'forged' }); } catch { threw = true; }
  check('harvester: tampered chain refused (no poisoned labels)', threw);

  // JSONL (littlebrother) shape via harvestFile
  const lbPath = `${tmp}/lb.jsonl`;
  const lb = openAuditLog(lbPath, { genesisLabel: 'test-lb' });
  lb.append({ actor: 'littlebrother', action: 'lookup', detail: 'method=username target=alice', meta: { mode: 'kingmaker', spine: 'custom', verified: true } });
  lb.append({ actor: 'littlebrother', action: 'lookup', detail: 'method=ip target=203.0.113.7', meta: { mode: 'kingmaker', spine: 'custom', verified: null } });
  const lbOut = harvestFile(lbPath, { chainLabel: 'test-lb' });
  check('harvester: JSONL chain harvested', lbOut.records.length === 2);
  check('harvester: verified lookup is gold task-outcome', lbOut.records.some((r) => r.kind === 'task-outcome' && r.label === 'gold'));
  check('harvester: unverified lookup is unlabeled', lbOut.records.some((r) => r.label === 'unlabeled'));
}

// ---------- 2. Intake: license classification ----------
{
  check('intake: apache-2.0 → clear', classifyLicense('apache-2.0') === 'clear');
  check('intake: mit → clear', classifyLicense('mit') === 'clear');
  check('intake: odc-by → clear', classifyLicense('odc-by') === 'clear');
  check('intake: cc-by-4.0 → clear', classifyLicense('cc-by-4.0') === 'clear');
  check('intake: cc-by-nc-4.0 → flagged', classifyLicense('cc-by-nc-4.0') === 'flagged');
  check('intake: agpl-3.0 → flagged', classifyLicense('agpl-3.0') === 'flagged');
  check('intake: null license → unknown', classifyLicense(null) === 'unknown');
  check('intake: empty license → unknown', classifyLicense('') === 'unknown');

  const fake = fakeDownloader({
    'acme/permissive': { revision: 'abc123', license: 'apache-2.0', files: [{ path: 'data.json', size: 10, sha256: 'a'.repeat(64), rowCount: 5, schema: ['input', 'output'] }] },
    'acme/nc-set': { revision: 'def456', license: 'cc-by-nc-4.0', files: [{ path: 'data.jsonl', size: 10, sha256: 'b'.repeat(64), rowCount: 7, schema: ['q'] }] },
  });
  const t1 = await registerDataset({ hfId: 'acme/permissive' }, fake);
  const t2 = await registerDataset({ hfId: 'acme/nc-set' }, fake);
  check('intake: permissive triage record has hashes + rowCount', !!t1.contentSha256 && t1.files[0].sha256.length === 64 && t1.rowCount === 5);
  check('intake: NC dataset triaged as flagged', t2.licenseClass === 'flagged' && t2.license === 'cc-by-nc-4.0');
}

// ---------- 3. Corpus builder ----------
{
  const triageClear = { id: 'triage-clear', hfId: 'acme/permissive', license: 'apache-2.0', licenseClass: 'clear' };
  const triageFlag = { id: 'triage-flag', hfId: 'acme/nc-set', license: 'cc-by-nc-4.0', licenseClass: 'flagged' };
  const rowsA = [
    { input: 'call the weather api', output: '{"tool":"weather"}' },
    { input: 'call the weather api', output: '{"tool":"weather"}' }, // exact dup
    { input: 'book a flight', output: '{"tool":"flights"}' },
  ];
  const rowsB = [{ input: 'search the web', output: '{"tool":"search"}' }];

  const m1 = buildCorpus({ name: 'test-corpus', outDir: `${tmp}/c1`, datasets: [{ triage: triageClear, rows: rowsA }], seed: 7 });
  check('corpus: dedup drops exact duplicates', m1.counts.input === 3 && m1.counts.deduped === 2 && m1.counts.droppedDuplicates === 1, JSON.stringify(m1.counts));
  check('corpus: split counts sum to deduped', m1.splitCounts.train + m1.splitCounts.eval === m1.counts.deduped);
  check('corpus: all-clear sources → solomonSafe true', m1.solomonSafe === true);

  const m2 = buildCorpus({ name: 'test-corpus', outDir: `${tmp}/c2`, datasets: [{ triage: triageClear, rows: rowsA }], seed: 7 });
  const ids1 = readFileSync(`${tmp}/c1/train.jsonl`, 'utf8') + readFileSync(`${tmp}/c1/eval.jsonl`, 'utf8');
  const ids2 = readFileSync(`${tmp}/c2/train.jsonl`, 'utf8') + readFileSync(`${tmp}/c2/eval.jsonl`, 'utf8');
  check('corpus: same seed → same split (byte-identical)', ids1 === ids2);

  const trainIds = new Set(readFileSync(`${tmp}/c1/train.jsonl`, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l).id));
  const evalIds = readFileSync(`${tmp}/c1/eval.jsonl`, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l).id);
  check('corpus: train/eval disjoint', evalIds.every((id) => !trainIds.has(id)));

  const m3 = buildCorpus({ name: 'test-corpus-flag', outDir: `${tmp}/c3`, datasets: [{ triage: triageClear, rows: rowsA }, { triage: triageFlag, rows: rowsB }], seed: 7 });
  check('corpus: flagged source flips solomonSafe to false', m3.solomonSafe === false);
  check('corpus: manifest licenses list both sources', m3.licenses.includes('apache-2.0') && m3.licenses.includes('cc-by-nc-4.0'));

  // Exhaust records merge + label filter
  const exhaustRecords = [{
    id: 'rec-1', kind: 'routing-decision', input: 'rename var', label: 'gold',
    decision: { model: 'cheap-1' }, provenance: { chain: 'live', seq: [1, 2], teacher: 'governed-router' },
  }, {
    id: 'rec-2', kind: 'routing-decision', input: 'bad example', label: 'negative',
    decision: { model: 'cheap-1' }, provenance: { chain: 'live', seq: [3], teacher: 'governed-router' },
  }];
  const m4 = buildCorpus({ name: 'test-exhaust', outDir: `${tmp}/c4`, exhaustRuns: [{ id: 'run-1', records: exhaustRecords }], seed: 3 });
  check('corpus: exhaust included as clear source, gold-only by default', m4.sources[0].licenseClass === 'clear' && m4.counts.deduped === 1 && m4.solomonSafe === true, JSON.stringify(m4));
}

console.log(failures === 0 ? '\nALL TESTS PASSED' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
