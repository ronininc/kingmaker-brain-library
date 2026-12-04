# Training Data Pipeline

How Kingmaker's specialized agents get their training data. Two sources, one
gate, and license discipline that is law — not decoration.

## The two sources

**1. The fleet's own exhaust — the primary corpus.**
The audit chains are already labeled records: every governed routing decision
is logged with its chain of custody, and the structural verifier (never a
model's self-report) decides success. `tools/exhaust-harvester.mjs` reads a
hash-chained audit log — router-phase2 JSON-array shape or littlebrother
JSONL shape — **verifies the chain**, and emits JSONL training records:

```json
{ "id": "rec-…", "kind": "routing-decision | task-outcome",
  "input": "…", "decision": { "model": "…", "tier": "…", "routedBy": "…" },
  "output": { "…": "…" },
  "outcome": { "verdict": "pass | fail | none", "failedChecks": [] },
  "label": "gold | negative | unlabeled | superseded",
  "provenance": { "chain": "…", "seq": [1,4,7], "teacher": "governed-router" },
  "ts": "…" }
```

- **gold** — verifier-verdict pass on a verified chain. The training signal.
- **negative** — verifier said fail. Kept as signal, never dressed as gold.
- **unlabeled** — no verifier verdict exists (e.g. an unverified lookup).
- **superseded** — a later outcome for the same task replaced this one.
- Provenance is mandatory: a record that cannot name { chain, seq, teacher }
  is dropped and counted, never emitted. A chain that fails verification is
  refused wholesale — one forged entry poisons every label citing it.

**2. Outside datasets — through THE CAGE.**
`lib/dataset-intake.mjs` is the triage gate. `registerDataset({ hfId, revision },
downloader)` downloads (downloader injected; the real one is
`tools/hf-download.py`, huggingface_hub) and produces the triage record every
downstream decision cites: per-file **SHA-256**, a content hash over the file
hash set, the license **from the dataset card**, its license class, row count,
and schema. A dataset that yields no hashable files is refused at triage.

## Tier rules (license classes)

| Class | Licenses | Rule |
|---|---|---|
| `clear` | apache-2.0, mit, odc-by, cc-by (incl. 4.0), cc0, public-domain, bsd/isc | Usable in every tier, including Solomon-bound corpora |
| `flagged` | any `*-nc`, sharegpt-style unclear, agpl/gpl copyleft, anything unrecognized | **Never** enters a Solomon corpus |
| `unknown` | no license metadata, or a download that could not be verified | Treated as flagged everywhere downstream |

"Free to download" is not a license. Unknown is not clear by convenience.

## Corpus building

`lib/corpus-builder.mjs` merges harvester runs + triaged datasets into a
per-agent corpus (`train.jsonl`, `eval.jsonl`, `manifest.json`):

- **Dedup by content hash** (normalized input+target) across all sources.
- **Deterministic seeded split**: `sha256(seed:contentHash) < evalFraction →
  eval`. Same seed → byte-identical split, independent of input order.
- **`solomonSafe: true` only when every source is `clear`.** One flagged or
  unknown source flips the whole corpus. Fleet exhaust counts as clear — the
  owner's own operational data carries no third-party license.
- Dataset rows harmonize through per-dataset adapters (glaive `system+chat`,
  xlam `query+tools→answers` ship in the builder).

## First corpus: `tool-use-brains` (built 2026-10-19)

| Source | License (verified) | Class | Rows in |
|---|---|---|---|
| `glaiveai/glaive-function-calling-v2` @ `e7f4b645…` | apache-2.0 | clear | 112,960 |

- Data file SHA-256 `e9b5d671812b5ca2…` — matches the LFS OID published in the
  HF tree API. Schema: `system`, `chat`.
- After dedup: **103,915** records → train **93,527** / eval **10,388** (seed 42).
- **`solomonSafe: true`.**

**APIGen / `Salesforce/xlam-function-calling-60k`** — triaged **metadata-only**
and **excluded** from this build. The repo is gated: unauthenticated download
returns 401 (verified 2026-10-19, file-level HEAD included). Its card claims
**cc-by-4.0** (public API metadata), which would classify clear *if verified
against downloaded bytes* — it was not, so the triage record carries
`licenseClass: 'unknown'`. Accept the gate + download + re-triage to include it.
Triage records: `intake/triage-records.json`.

## Run it

```bash
node tests/run-tests.mjs                       # 28 checks, no network
node tools/exhaust-harvester.mjs <audit-log> --chain <name> --out harvest.jsonl
python3 tools/hf-download.py <hf_id>           # real downloader (manifest JSON)
node tools/build-tool-use-brains.mjs           # rebuild the first corpus
```

Local-first. No telemetry. $0.
