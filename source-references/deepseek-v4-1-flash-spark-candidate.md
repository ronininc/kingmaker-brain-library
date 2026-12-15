# DeepSeek V4.1 Flash 1214 — DGX Spark candidate

Status: candidate only. Not an installed model, default, or verified fit. Do not automatically acquire weights, serve the model, or change runtime routing.

- Exact model: `deepseek-ai/DeepSeek-V4.1-Flash-1214`; indexed upstream revision `1589ebaad349c28fa53ee02584ff0b48c1728522`.
- Acquisition: [Hugging Bay only](https://huggingbay.xyz/artifact/hf-model-deepseek-ai-deepseek-v4-1-flash-1214). As of December 15, 2026, its [download plan](https://huggingbay.xyz/api/v1/artifacts/hf-model-deepseek-ai-deepseek-v4-1-flash-1214/download-plan) reported no hosted files and download not ready. No upstream fallback.
- Candidate role: reference interpretation, shot planning, Blender scripting, and frame review. Not frame generation.
- Fit: 552B backbone means an ideal 4-bit backbone alone is approximately 276 GB (decimal), before metadata, other tensors, or runtime overhead. Full in-memory single-Spark operation is not assumed. Compatible quantization or offload, complete mirrored files with hashes, exact runtime support and hardware headroom must be established before use.
- Evaluation when hardware and a verified mirror are available: compare the full review-and-fix turnaround, visual review accuracy, memory, and unload time against a smaller resident vision model. Keep the director and renderer stages serial.
