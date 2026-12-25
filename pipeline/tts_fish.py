# -*- coding: utf-8 -*-
"""AI娘线性代数课 Fish Audio 配音脚本（优先使用 s3-pro 高级模型，密钥仅从环境变量 FISH_API_KEY 读取）。
用法：
  python pipeline/tts_fish.py ch08/s8_1 [ch08/s8_2 ...] [--only C01 D02] [--force] [--model s3-pro] [--workers 4]
输出：<段>/vo/<ID>.wav
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

VOICES = {
    "C": ("f7d24c83ff6a4f26a85ca4173d544456", "Claude"),
    "G": ("e334a6946f124ec7b3a2fe230279572e", "GPT"),
    "D": ("4945dc7c89e34e34b2d173a69c95bea7", "大肥鱼"),
    "M": ("fb6241f81280449ba155132b71916762", "Gemini"),
}


def synth_one(api_key: str, model: str, seg: Path, lid: str, text: str, force: bool, retries: int = 5) -> tuple[str, str, int]:
    out = seg / "vo" / f"{lid}.wav"
    if out.exists() and out.stat().st_size > 4000 and not force:
        return lid, "skip", out.stat().st_size
    role = lid[0]
    if role not in VOICES:
        raise ValueError(f"Unknown speaker prefix for {lid}")
    ref_id, role_name = VOICES[role]
    payload = json.dumps({
        "text": text,
        "reference_id": ref_id,
        "format": "wav",
        "normalize": True,
        "latency": "normal",
    }, ensure_ascii=False).encode("utf-8")

    last_err = None
    for attempt in range(1, retries + 1):
        req = urllib.request.Request(
            "https://api.fish.audio/v1/tts",
            data=payload,
            method="POST",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "model": model,
                "User-Agent": "ai-girls-la-tts/1.0",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=90) as resp:
                data = resp.read()
            if len(data) < 2000 or not data.startswith(b"RIFF"):
                raise RuntimeError(f"Invalid WAV response ({len(data)} bytes)")
            out.parent.mkdir(parents=True, exist_ok=True)
            tmp = out.with_suffix(".wav.tmp")
            tmp.write_bytes(data)
            tmp.replace(out)
            return lid, f"ok({role_name})", len(data)
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")[:200]
            last_err = f"HTTP {e.code}: {body}"
            if e.code in (429, 500, 502, 503, 504):
                time.sleep(min(20, 2.0 * attempt))
                continue
            raise RuntimeError(f"{seg.name}/{lid} failed: {last_err}") from e
        except Exception as e:
            last_err = str(e)
            time.sleep(min(20, 2.0 * attempt))
    raise RuntimeError(f"{seg.name}/{lid} failed after {retries} attempts: {last_err}")


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("segs", nargs="+", help="段目录列表，如 ch08/s8_1 ch08/s8_2")
    ap.add_argument("--only", nargs="*", help="仅合成指定句 ID")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--model", default="s3-pro")
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()

    api_key = os.environ.get("FISH_API_KEY", "").strip()
    if not api_key:
        print("ERROR: 环境变量 FISH_API_KEY 未设置", file=sys.stderr)
        return 2

    t0 = time.time()
    total_ok = 0
    total_skip = 0
    for rel in args.segs:
        seg = (ROOT / rel).resolve()
        sc_path = seg / "script.json"
        sc = json.loads(sc_path.read_text(encoding="utf-8"))
        items = [(k, v[0] if isinstance(v, list) else str(v)) for k, v in sc.items()]
        if args.only:
            want = set(args.only)
            items = [(k, t) for k, t in items if k in want]
        print(f"[{rel}] model={args.model} lines={len(items)} workers={args.workers}", flush=True)
        with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
            futs = [ex.submit(synth_one, api_key, args.model, seg, k, txt, args.force) for k, txt in items]
            for fut in concurrent.futures.as_completed(futs):
                lid, st, sz = fut.result()
                if st == "skip":
                    total_skip += 1
                else:
                    total_ok += 1
                print(f"  {rel}/{lid}: {st} {sz/1024:.1f}KB", flush=True)
    print(f"DONE ok={total_ok} skip={total_skip} elapsed={time.time()-t0:.1f}s", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
