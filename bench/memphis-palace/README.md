# Memphis Palace — Colosseum evidence

Measured task-specific records for Kingmaker's brain selection review. This directory stores evidence, not routing policy and not a change to `library.json` model picks. The task record schema is deliberately separate from the legacy `bench/vm` tool-call benchmark schema: do not combine their scores or interpret CPU-only memory as native GPU capacity.

- [Studio 96 GiB, December 24, 2026](colosseum-studio-96g-20261224.json): 23 completed or terminal run records, four publisher-matched checkpoints attempted plus one exact local DeepSeek checkpoint, 55 catalog variants accounted for. Guest RAM 2/4/6/8/16 GiB, two, four and eight virtual CPUs, zero swap, Ubuntu ARM64, pinned llama.cpp b13705.
- Record fields separate strict correctness, reference correctness, truncation, load compatibility, OOM, unrun cases, memory, timing, and artifact hashes. Notes-only minimums require repeated passes; whole-suite completion is not the same as full correctness.
- No result is an authorization to download, switch models, or execute model-generated actions. A missing/failed-runtime checkpoint is unscored. The same physical host does not establish performance on other chips.

## Snapshot

| Brain | Lowest completed mixed suite | Strict / 15 | Reference correct / 15 | Repeated notes-only pass |
|---|---:|---:|---:|---:|
| Qwen3 1.7B | 4 GiB | 6 | 8 | 2 GiB |
| Qwen2.5 Coder 7B | 6 GiB | 5 | 10 | 6 GiB |
| Qwen3 8B | 8 GiB | 8 | 11 | 6 GiB |
| DeepSeek R1 14B (local digest only) | 16 GiB | 6 | 11 | Unmeasured |
| Qwen3.5 2B | Unscored (runtime incompatibility) | — | — | — |

These are preliminary synthetic task results, not production workload guarantees. The smaller Qwen3 and larger Qwen3 both encountered in-guest OOM below their completed mixed-workload tiers. Coder 7B failed 4 GiB allocation. No physical GPU or different chip was benchmarked.

## Paired CPU profiles (scaled thread policy)

| Brain / fixed guest RAM | 2 vCPU mean | 4 vCPU mean | 8 vCPU mean | Scores |
|---|---:|---:|---:|---|
| Qwen2.5 Coder 7B / 6 GiB | 14.322 s | 8.161 s | 5.011 s | 5 strict, 10 reference-correct at all three |
| Qwen3 1.7B / 4 GiB | 18.096 s | 11.539 s | 8.111 s | 5/6/6 strict; 8 reference-correct at all three |
| Qwen3 8B / 8 GiB | 50.861 s | 32.515 s | 21.567 s | 8/8/7 strict; 11/11/9 reference-correct |

Coder: 14 of 15 exact case hashes at 8 vCPU and 12 of 15 at 2 vCPU match the 4 vCPU control. The remaining answers were independently regraded; scores stayed identical. Qwen3 1.7B: 1 of 15 exact hashes at both 2 and 8 vCPU vs 4 vCPU, with 14 differing outputs independently regraded for each. At 2 vCPU one research response contained the correct answer but ended truncated, reducing strict score from 6 to 5. CPU/thread policy must be part of the evidence key. Qwen3 8B had 2/15 exact hashes match at 8 vCPU; V02 and N01 were additional truncations under the fixed 1,024-token cap, lowering reference-correct from 11 to 9 and strict from 8 to 7, with no changed verdicts on other cases. At 2 vCPU, 1/15 exact hashes match the 4-vCPU control; independent regrading found correct source-checking in R02 but missing the Luis review in N01, leaving total scores unchanged. Same Studio physical chip, configured decode and batch threads equal vCPU count, single paired timing measurement. This is not a different physical computer or a statistical speed guarantee.

## Final run coverage

23 terminal run records, 224 case-attempt receipts, 222 recorded outputs (including truncated outputs). Five exact installed GGUF checkpoints attempted, four scored; one fails to load under the pinned runtime, and the sixth exact local catalog tag uses a tensor-layer format not supported by this runner. Remaining catalog variants are not benchmarked. Each synthetic capability is recorded separately; no live tool execution or production qualification was performed. Evidence-only review branch, not a model-pick update.

## Downloadable reports

- [Run-level scorecard (CSV)](2026-12-24/Kingmaker-Colosseum-Scorecard.csv): 23 terminal run records.
- [Task-level results (CSV)](2026-12-24/Kingmaker-Colosseum-Task-Results.csv): 224 attempted case receipts, including 222 returned responses.

Both are byte-for-byte copies of the delivered reports; the JSON record above remains the full machine-readable evidence, including limitations and catalog status.

## December 25 — Native Studio Muse Glimmer 1.5

- [Measured report](2026-12-25/glimmer-colosseum-report.md) · [machine-readable record](2026-12-25/glimmer-colosseum-report.json).
- Exact local Apple MLX NVFP4 model: 6/10 coding, 5/5 small agentic tasks (including 52,686 evaluated prompt tokens), 3 full defensive answers and one truncated partial. The official local Claude launch smoke passed. Native Metal inference is not comparable to the earlier CPU-VM-only runs; code execution was isolated in an offline ARM64 guest. Separate raw evidence is preserved privately.
- Ollama resident runner reported 262,144 context despite requested 32,768/65,536 options. No 1M-context or full-precision enterprise equivalence claim. No changes to model picks or live routing.

## December 26 — Studio benchmark receipt register

- [Sanitized attempt-level evidence](2026-12-26/README.md): 2,381 indexed attempts, 1,177 rubric passes, 1,194 failures and 10 unverified; 56 diagnostic preflights separately accounted for. Each result retains its original scope and digest; no production or model-selection claim.
