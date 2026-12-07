#!/usr/bin/env python3
"""Generate dedicated photorealistic covers for the SEO-True France cocon."""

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
OUT_DIR = ROOT / "public" / "blog" / "seo-true-france-20260706"
SHARED_GENERATOR = Path("C:/Users/cohen.000/whatsapp-agent-ia/scripts/generate-agentic-whatsup-photo-covers.py")
TURBO_MODEL_ID = "stabilityai/sdxl-turbo"

SCENES: dict[str, tuple[int, str]] = {
    "audit-seo-france-guide-complet-2026-pour-diagnostiquer-votre-site": (76001, "RAW photorealistic editorial photo, French SEO audit meeting in modern office, laptop with blurred analytics dashboard, printed site architecture sheets, no readable text, sober professional lighting, shallow depth of field"),
    "optimisation-site-france-guide-complet-2026": (76002, "RAW photorealistic photo, website optimization workshop in France, laptop, tablet with blurred webpage layout, sticky notes without text, bright office, realistic documentary style"),
    "positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026": (76003, "RAW photorealistic photo, strategy desk for French search visibility, laptop with blurred ranking chart, notebooks, team hands pointing at screen, no legible text, premium consulting office"),
    "outils-seo-france-les-15-meilleurs-en-2026": (76004, "RAW photorealistic photo, SEO tools workspace, dual monitors blurred dashboards, keyboard, coffee, clean French agency office, no logos, no readable text"),
    "agence-seo-france-comment-choisir-le-bon-partenaire-en-2026": (76005, "RAW photorealistic photo, French agency selection meeting, business team around table, laptop with blurred proposal grid, neutral office, no readable text, high quality"),
    "consultant-seo-paris-trouver-lexpert-qui-booste-votre-visibilite-en-2026": (76006, "RAW photorealistic photo, Paris SEO consultant reviewing search data with client, laptop blurred analytics, Haussmann-style office light, no landmarks, no readable text"),
    "referencement-local-paris-dominer-les-recherches-de-proximite-en-2026": (76007, "RAW photorealistic photo, Paris local business owner and consultant reviewing Google map-like blurred screen, storefront documents, warm daylight, no logos, no readable text"),
    "audit-technique-seo-france-indexation": (76008, "RAW photorealistic photo, technical SEO crawl audit, developer desk with laptop blurred code and status dashboard, sitemap sketches, modern French office, no readable text"),
    "audit-contenu-seo-france-eeat": (76009, "RAW photorealistic photo, editorial SEO content review, printed article drafts, laptop blurred content outline, source documents, calm professional setting, no readable text"),
    "audit-search-console-france": (76010, "RAW photorealistic photo, Search Console style performance review on laptop, blurred charts, French marketing team hands, notebook, no logos, no readable text"),
    "optimisation-mobile-site-france": (76011, "RAW photorealistic photo, mobile website optimization test, smartphone and laptop side by side, blurred responsive page, designer hands, bright office, no readable text"),
    "core-web-vitals-france-priorites": (76012, "RAW photorealistic photo, web performance diagnostics, laptop blurred speed metrics, stopwatch, tablet, clean desk, no text, premium realistic lighting"),
    "maillage-interne-seo-france": (76013, "RAW photorealistic photo, internal linking architecture workshop, paper cards connected by lines, laptop blurred website map, no readable words, documentary style"),
    "positionnement-google-fr-pages-piliers": (76014, "RAW photorealistic photo, pillar page planning session, wall board with blank cards, laptop blurred content map, French consulting room, no readable text"),
    "suivi-positionnement-site-fr": (76015, "RAW photorealistic photo, search position monitoring workspace, laptop blurred trend lines, calendar, notebook, team review, no readable text"),
    "outils-seo-gratuits-france": (76016, "RAW photorealistic photo, small business owner using free SEO diagnostics, laptop blurred dashboard, smartphone, tidy desk, natural light, no readable text"),
    "outils-seo-pme-france": (76017, "RAW photorealistic photo, French SME SEO toolkit meeting, laptop blurred charts, simple checklist papers, office plants, no logos, no text"),
    "outils-audit-seo-france": (76018, "RAW photorealistic photo, SEO audit tool stack on workstation, crawler dashboard blurred, notebooks and sticky tabs, professional office, no readable text"),
    "agence-seo-paris-vs-consultant": (76019, "RAW photorealistic photo, decision meeting comparing agency and consultant, two laptops blurred, business people in Paris office, no readable text"),
    "agence-seo-b2b-france": (76020, "RAW photorealistic photo, B2B SEO strategy workshop in France, executives around table, blurred funnel dashboard, documents without text, realistic high quality"),
    "agence-seo-ecommerce-france": (76021, "RAW photorealistic photo, ecommerce SEO category review, laptop blurred product grid, parcels, marketing team hands, no brand, no readable text"),
    "consultant-seo-freelance-paris": (76022, "RAW photorealistic photo, freelance SEO consultant working in Paris coworking office, laptop blurred analytics, notebook, coffee, natural window light, no text"),
    "consultant-seo-technique-paris": (76023, "RAW photorealistic photo, technical SEO consultant inspecting website rendering, laptop blurred developer tools, Paris office, focused professional scene, no readable text"),
    "consultant-seo-local-paris": (76024, "RAW photorealistic photo, local SEO consultant and Paris shop owner reviewing online presence, tablet blurred map interface, storefront interior, no logos, no text"),
    "referencement-local-paris-google-business-profile": (76025, "RAW photorealistic photo, Google Business Profile optimization meeting, smartphone with blurred listing interface, Paris small business desk, no logo, no readable text"),
    "referencement-local-paris-artisans": (76026, "RAW photorealistic photo, Paris artisan workshop with laptop and smartphone blurred local search dashboard, tools on clean workbench, no logos, no readable text"),
    "referencement-local-paris-professions-liberales": (76027, "RAW photorealistic photo, professional services office in Paris, consultant reviewing local visibility with client, laptop blurred map and reviews, no readable text"),
    "seo-france-pme-plan-action": (76028, "RAW photorealistic photo, French SME SEO action plan meeting, small team at desk, laptop blurred metrics, paper roadmap without text, bright realistic office"),
    "seo-france-reponses-ia": (76029, "RAW photorealistic photo, AI search visibility research, laptop blurred answer engine interface, source documents, modern desk, no logos, no readable text"),
    "plan-editorial-seo-france-30-articles": (76030, "RAW photorealistic photo, editorial calendar SEO France planning, wall board with blank cards, laptop blurred content map, team workshop, no readable text"),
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
    image = ImageEnhance.Sharpness(image).enhance(1.05)
    image.save(out_path, "WEBP", quality=84, method=6)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--slug", choices=sorted(SCENES), action="append")
    parser.add_argument("--missing", action="store_true")
    parser.add_argument("--steps", type=int)
    parser.add_argument("--model", choices=["turbo", "realvis"], default="turbo")
    args = parser.parse_args()

    selected = args.slug or list(SCENES)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if args.missing:
        selected = [slug for slug in selected if not (OUT_DIR / f"{slug}.webp").exists()]
    if not selected:
        print("No missing images.")
        return

    shared = load_shared_generator()
    pipe = load_turbo_pipeline(shared) if args.model == "turbo" else shared.load_pipeline()
    negative = shared.NEGATIVE + ", fake UI text, readable dashboard numbers, brand logo"
    steps = args.steps or (4 if args.model == "turbo" else 20)
    guidance_scale = 0.0 if args.model == "turbo" else 7.0

    for slug in selected:
        seed, prompt = SCENES[slug]
        out_path = OUT_DIR / f"{slug}.webp"
        start = time.time()
        print(f"Generating {slug}...")
        kwargs = {
            "prompt": prompt,
            "width": 768,
            "height": 432,
            "num_inference_steps": steps,
            "guidance_scale": guidance_scale,
            "generator": torch.Generator(device="cuda").manual_seed(seed),
        }
        if args.model != "turbo":
            kwargs["negative_prompt"] = negative
        result = pipe(**kwargs)
        save_webp(result.images[0], out_path)
        print(f"Wrote {out_path.name} ({out_path.stat().st_size // 1024} KB) in {time.time() - start:.1f}s")
        del result
        gc.collect()
        torch.cuda.empty_cache()


if __name__ == "__main__":
    main()
