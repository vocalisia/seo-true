#!/usr/bin/env python3
"""Generate dedicated local covers for SEO-True translation articles."""

from __future__ import annotations

import argparse
import gc
import importlib.util
import time
from pathlib import Path

import torch
from diffusers import AutoPipelineForText2Image
from diffusers.models.attention_processor import AttnProcessor2_0
from PIL import ImageEnhance


ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "blog" / "seo-true-translation-20260707"
SHARED_GENERATOR = Path("C:/Users/cohen.000/whatsapp-agent-ia/scripts/generate-agentic-whatsup-photo-covers.py")
TURBO_MODEL_ID = "stabilityai/sdxl-turbo"

SCENES: dict[str, tuple[int, str]] = {
    "traduction-seo-france-guide-2026": (77101, "RAW photorealistic editorial photo, multilingual SEO planning desk in French agency office, laptop with blurred language tabs, printed content map with no readable text, warm professional light"),
    "simulateur-traduction-seo-prioriser-pages": (77102, "RAW photorealistic photo, consultant using translation prioritization dashboard on laptop, blurred interface, language cards on table without readable words, modern office"),
    "traduction-site-web-seo-fr-en": (77103, "RAW photorealistic photo, French English website localization review, laptop and tablet with blurred web pages, two notebooks, no logos, no readable text"),
    "localisation-seo-france-international": (77104, "RAW photorealistic photo, international SEO localization workshop, map-like abstract board blurred, laptop, team hands, no readable text, premium office"),
    "hreflang-fr-en-de-nl-guide": (77105, "RAW photorealistic photo, technical hreflang architecture review, laptop blurred code and sitemap nodes, language sticky notes without text, clean desk"),
    "traduction-meta-title-description-seo": (77106, "RAW photorealistic close-up, editor reviewing title and meta snippets on laptop, screen intentionally blurred, pencil and checklist, no readable text"),
    "audit-traduction-seo-checklist": (77107, "RAW photorealistic photo, translation SEO audit checklist on desk, laptop blurred analytics, paper checklist without words, neutral professional light"),
    "traduction-articles-blog-seo": (77108, "RAW photorealistic photo, blog article translation editing session, laptop with blurred article layout, source documents, coffee, no readable text"),
    "traduction-pages-services-b2b": (77109, "RAW photorealistic photo, B2B service page localization meeting, business team around laptop, blurred service page wireframe, no readable text"),
    "traduction-seo-ecommerce-france": (77110, "RAW photorealistic photo, ecommerce category localization desk, laptop blurred product grid, parcels, language notes without text, no logos"),
    "traduction-seo-saas-france": (77111, "RAW photorealistic photo, SaaS localization review in startup office, laptop blurred software dashboard, tablet, clean desk, no readable text"),
    "traduction-seo-local-paris": (77112, "RAW photorealistic photo, Paris local SEO multilingual review, tablet with blurred map-like interface, small business desk, street light through window"),
    "outils-traduction-seo-ia": (77113, "RAW photorealistic photo, AI translation SEO tools workspace, laptop blurred workflow, glossary cards without text, modern desk, no logos"),
    "workflow-traduction-seo-humaine-ia": (77114, "RAW photorealistic photo, human editor and AI workflow planning, laptop blurred automation flow, paper content stages, no readable text"),
    "controle-qualite-traduction-seo": (77115, "RAW photorealistic photo, quality control review for translated SEO content, dual monitors blurred, checklist papers, focused editor"),
    "mots-cles-localises-traduction-seo": (77116, "RAW photorealistic photo, localized keyword research session, laptop blurred SERP-style charts, sticky notes without text, no logos"),
    "canonical-hreflang-traduction-seo": (77117, "RAW photorealistic photo, canonical and hreflang technical SEO desk, sitemap diagram lines, laptop blurred code, no readable text"),
    "plan-editorial-multilingue-france": (77118, "RAW photorealistic photo, multilingual editorial calendar planning wall, blank cards, laptop blurred content map, bright office"),
    "traduction-seo-anglais-francais": (77119, "RAW photorealistic photo, English to French SEO adaptation desk, two laptops blurred, printed article sheets without readable text"),
    "traduction-seo-francais-allemand": (77120, "RAW photorealistic photo, French German SEO localization review, clean agency office, laptop blurred, language cards without readable text"),
    "traduction-seo-francais-neerlandais": (77121, "RAW photorealistic photo, French Dutch SEO content adaptation, laptop with blurred article layout, notebook, office plants"),
    "traduction-seo-suisse-fr-de": (77122, "RAW photorealistic photo, Swiss multilingual SEO planning, laptop blurred bilingual sitemap, Alps-like soft window light, no readable text"),
    "traduction-seo-belgique-fr-nl": (77123, "RAW photorealistic photo, Belgian FR NL SEO localization desk, map-like abstract notes blurred, laptop, professional workspace"),
    "traduction-seo-canada-fr-en": (77124, "RAW photorealistic photo, Canada French English SEO planning, laptop blurred analytics, regional content cards without text, calm office"),
    "traduction-seo-ia-risques": (77125, "RAW photorealistic photo, AI translation risk review, editor comparing blurred text columns on laptop, red amber green markers without readable text"),
    "glossaire-seo-multilingue": (77126, "RAW photorealistic photo, multilingual SEO glossary creation, index cards with no readable words, laptop blurred, tidy editorial desk"),
    "traduction-seo-b2b-industrie": (77127, "RAW photorealistic photo, industrial B2B SEO translation review, technical document folders without text, laptop blurred, sober office"),
    "traduction-seo-juridique-rgpd": (77128, "RAW photorealistic photo, legal GDPR translation SEO review, privacy documents without readable text, laptop blurred, serious professional light"),
    "traduction-seo-sante-ymyl": (77129, "RAW photorealistic photo, healthcare YMYL translation review, medical-style office desk, laptop blurred, source folder, no logos"),
    "simulation-impact-traduction-seo": (77130, "RAW photorealistic photo, SEO translation impact simulation dashboard, laptop blurred scenario chart, language cards, consultant hand pointing, no readable text"),
}


def load_shared_generator():
    spec = importlib.util.spec_from_file_location("agentic_photo_generator", SHARED_GENERATOR)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Cannot load shared generator: {SHARED_GENERATOR}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def load_turbo_pipeline(shared):
    shared.patch_safetensors_for_windows()
    pipe = AutoPipelineForText2Image.from_pretrained(
        TURBO_MODEL_ID,
        torch_dtype=torch.float16,
        variant="fp16",
        local_files_only=True,
    )
    pipe.enable_sequential_cpu_offload()
    pipe.unet.set_attn_processor(AttnProcessor2_0())
    pipe.vae.enable_slicing()
    pipe.set_progress_bar_config(disable=True)
    return pipe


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
    parser.add_argument("--steps", type=int, default=4)
    args = parser.parse_args()

    selected = args.slug or list(SCENES)
    if args.skip:
        skipped = set(args.skip)
        selected = [slug for slug in selected if slug not in skipped]
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if args.missing:
        selected = [slug for slug in selected if not (OUT_DIR / f"{slug}.webp").exists()]
    if not selected:
        print("No missing images.")
        return

    shared = load_shared_generator()
    pipe = load_turbo_pipeline(shared)

    for slug in selected:
        seed, prompt = SCENES[slug]
        out_path = OUT_DIR / f"{slug}.webp"
        start = time.time()
        print(f"Generating {slug}...")
        result = pipe(
            prompt=prompt,
            width=768,
            height=432,
            num_inference_steps=args.steps,
            guidance_scale=0.0,
            generator=torch.Generator(device="cuda").manual_seed(seed),
        )
        save_webp(result.images[0], out_path)
        print(f"Wrote {out_path.name} ({out_path.stat().st_size // 1024} KB) in {time.time() - start:.1f}s")
        del result
        gc.collect()
        torch.cuda.empty_cache()


if __name__ == "__main__":
    main()
