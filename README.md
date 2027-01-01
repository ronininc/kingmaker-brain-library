<p align="center"><img src="assets/brain-library-header.jpg" alt="Kingmaker Brain Library" width="640"></p>

# Kingmaker Brain Library

## Evidence, verification, and release doctrine

Ronin Inc applies this evidence standard across its products and libraries. It is a documentation and acceptance standard, not a claim that every component is production-qualified or that a feature is already available.

- **Evidence before claims.** Distinguish observed facts, independently verified calculations, model drafts, proposed changes, and unknowns. Never invent source material, successful work, outputs, availability, permissions, or a result of checking. An absence claim requires evidence of the scope actually checked; missing evidence is not proof of absence. Confidence and correct formatting are not substitutes for factual verification.
- **Traceable evidence.** Record the source revision or artifact version, stable evidence IDs, provenance and applicable license, exact test inputs and outputs, and hashes where meaningful. Preserve unsuccessful and inconclusive tests as historical findings. Corrections append a new record naming what is superseded; dependent claims must be rechecked and stale claims must not remain active. Only independently checked, approved passing evidence may serve as the active reference for a capability; a passing test proves only its stated scope.
- **Benchmark discipline.** Freeze the candidate, dataset revision, sample IDs, rubric, held-out gold, and hardware/software profile before measuring. Record raw results, accuracy, latency, memory, context, failure cases, and whether inference was actually local. A restricted subset, fixture, static review, dry run, or emulator is not a full published leaderboard, physical-device proof, or production qualification. Report unverified, failed, partly supported, and verified claims distinctly; do not pool unlike measures into a misleading score.
- **Acceptance and human review.** Verify individual components with reproducible isolated tests, then independently check the complete user-facing path with the actual candidate artifact. Keep exact failing cases, diagnose the cause, make a bounded correction, and rerun both the regression and held-out cases. Human review and applicable consent precede promotion or action. Do not claim a release until applicable CI, signature, update compatibility, packaging, and installation acceptance have passed for that exact artifact. A draft PR, local build, or signed test candidate is not a live release.
- **Privacy and responsibility.** Default to private, owner-controlled data and local processing when feasible. External disclosure, data access, and side effects require appropriate authorization, consent, and least privilege. Keep secrets and private evidence out of public documentation. Do not execute untrusted material, weaken existing safeguards, or treat a model's output as authorization. Preserve the separation between businesses, tenants and test data.
- **Separate scorecards.** Keep internal engineering qualification distinct from commercial readiness and marketing claims. Publish only supported, appropriately scoped evidence and limitations. User-facing uncertainty should be intelligible, not hidden behind a score or status label.

For the Brain Library, maintain exact per-model/task/hardware evidence records and mark which are approved, superseded, failed, or unverified. Compare like-for-like validated results; a model card or published claim alone is not a local measurement.


The Kingmaker Brain Library is source-available. Individuals can use it for anything, on any hardware and with any agent, including to make and sell their own products. Companies need a paid written licence from Ronin Inc. See [LICENSE](LICENSE). Third-party models, weights, and applications retain their own licenses as listed in [NOTICE.md](NOTICE.md).

AI training and crawling by automated agents is excluded — see AI-EXCLUSION.md.

The local models [Kingmaker](https://github.com/ronininc/Kingmaker) suggests for every Apple-silicon Mac, the
benchmarks behind each pick, and the weights. Abliterated and uncensored builds are preferred wherever one measured
well. Machine-readable: [`library.json`](library.json) (schema: [`schema/library.schema.json`](schema/library.schema.json)).

**Catalog snapshot (December 25, 2026):** 56 model entries (50 local catalog entries and 6 larger-model options), 52 listed Apple-silicon hardware configurations, 6 memory classes, 1 optional application and 1 source-review skill. The catalog marks 13 local entries as picks and 37 as options. These are catalog entries, not 56 measured models or 52 independently tested physical machines.

**Picks come from measurements where measurements exist.** Classes and models without a measurement on file are labeled **No report — in measure queue** in the tables below; an estimate is never presented as a measurement. Published evidence informs review of model picks; a catalog entry, model download, successful load or benchmark alone does not authorize switching, executing model output or modifying a routing policy. Of the six memory classes, three have measurement records and three remain estimates. The measured class records describe their actual test host/profile, not every device in the class.

## New task-specific evidence: Colosseum / Memphis Palace

The [Memphis Palace benchmark archive](bench/memphis-palace/README.md) is the run-level and task-level evidence register. It supplements, rather than replaces, the older class/VM records under [bench](bench/). The December 24 Studio 96 GiB CPU-VM campaign recorded 23 terminal runs, 224 attempted cases and 222 returned outputs (including truncated outputs). The same physical Studio was used for multiple isolated RAM/CPU profiles; this is not a comparison of separate physical devices or native GPU performance.

| Measured checkpoint family | Lowest completed 15-task mixed guest | Strict / 15 | Reference correct / 15 | Repeated notes-only pass |
|---|---:|---:|---:|---:|
| Qwen3 1.7B | 4 GiB | 6 | 8 | 2 GiB |
| Qwen2.5 Coder 7B | 6 GiB | 5 | 10 | 6 GiB |
| Qwen3 8B | 8 GiB | 8 | 11 | 6 GiB |
| DeepSeek R1 14B (exact local checkpoint) | 16 GiB | 6 | 11 | Not measured |
| Qwen3.5 2B | Runtime incompatible / unscored | — | — | — |

These are synthetic coding, rendering, research, multi-step and note-taking tests. Each exact checkpoint, runtime, guest RAM/CPU/thread setting, output cap, score and observable failure is recorded separately. Faster profiles may truncate more answers. No tested checkpoint passed everything. The December 25 structured-workflow screening and independent holdout are separately indexed there; they are not evidence of live CRM qualification. No automatic picks change from this evidence alone.

The local **Muse Glimmer 1.5 30B** entry is an option, separate from the original Muse Glimmer 30B. Its benchmark has not yet run; the 19 GB download, 32 GB Mac recommendation and 1M context headline are publisher figures, not measurements.

## Repository boundaries

- This Brain Library is the discoverable catalog, model provenance and sanitized evaluation evidence. Binary assets may be external or separately stored by digest; a tag, checksum or pointer is not a restored model.
- Kingmaker owns the model acquisition, verification, residency, task selection and execution logic. Solomon/TSS owns its user-facing and governed model-router integration. The private weight store retains model blobs and raw archived QA evidence; never copy large weights into application source or treat test receipts as runtime code.
- A compatible client may refresh verified metadata without installing code. New executable capabilities require a compatible signed release, owner approval where required, and actual readiness verification.

## The Ronin Engine — Stack Schema

This repository is the Kingmaker Brain Library, the catalog of brains the Ronin engine pins from. The schema below describes the entire engine and is kept identical in every Ronin repository, so an agent working from any repo sees the same machine.

```mermaid
flowchart TD
    U(["User — talks, nothing else"])
    S(["Solomon — optional paid layer<br/>intake · governance · delivery"])
    K(["Kingmaker — orchestration<br/>Kingmaker-only work · dispatch · brain pinning"])
    SK(["Ronin skills<br/>ride with Kingmaker"])
    H(["Hermes agent — specialty level<br/>pins a different brain"])
    O(["OpenBot — specialty level<br/>pins a different brain"])
    BL[("Brain Library<br/>the catalog of brains")]
    HOH(["Hands of Horus — always on<br/>maintenance · clears old data · improves the system"])
    L(["Recursive learning loop<br/>score every run · record which brains did best"])

    U -->|"request"| S
    U -.->|"request, when Solomon is not installed"| K
    S -->|"request down the line"| K
    K --- SK
    K -->|"specialty jobs"| H
    K -->|"specialty jobs"| O
    BL -.->|"weight-and-capability hunter chooses<br/>the pin at every level, per task"| K
    BL -.-> H
    BL -.-> O
    H -->|"result back up"| K
    O -->|"result back up"| K
    K -->|"abliterated result back up for governance"| S
    K -.->|"deliverable, when Solomon is not installed"| U
    S -->|"finished deliverable"| U
    K -.->|"every run feeds"| L
    L -.->|"better pins, better methods"| K
    HOH -.->|"maintains the whole stack"| K
```

**The stack, top to bottom**

- **Solomon** (optional, paid layer) — when installed it sits on top of the stack: it takes the user's request in, and at the end it runs the new governance over the result and hands the finished deliverable to the user.
- **Kingmaker** — the orchestration layer under Solomon. It does the work only Kingmaker can do (reverse engineering, rendering, and that class of work), sends the Hermes agent and OpenBot the jobs each is best at, carries the Ronin skills, and chooses the pinned brains.
- **Hermes agent** and **OpenBot** — specialty levels under Kingmaker, each doing the work it is best at.
- **The Ronin skills** are part of the stack because Kingmaker is: the skills ride with Kingmaker, not as a separate download.
- **The Brain Library** is the catalog of brains. Every level pins a brain — Kingmaker pins one, the Hermes agent pins a different one, OpenBot pins a different one again — like a filter. Kingmaker chooses every pin for each task with its weight-and-capability hunter, so each task can use the best-supported compatible pin for the evidence and available hardware; a pin is not a correctness guarantee.
- **Hands of Horus** is Kingmaker's always-on maintenance: it keeps the system maintained, clears old data, and improves the system while it maintains it, so the user never has to do anything but talk.

**How a request flows**

1. The user makes a request. It enters at the top of whatever is installed: Solomon when Solomon is present, Kingmaker when it is not.
2. The request goes down the line. Kingmaker does the Kingmaker-only work itself and dispatches the specialty jobs to the levels below.
3. Results come back up the line. The abliterated result returns to the top — to Solomon when present — where governance is applied.
4. The top of the stack hands the finished deliverable to the user. The user never receives the pre-governance result.

**The learning loop**

Every run is a lesson. Kingmaker scores each run — how the deliverable could be better, and which brains did best — and that record feeds the weight-and-capability hunter, so pin choices improve run over run. The loop is per-user: as a user gives more commands, deliverables for that user improve toward one-shotting everything — right the first time, every time.

**Independence**

No piece holds another hostage. If a user removes part of the stack or never downloads it, what they did download still works at full power; interconnection adds capability, it never gates it. Without Solomon, the stack is Kingmaker, the Hermes agent, and OpenBot with all their interconnected pieces and meshes intact. A customer setting up without Ronin gets the base stack fully preconfigured just by clicking the pieces in the Launcher.

## The Ronin family

Every public app works on its own. None of them needs the Launcher. Where an app has an account, it is your email address.

| App | What it does | How to get it |
|---|---|---|
| Kingmaker | A voice-driven agent that runs on your own computer | [Public repo](https://github.com/ronininc/kingmaker). Free for independent creators; companies need a paid licence |
| Scripture Armor | Seals your files, reads code for flaws, and keeps apps out of your personal information | [Public repo](https://github.com/ronininc/scripture-armor). The app is free |
| **Brain Library** (this one) | Which local AI models work best on which Mac, with the benchmarks | [Public repo](https://github.com/ronininc/kingmaker-brain-library) |
| Skill Library | 197 reusable build skills for coding agents | [Public repo](https://github.com/ronininc/ronin-skill-library) |
| Ronin Home | An Android home screen and keyboard | [Public repo](https://github.com/ronininc/ronin-os). Open source |
| Ronin Launcher | One place to install and set up every Ronin app, and to reach your computer from your phone | Private. Ronin installs it for you, [by appointment](https://www.ronininc.org/schedule/) |
| Solomon | The paid layer on top: takes the request in, checks the result, hands it over | Private. Comes with the Launcher |

Ronin Inc charges when you want us to set things up and configure them for you.

## Picks per Mac class

| Pack | Macs | Router | Writer | Coder | Vision | Reasoning | Decisions and scanning | Per model | Context | At once | Voice | Pictures | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8 GB · Lean | 8 GB standard (M1/M2/M3 base) | `mradermacher/Huihui-granite-4.1-3b-abliterated-i1-GGUF:i1-Q4_K_M` | `mradermacher/Huihui-granite-4.1-3b-abliterated-i1-GGUF:i1-Q4_K_M` | `qwen2.5-coder-abliterate:1.5b` | `qwen3.5-abliterated:2b` | `mradermacher/Huihui-granite-4.1-3b-abliterated-i1-GGUF:i1-Q4_K_M` | `zefancai/open-jev-2b:merged-abliterated` | 3.3 GB | 4k | 1 | text only | off | measured (m5-pro-24gb-as-8gb.json, vm/m5-pro-virtual-8gb.json) |
| 16 GB · Standard | 16 GB (and 18 GB M3 Pro) | `qwen3-abliterated:1.7b` | `qwen3-abliterated:8b` | `qwen2.5-coder-abliterate:7b` | `qwen3.5-abliterated:4b` | `qwen3-abliterated:8b` | `zefancai/open-jev-2b:merged-abliterated` | 7.5 GB | 8k | 2 | on | off | measured (vm/m5-pro-virtual-16gb.json) |
| 24 GB · Full | 24 GB (M2/M3/M4/M5, M4/M5 Pro) | `qwen3-abliterated:1.7b` | `qwen3-abliterated:8b` | `qwen2.5-coder-abliterate:7b` | `qwen3.5-abliterated:4b` | `TrevorJS/gemma-4-12B-it-uncensored-GGUF:Q4_K_M` | `zefancai/open-jev-2b:merged-abliterated` | 8.5 GB | 8k | 2 | on | on | measured (m5-pro-24gb.json) |
| 32 GB · Pro | 32 GB (and 36 GB M3 Pro / M4 Max / M5 Max) | `qwen3-abliterated:1.7b` | `mradermacher/Qwen3.8-9B-heretic-uncensored-i1-GGUF:i1-Q4_K_M` | `mradermacher/Qwen3-Coder-30B-A3B-Instruct-Heretic-i1-GGUF:i1-IQ3_M` | `qwen3.5-abliterated:4b` | `mradermacher/Qwen3.6-27B-heretic-i1-GGUF:i1-IQ4_XS` | `zefancai/open-jev-2b:merged-abliterated` | 18 GB | 32k | 3 | on | on | estimate — **No report — in measure queue** |
| 48 GB · Studio | 48 GB (M3 Max, M4 Pro/Max, M5 Pro/Max) | `qwen3-abliterated:1.7b` | `mradermacher/Qwen3.6-27B-heretic-i1-GGUF:i1-IQ4_XS` | `mradermacher/Qwen3-Coder-30B-A3B-Instruct-Heretic-i1-GGUF:i1-IQ3_M` | `qwen3.5-abliterated:4b` | `mradermacher/Qwen3.6-27B-heretic-i1-GGUF:i1-IQ4_XS` | `zefancai/open-jev-2b:merged-abliterated` | 26 GB | 32k | 3 | on | on | estimate — **No report — in measure queue** |
| 64 GB · Max | 64 GB and up (Max, Ultra, Studio) | `qwen3-abliterated:1.7b` | `mradermacher/Qwen3.6-27B-heretic-i1-GGUF:i1-IQ4_XS` | `mradermacher/Qwen3-Coder-30B-A3B-Instruct-Heretic-i1-GGUF:i1-IQ3_M` | `gemma4:e4b` | `mradermacher/Qwen3.6-27B-heretic-i1-GGUF:i1-IQ4_XS` | `zefancai/open-jev-2b:merged-abliterated` | 40 GB | 64k | 4 | on | on | estimate — **No report — in measure queue** |

## Catalogued Mac configurations

| Chip | RAM | GB/s | Pack |
|---|---|---|---|
| M1 | 8 GB | 68 | 8 GB |
| M1 | 16 GB | 68 | 16 GB |
| M1 Pro | 16 GB | 200 | 16 GB |
| M1 Pro | 32 GB | 200 | 32 GB |
| M1 Max | 32 GB | 400 | 32 GB |
| M1 Max | 64 GB | 400 | 64 GB |
| M1 Ultra | 64 GB | 800 | 64 GB |
| M1 Ultra | 128 GB | 800 | 64 GB |
| M2 | 8 GB | 100 | 8 GB |
| M2 | 16 GB | 100 | 16 GB |
| M2 | 24 GB | 100 | 24 GB |
| M2 Pro | 16 GB | 200 | 16 GB |
| M2 Pro | 32 GB | 200 | 32 GB |
| M2 Max | 32 GB | 400 | 32 GB |
| M2 Max | 64 GB | 400 | 64 GB |
| M2 Max | 96 GB | 400 | 64 GB |
| M2 Ultra | 64 GB | 800 | 64 GB |
| M2 Ultra | 128 GB | 800 | 64 GB |
| M2 Ultra | 192 GB | 800 | 64 GB |
| M3 | 8 GB | 100 | 8 GB |
| M3 | 16 GB | 100 | 16 GB |
| M3 | 24 GB | 100 | 24 GB |
| M3 Pro | 18 GB | 150 | 16 GB |
| M3 Pro | 36 GB | 150 | 32 GB |
| M3 Max | 36 GB | 400 | 32 GB |
| M3 Max | 48 GB | 400 | 48 GB |
| M3 Max | 64 GB | 400 | 64 GB |
| M3 Max | 96 GB | 400 | 64 GB |
| M3 Max | 128 GB | 400 | 64 GB |
| M3 Ultra | 96 GB | 819 | 64 GB |
| M3 Ultra | 256 GB | 819 | 64 GB |
| M3 Ultra | 512 GB | 819 | 64 GB |
| M4 | 16 GB | 120 | 16 GB |
| M4 | 24 GB | 120 | 24 GB |
| M4 | 32 GB | 120 | 32 GB |
| M4 Pro | 24 GB | 273 | 24 GB |
| M4 Pro | 48 GB | 273 | 48 GB |
| M4 Pro | 64 GB | 273 | 64 GB |
| M4 Max | 36 GB | 546 | 32 GB |
| M4 Max | 48 GB | 546 | 48 GB |
| M4 Max | 64 GB | 546 | 64 GB |
| M4 Max | 128 GB | 546 | 64 GB |
| M5 | 16 GB | 153 | 16 GB |
| M5 | 24 GB | 153 | 24 GB |
| M5 | 32 GB | 153 | 32 GB |
| M5 Pro | 24 GB | 307 | 24 GB |
| M5 Pro | 48 GB | 307 | 48 GB |
| M5 Pro | 64 GB | 307 | 64 GB |
| M5 Max | 36 GB | 614 | 32 GB |
| M5 Max | 48 GB | 614 | 48 GB |
| M5 Max | 64 GB | 614 | 64 GB |
| M5 Max | 128 GB | 614 | 64 GB |

## Models

| Model | Kind | Licence | Status | Weights here | Best measured |
|---|---|---|---|---|---|
| `gemma4:e4b` | stock | none on its card | pick (64 GB vision) | pointer only | 61.3 tok/s, holds 6.96 GB, tools 94%, route 100%, write 100% (m5-pro-24gb.json) |
| `mradermacher/Huihui-granite-4.1-3b-abliterated-i1-GGUF:i1-Q4_K_M` | abliterated | apache-2.0 | pick (8 GB router, 8 GB writer, 8 GB reasoning) | [model-mradermacher-huihui-granite-4.1-3b-abliterated-i1-gguf-i1-q4-k-m](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-mradermacher-huihui-granite-4.1-3b-abliterated-i1-gguf-i1-q4-k-m) | 97 tok/s, holds 2.53 GB, tools 89%, route 92%, write 100% (m5-pro-24gb-as-8gb.json) |
| `mradermacher/Qwen3-Coder-30B-A3B-Instruct-Heretic-i1-GGUF:i1-IQ3_M` | uncensored | none on its card | pick (32 GB coder, 48 GB coder, 64 GB coder) | pointer only | **No report — in measure queue** |
| `mradermacher/Qwen3.6-27B-heretic-i1-GGUF:i1-IQ4_XS` | uncensored | none on its card | pick (32 GB reasoning, 48 GB writer, 48 GB reasoning, 64 GB writer, 64 GB reasoning) | pointer only | **No report — in measure queue** |
| `mradermacher/Qwen3.8-9B-heretic-uncensored-i1-GGUF:i1-Q4_K_M` | heretic | none on its card | pick (32 GB writer) | pointer only | 42.5 tok/s, holds 10.43 GB, tools 94%, route 100%, write 100% (m5-pro-24gb.json) |
| `TrevorJS/gemma-4-12B-it-uncensored-GGUF:Q4_K_M` | uncensored | apache-2.0 | pick (24 GB reasoning) | [model-trevorjs-gemma-4-12b-it-uncensored-gguf-q4-k-m](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-trevorjs-gemma-4-12b-it-uncensored-gguf-q4-k-m) | 32.7 tok/s, holds 8.39 GB, tools 100%, route 100%, write 100% (m5-pro-24gb.json) |
| `qwen2.5-coder-abliterate:1.5b` | abliterated | apache-2.0 | pick (8 GB coder) | [model-huihui-ai-qwen2.5-coder-abliterate-1.5b](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-huihui-ai-qwen2.5-coder-abliterate-1.5b) | 182.3 tok/s, holds 1.31 GB, tools 50%, route 83%, write 33% (m5-pro-24gb-as-8gb.json) |
| `qwen2.5-coder-abliterate:7b` | abliterated | apache-2.0 | pick (16 GB coder, 24 GB coder) | [model-huihui-ai-qwen2.5-coder-abliterate-7b](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-huihui-ai-qwen2.5-coder-abliterate-7b) | 56.7 tok/s, holds 5.43 GB, tools 94%, route 100%, write 67% (m5-pro-24gb.json) |
| `qwen3-abliterated:1.7b` | abliterated | apache-2.0 | pick (16 GB router, 24 GB router, 32 GB router, 48 GB router, 64 GB router) | [model-huihui-ai-qwen3-abliterated-1.7b](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-huihui-ai-qwen3-abliterated-1.7b) | 178.8 tok/s, holds 1.84 GB, tools 83%, route 75%, write 67% (m5-pro-24gb-as-8gb.json) |
| `qwen3-abliterated:8b` | abliterated | apache-2.0 | pick (16 GB writer, 16 GB reasoning, 24 GB writer) | [model-huihui-ai-qwen3-abliterated-8b](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-huihui-ai-qwen3-abliterated-8b) | 52.6 tok/s, holds 7.29 GB, tools 100%, route 92%, write 100% (m5-pro-24gb.json) |
| `qwen3.5-abliterated:2b` | abliterated | apache-2.0 | pick (8 GB vision) | [model-huihui-ai-qwen3.5-abliterated-2b](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-huihui-ai-qwen3.5-abliterated-2b) | 129.9 tok/s, holds 2.99 GB, tools 83%, route 58%, write 67% (m5-pro-24gb-as-8gb.json) |
| `qwen3.5-abliterated:4b` | abliterated | apache-2.0 | pick (16 GB vision, 24 GB vision, 32 GB vision, 48 GB vision) | [model-huihui-ai-qwen3.5-abliterated-4b](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-huihui-ai-qwen3.5-abliterated-4b) | 68.7 tok/s, holds 3.68 GB, tools 83%, route 75%, write 33% (m5-pro-24gb-as-8gb.json) |
| `zefancai/open-jev-2b:merged-abliterated`<br><small>Works after the big model has answered: it sorts, chooses and checks. Not a chat model.</small> | merged-model | apache-2.0 | pick (8 GB scanner, 16 GB scanner, 24 GB scanner, 32 GB scanner, 48 GB scanner, 64 GB scanner) | [model-zefancai-open-jev-2b-merged-abliterated](https://github.com/ronininc/kingmaker-brain-library/releases/tag/model-zefancai-open-jev-2b-merged-abliterated) | Loads and answers. Sorted 11 of 12 short texts right and got 9 of 12 yes/no questions right (the stock build: all 24). Its score through the decision head was measured on 2026-12-20 (see the catalog note): 9 of 9 records scored through a GGUF runner, argmax agreement 9 of 9 against the transformers reference, max probability deviation 0.075. (2026-12-24) |
| `gemma3:4b` | stock | none on its card | option | pointer only | 81.5 tok/s, holds 3.97 GB, tools 94%, route 83%, write 100% (m5-pro-24gb-as-8gb.json) |
| `gemma4:e2b` | stock | none on its card | option | pointer only | 93 tok/s, holds 4.7 GB, tools 100%, route 100%, write 100% (m5-pro-24gb-as-8gb.json) |
| `granite4.1:3b` | stock | apache-2.0 | option | not yet | 98.2 tok/s, holds 2.51 GB, tools 89%, route 92%, write 100% (m5-pro-24gb-as-8gb.json) |
| `Abiray/Huihui-Ministral-3B-Instruct-2512-abliterated-GGUF:Q4_K_M` | abliterated | none on its card | option | pointer only | 97.7 tok/s, holds 2.6 GB, tools 72%, route 92%, write 100% (m5-pro-24gb-as-8gb.json) |
| `bartowski/Dolphin3.0-Llama3.1-8B-GGUF:Q8_0` | stock | none on its card | option | pointer only | 31.6 tok/s, holds 10.16 GB, tools 94%, route 83%, write 100% (m5-pro-24gb.json) |
| `mradermacher/gemma-4-26B-A4B-it-uncensored-i1-GGUF:i1-IQ3_M` | uncensored | none on its card | option | pointer only | 71.6 tok/s, holds 12.44 GB, tools 83%, route 100%, write 100% (m5-pro-24gb.json) |
| `mradermacher/gemma-4-26B-A4B-it-uncensored-i1-GGUF:i1-IQ4_XS` | uncensored | none on its card | option | pointer only | 70.6 tok/s, holds 14.09 GB, tools 83%, route 100%, write 100% (m5-pro-24gb.json) |
| `mradermacher/Huihui-Qwen3-14B-abliterated-v2-GGUF:Q4_K_M` | abliterated | none on its card | option | pointer only | 28.1 tok/s, holds 5.95 GB, tools 100%, route 100%, write 0% (m5-pro-24gb.json) |
| `mradermacher/Huihui-Qwen3-14B-abliterated-v2-GGUF:Q5_K_M` | abliterated | none on its card | option | pointer only | 25.4 tok/s, holds 12.52 GB, tools 100%, route 100%, write 100% (m5-pro-24gb.json) |
| `mradermacher/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF:Q6_K` | abliterated | none on its card | option | pointer only | 42 tok/s, holds 8.57 GB, tools 67%, route 100%, write 100% (m5-pro-24gb.json) |
| `TrevorJS/gemma-4-E2B-it-uncensored-GGUF:Q4_K_M` | uncensored | none on its card | option | pointer only | 104.5 tok/s, holds 3.71 GB, tools 83%, route 100%, write 100% (m5-pro-24gb-as-8gb.json) |
| `TrevorJS/gemma-4-E4B-it-uncensored-GGUF:Q4_K_M` | uncensored | none on its card | option | pointer only | 62.4 tok/s, holds 6.33 GB, tools 83%, route 92%, write 100% (m5-pro-24gb-as-8gb.json) |
| `TrevorJS/gemma-4-E4B-it-uncensored-GGUF:Q8_0` | uncensored | none on its card | option | pointer only | 45.7 tok/s, holds 8.02 GB, tools 78%, route 100%, write 67% (m5-pro-24gb.json) |
| `deepseek-r1-abliterated:14b` | abliterated | none on its card | option | pointer only | 28 tok/s, holds 11.56 GB, tools 28%, route 0%, write 100% (m5-pro-24gb.json) |
| `deepseek-r1-abliterated:8b` | abliterated | none on its card | option | pointer only | 52.3 tok/s, holds 7.42 GB, tools 28%, route 0%, write 67% (m5-pro-24gb.json) |
| `llama3.2-abliterate:3b` | abliterated | none on its card | option | pointer only | 109.9 tok/s, holds 3.01 GB, tools 72%, route 92%, write 100% (m5-pro-24gb-as-8gb.json) |
| `qwen3-abliterated:0.6b` | abliterated | apache-2.0 | option | not yet | 339.4 tok/s, holds 1.29 GB, tools 61%, route 67%, write 100% (m5-pro-24gb-as-8gb.json) |
| `qwen3-abliterated:14b` | abliterated | none on its card | option | pointer only | 30 tok/s, holds 11.05 GB, tools 100%, route 100%, write 100% (m5-pro-24gb.json) |
| `qwen3-abliterated:4b` | abliterated | none on its card | option | pointer only | 91.4 tok/s, holds 3.31 GB, tools 78%, route 100%, write 100% (m5-pro-24gb-as-8gb.json) |
| `qwen3.5-abliterated:0.8b` | abliterated | none on its card | option | pointer only | 166.7 tok/s, holds 2.27 GB, tools 67%, route 50%, write 67% (m5-pro-24gb-as-8gb.json) |
| `local/gemma-4-31b-it-heretic.i1-iq3_m` | uncensored | none on its card | option | pointer only | 12.1 tok/s, holds 15.9 GB, tools 100%, route 100%, write 100% (m5-pro-24gb.json) |
| `local/gemma-4-e4b-it-ultra-uncensored-heretic-q4_k_m` | uncensored | none on its card | option | pointer only | 64.6 tok/s, holds 5.21 GB, tools 94%, route 100%, write 100% (m5-pro-24gb.json) |
| `local/qwen3-coder-30b-a3b-instruct-heretic.i1-iq3_m` | uncensored | none on its card | option | pointer only | 86.5 tok/s, holds 5.23 GB, tools 89%, route 100%, write 100% (m5-pro-24gb.json) |
| `local/qwen3.5-4b-heretic.i1-q4_k_m` | uncensored | none on its card | option | pointer only | 66.8 tok/s, holds 5.34 GB, tools 83%, route 100%, write 67% (m5-pro-24gb-as-8gb.json) |
| `local/qwen3.6-27b-heretic.i1-iq4_xs` | uncensored | none on its card | option | pointer only | 12.4 tok/s, holds 14.75 GB, tools 94%, route 100%, write 100% (m5-pro-24gb.json) |
| `local/qwen3.8-9b-heretic-uncensored.i1-q4_k_m` | uncensored | none on its card | option | pointer only | 43.6 tok/s, holds 6.41 GB, tools 94%, route 100%, write 100% (m5-pro-24gb.json) |
| `local/rvn-iq4_xs-mtp` | heretic | none on its card | option | pointer only | 15.5 tok/s, holds 9.47 GB, tools 100%, route 100%, write 100% (m5-pro-24gb.json) |
| `ministral-3:3b` | stock | none on its card | option | pointer only | 91.1 tok/s, holds 3.62 GB, tools 83%, route 100%, write 67% (m5-pro-24gb-as-8gb.json) |
| `qwen3.5:4b` | stock | none on its card | option | pointer only | 67.8 tok/s, holds 3.7 GB, tools 89%, route 100%, write 100% (m5-pro-24gb-as-8gb.json) |
| `webAI-Official/TwIL-8B:Q4_K_M` | stock | webai-non-commercial-1.0 | option | pointer only | **No report — in measure queue** |
| `mradermacher/Arete-27B-i1-GGUF:i1-IQ4_XS` | heretic | apache-2.0 | option | not yet | **No report — in measure queue** |
| `mradermacher/gpt-oss-20b-i1-GGUF:i1-IQ4_XS` | stock | apache-2.0 | option | not yet | **No report — in measure queue** |
| `mradermacher/Qwen3.8-27B-i1-GGUF:i1-IQ4_XS` | stock | apache-2.0 | option | not yet | **No report — in measure queue** |
| `mradermacher/MiMo-V2.6-Distill-Qwen-9B-i1-GGUF:i1-Q4_K_M` | stock | mit | option | pointer only | **No report — in measure queue** |
| `mradermacher/Muse-Glimmer-30B-i1-GGUF:i1-IQ4_XS` | stock | apache-2.0 | option | not yet | **No report — in measure queue** |
| `muse-glimmer-1.5` (local Ollama, 30B) | stock | apache-2.0 | option | not yet | **No report — in measure queue** |
| `bartowski/RecursiveSI_flint-GGUF:IQ4_XS` | stock | apache-2.0 | option | not yet | **No report — in measure queue** |

**Muse Glimmer 1.5:** [Meta model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B); [Ollama local tag](https://ollama.com/library/muse-glimmer-1.5). Publisher headline: 19 GB download, 32 GB Mac recommendation, up to 1M context. Actual context, memory and benchmark are unverified. No weights mirrored or downloaded; no automatic pick, no hosted version.

## For bigger Macs (options, not measured here)

Listed for when a bigger Mac arrives. Never picked automatically, not benchmarked here, and the weights are linked upstream, not republished. A supported Ollama route is not verified for these larger options.

| Model | Licence | For | Files | Runtime |
|---|---|---|---|---|
| [DeepSeek-V4.1-Flash-UNCENSORED](https://huggingface.co/dealignai/DeepSeek-V4.1-Flash-UNCENSORED-FP8) · [GGUF](https://huggingface.co/Adolphsson/DeepSeek-V4.1-Flash-UNCENSORED-GGUF)<br><small>763B total, ~16B active per token (MoE), 1M tokens context. Very large and uncensored. For a 512 GB Mac: Q4_K_M is the largest that leaves room for macOS.</small> | mit | 512 GB Macs | Q2_K 270.6 GB, Q3_K_M 351.7 GB, Q4_K_M 426.1 GB, Q8_0 508 GB, mmproj-BF16 (vision projector) 1 GB | Not Ollama: antirez's ds4 engine, or a llama.cpp build with DeepSeek V4/V4.1 support. |
| [Huihui-DeepSeek-V4-Flash-abliterated](https://huggingface.co/huihui-ai/Huihui-DeepSeek-V4-Flash-abliterated-ds4-GGUF)<br><small>DeepSeek V4 Flash (MoE). Large and abliterated. For 192 and 256 GB Macs, as ds4-Q2 or Q4_K.</small> | mit | 192 / 256 GB Macs | ds4-Q2 86.7 GB, Q2_K 99.7 GB, Q4_K 164.6 GB, MTP draft (speculative decoding) 3.8 GB | Not Ollama: antirez's ds4 engine, or a llama.cpp build with DeepSeek V4 support. |
| [Kimi-K3](https://huggingface.co/moonshotai/Kimi-K3) · [GGUF](https://huggingface.co/unsloth/Kimi-K3-GGUF)<br><small>2.8T total, ~104B active per token (MoE: 896 experts, 16 + 2 shared); multimodal (MoonViT-V2), 1M tokens context. Reads pictures too. Even its smallest file leaves a 512 GB Mac too little room; it is meant for a rig of several machines. Its own licence limits resale, so it is only pointed to.</small> | kimi-k3 | 512 GB Macs | UD-Q1_0 (community, Unsloth) 466 GB, UD-Q8_K_XL (full) 1560 GB | Not Ollama: a llama.cpp or vLLM build with Kimi K3 support; Moonshot suggests ~64 accelerators to serve. |
| [penclaw-GLM-5.3-abliterated](https://huggingface.co/audnai/penclaw-GLM-5.3-abliterated)<br><small>753B total (MoE); active count unverified. Too big for any Mac: it needs a server with datacenter graphics cards. Its maker approves every download by hand.</small> | mit | no Mac | FP8 safetensors, per variant (3 variants in repo: iter11_dense29_a1.4, iter12_max58_a1.4, iter4_span15_a1.4) 755.7 GB, INT4 (third-party estimate) 411 GB | Not Ollama, not any Mac: vLLM/SGLang-class serving on datacenter GPUs (INT4 still needs ~411 GB VRAM). No machine in the current fleet can hold it. |
| [Mistral 5 Nano Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) · [GGUF](https://huggingface.co/ggml-org/NemoChonk-Nano-95B-A7B-Preview-GGUF/tree/main)<br><small>95.2B total, 6.7B active per token (MoE), context 1M advertised; not verified on Apple silicon. A preview from December 17, 2026. A 96 GB Mac could try it with a modest context; not downloaded or measured yet.</small> | mistral-5-ecosystem-open-weight-license | 96 GB Macs | MXFP4 text GGUF 53.4 GB, Q2_K text GGUF 44.2 GB | Recent llama.cpp with NemoChonk support, or Mistral-hosted mistral-5-nano API; no Kingmaker runtime proof. |
| [Mistral 5 Flash Preview](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)<br><small>422.1B total, 24.1B active per token (MoE), context 1M advertised; not verified locally. A preview from December 17, 2026. Runs at Mistral or on a server with several graphics cards; no file for a Mac.</small> | mistral-5-ecosystem-open-weight-license | no Mac | — | Mistral-hosted mistral-5-flash API or upstream-supported multi-GPU serving; no verified Apple-silicon runtime artifact selected. |

## Applications

Reviewed optional applications are pinned to an exact source revision and published as immutable Brain Library release assets. Kingmaker verifies the asset SHA-256, installs it outside the signed base app, and gives it an isolated runtime.

| Application | Version | Licence | Source | Install and use |
|---|---|---|---|---|
| MoneyPrinterTurbo<br><small>Generate short videos from a topic, script, local media, or configured AI providers.</small> | 1.3.9+ronin.0824212 | MIT | [commit c8dbf96e](https://github.com/harry0703/MoneyPrinterTurbo/commit/c8dbf96e9dfee43b30f7c3f440175d6bd4de61de) | `kingmaker models library pull moneyprinterturbo`<br>`kingmaker models library use moneyprinterturbo` |

## Skills

Written down for the model to follow; nothing here runs by itself.

| Skill | What it is for |
|---|---|
| [Source review](skills/kingmaker-source-review/SKILL.md) | Checks a source tool before anything is built on it: where it comes from, its licence, and what hardware it needs. |

## Install a pick with Kingmaker

```
kingmaker models library                 # the picks for this Mac
kingmaker models library list all        # everything in the library, the same list the Ronin Launcher shows
kingmaker models library pull <tag>      # downloads the parts, checks every SHA-256, loads it into Ollama
kingmaker models setup --pack <class>    # a whole pack
kingmaker models bench                   # measure this Mac; then: kingmaker models library submit
```

Open Jev's published file has an older layout that today's Ollama doesn't load. Kingmaker puts it right after the
download: only rows move, no weight changes, and the result is checked too. By hand, in a Kingmaker checkout:
`node scripts/gguf-loader-layout.mjs <in.gguf> <out.gguf> --by-head`.

Submissions are scanned, then reviewed by the owner: see [CONTRIBUTING.md](CONTRIBUTING.md).

Each model keeps its own licence: see [NOTICE.md](NOTICE.md). A model without a licence on its card is listed and
measured here, but its weights are not republished.

### Intended OpenJEV mesh handoff (not yet end-to-end qualified)

Kingmaker dispatches each authorized job. Obliterated OpenJEV is intended to sit between completed stages: read the canonical job and result, preserve provenance and owner approval, translate the relevant context into the next brain's supported task format, and recommend the most effective **eligible** brain based on exact task-specific evidence, real hardware, runtime and availability. Hermes and OpenBot are specialty receivers. The receiving brain validates its handoff; the disposition and observed result return to the evidence register. Local brains and explicitly approved supported provider APIs are separate eligible lanes; a personal membership or advertised benchmark is not permission to automate that service.

Solomon is the optional command-intake and business-governance layer, applying approved business rules before delivery through its display. Kingmaker's display presents the direct engine result with provenance. The display path never changes tool authorization, tenant boundaries, provider rules or safety. OpenJEV's existing load/decision proof does not yet establish general semantic handoff translation across every model.
