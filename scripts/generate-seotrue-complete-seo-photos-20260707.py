import argparse
import gc
import hashlib
import importlib.util
import time
from pathlib import Path

import torch
from PIL import ImageEnhance

ROOT = Path(__file__).resolve().parents[1]
HELPER_PATH = Path("C:/Users/cohen.000/whatsapp-agent-ia/scripts/generate-agentic-whatsup-photo-covers.py")
DATA_SCRIPT_PATH = Path(__file__).resolve().parent / "add-seotrue-complete-seo-pillar-cocon-20260707.py"
OUT_DIR = ROOT / "public" / "blog" / "seo-true-complete-seo-20260707"

data_spec = importlib.util.spec_from_file_location("seotrue_complete_seo_data", DATA_SCRIPT_PATH)
if data_spec is None or data_spec.loader is None:
    raise RuntimeError(f"Unable to load data script: {DATA_SCRIPT_PATH}")
data_module = importlib.util.module_from_spec(data_spec)
data_spec.loader.exec_module(data_module)
TOPICS = data_module.TOPICS
slugify = data_module.slugify

LANG_SCENES = {
    "fr": "French SEO consultant desk with printed crawl map, blurred laptop analytics, notebook and neutral office light",
    "en": "international SEO strategy workspace with laptop dashboard, blurred search charts, notebook and clean meeting room",
    "de": "German technical SEO review desk with laptop, architecture diagram, blurred dashboards and precise notes",
    "nl": "Dutch SEO planning workspace with laptop, content map, blurred performance chart and organized notes",
}

TOPIC_SCENES = {
    "complete-guide": "complete SEO roadmap board with content, technical and measurement sections",
    "audit-checklist": "SEO audit checklist session with site crawl sheets and quality review documents",
    "technical-seo": "technical SEO crawl and indexing review with browser, sitemap sketch and server response notes",
    "helpful-content": "helpful content planning desk with article outline, source cards and editorial review notes",
    "internal-linking": "semantic topic cluster mapping session with connected notes and content architecture",
    "structured-data": "structured data and schema markup validation workspace with code-like blurred interface",
    "core-web-vitals": "performance optimization desk with web vitals dashboard, layout sketch and testing devices",
    "international-hreflang": "international hreflang planning desk with language map, URL matrix and localization notes",
}


def load_shared_generator():
    spec = importlib.util.spec_from_file_location("agentic_whatsup_photo_helper", HELPER_PATH)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Unable to load helper: {HELPER_PATH}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    module.patch_safetensors_for_windows()
    return module.load_pipeline()


def seed_for(slug: str) -> int:
    return int(hashlib.sha256(slug.encode("utf-8")).hexdigest()[:8], 16)


def build_scenes() -> dict[str, tuple[int, str]]:
    scenes: dict[str, tuple[int, str]] = {}
    for topic in TOPICS:
        for lang in ("fr", "en", "de", "nl"):
            slug = slugify(topic["titles"][lang])
            prompt = (
                "RAW photorealistic editorial photo, "
                f"{TOPIC_SCENES[topic['key']]}, {LANG_SCENES[lang]}, "
                "premium B2B SEO workspace, natural light, realistic camera depth of field, "
                "no logos, no readable text, no currency, no pricing table, high quality"
            )
            scenes[slug] = (seed_for(slug), prompt)
    return scenes


SCENES = build_scenes()


def save_webp(image, out_path: Path) -> None:
    image = image.convert("RGB").resize((1600, 900))
    image = ImageEnhance.Color(image).enhance(0.94)
    image = ImageEnhance.Contrast(image).enhance(1.05)
    image = ImageEnhance.Sharpness(image).enhance(1.06)
    image.save(out_path, "WEBP", quality=84, method=6)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--slug", choices=sorted(SCENES), action="append")
    parser.add_argument("--skip", choices=sorted(SCENES), action="append", default=[])
    parser.add_argument("--missing", action="store_true")
    parser.add_argument("--steps", type=int, default=1)
    parser.add_argument("--width", type=int, default=768)
    parser.add_argument("--height", type=int, default=432)
    args = parser.parse_args()

    selected = args.slug or list(SCENES)
    if args.skip:
        skipped = set(args.skip)
        selected = [slug for slug in selected if slug not in skipped]

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if args.missing:
        selected = [slug for slug in selected if not (OUT_DIR / f"{slug}.webp").exists()]
    if not selected:
        print("No missing images.", flush=True)
        return

    pipe = load_shared_generator()

    for slug in selected:
        seed, prompt = SCENES[slug]
        out_path = OUT_DIR / f"{slug}.webp"
        start = time.time()
        print(f"Generating {slug}...", flush=True)
        result = pipe(
            prompt=prompt,
            width=args.width,
            height=args.height,
            num_inference_steps=args.steps,
            guidance_scale=0.0,
            generator=torch.Generator(device="cuda").manual_seed(seed),
        )
        save_webp(result.images[0], out_path)
        print(f"Wrote {out_path.name} ({out_path.stat().st_size // 1024} KB) in {time.time() - start:.1f}s", flush=True)
        del result
        gc.collect()
        torch.cuda.empty_cache()


if __name__ == "__main__":
    main()
