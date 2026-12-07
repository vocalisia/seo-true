import argparse
import hashlib
import importlib.util
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
DATA_SCRIPT_PATH = ROOT / "scripts" / "add-seotrue-complete-seo-pillar-cocon-20260707.py"
OUT_DIR = ROOT / "public" / "blog" / "seo-true-complete-seo-20260707"
WIDTH = 1600
HEIGHT = 900

LANG_ACCENTS = {
    "fr": ((38, 114, 160), (229, 92, 83)),
    "en": ((44, 118, 186), (240, 169, 64)),
    "de": ((58, 93, 82), (218, 177, 77)),
    "nl": ((42, 136, 134), (231, 119, 65)),
}

TOPIC_ACCENTS = {
    "complete-guide": ((24, 87, 135), (83, 157, 118)),
    "audit-checklist": ((63, 92, 132), (212, 111, 90)),
    "technical-seo": ((29, 91, 112), (104, 154, 191)),
    "helpful-content": ((67, 103, 143), (218, 146, 90)),
    "internal-linking": ((43, 111, 105), (161, 143, 213)),
    "structured-data": ((38, 82, 116), (129, 171, 106)),
    "core-web-vitals": ((42, 106, 150), (226, 184, 77)),
    "international-hreflang": ((45, 100, 142), (208, 105, 91)),
}


def load_topics():
    spec = importlib.util.spec_from_file_location("seotrue_complete_seo_data", DATA_SCRIPT_PATH)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Unable to load data script: {DATA_SCRIPT_PATH}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.TOPICS, module.slugify


def seed_for(value: str) -> int:
    return int(hashlib.sha256(value.encode("utf-8")).hexdigest()[:12], 16)


def blend(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def add_shadow(base, mask, offset=(18, 22), blur=24, opacity=115):
    shadow = Image.new("RGBA", base.size, (0, 0, 0, 0))
    alpha = Image.new("L", base.size, 0)
    alpha.paste(mask, offset)
    alpha = alpha.filter(ImageFilter.GaussianBlur(blur))
    shadow.putalpha(ImageOps.colorize(alpha, (0, 0, 0), (0, 0, 0)).split()[-1].point(lambda p: p * opacity // 255))
    base.alpha_composite(shadow)


def rounded_layer(size, radius, fill, outline=None, width=1):
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    box = (0, 0, size[0] - 1, size[1] - 1)
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)
    return layer


def paste_rotated(base, layer, center, angle):
    rotated = layer.rotate(angle, expand=True, resample=Image.Resampling.BICUBIC)
    pos = (int(center[0] - rotated.size[0] / 2), int(center[1] - rotated.size[1] / 2))
    base.alpha_composite(rotated, pos)


def textured_background(seed, accent):
    rng = random.Random(seed)
    base_a = blend((217, 220, 215), accent, 0.08)
    base_b = blend((179, 188, 184), accent, 0.16)
    gradient = np.zeros((HEIGHT, WIDTH, 3), dtype=np.uint8)
    for y in range(HEIGHT):
        t = y / max(HEIGHT - 1, 1)
        color = blend(base_a, base_b, t)
        gradient[y, :, :] = color
    noise = np.random.default_rng(seed).normal(0, 5.5, (HEIGHT, WIDTH, 1))
    gradient = np.clip(gradient + noise, 0, 255).astype(np.uint8)
    image = Image.fromarray(gradient, "RGB").filter(ImageFilter.GaussianBlur(0.45)).convert("RGBA")
    draw = ImageDraw.Draw(image, "RGBA")
    for _ in range(70):
        x = rng.randint(-80, WIDTH)
        y = rng.randint(0, HEIGHT)
        length = rng.randint(160, 480)
        color = (*blend(base_a, base_b, rng.random()), rng.randint(10, 24))
        draw.line((x, y, x + length, y + rng.randint(-8, 8)), fill=color, width=rng.randint(1, 3))
    light = Image.new("RGBA", image.size, (255, 255, 255, 0))
    light_draw = ImageDraw.Draw(light, "RGBA")
    light_draw.ellipse((-420, -360, 1020, 760), fill=(255, 255, 255, 52))
    image.alpha_composite(light.filter(ImageFilter.GaussianBlur(35)))
    return image


def add_document(base, rng, center, size, angle, accent, lines=6):
    paper = rounded_layer(size, 18, (245, 244, 238, 242), (220, 218, 207, 185), 2)
    mask = paper.split()[-1]
    shadow_host = Image.new("RGBA", base.size, (0, 0, 0, 0))
    temp = Image.new("L", base.size, 0)
    temp.paste(mask, (int(center[0] - size[0] / 2) + 16, int(center[1] - size[1] / 2) + 20))
    shadow_host.putalpha(temp.filter(ImageFilter.GaussianBlur(22)).point(lambda p: p * 86 // 255))
    base.alpha_composite(shadow_host)
    draw = ImageDraw.Draw(paper, "RGBA")
    x0, y0 = 44, 44
    draw.rounded_rectangle((x0, y0, x0 + 150, y0 + 16), radius=8, fill=(*accent, 140))
    for i in range(lines):
        y = y0 + 48 + i * 36
        w = rng.randint(int(size[0] * 0.42), int(size[0] * 0.78))
        draw.rounded_rectangle((x0, y, x0 + w, y + 10), radius=5, fill=(129, 137, 139, rng.randint(55, 92)))
    paste_rotated(base, paper, center, angle)


def add_laptop(base, rng, center, accent, topic_key):
    w, h = 680, 420
    screen = rounded_layer((w, h), 26, (31, 39, 47, 244), (82, 92, 103, 130), 2)
    draw = ImageDraw.Draw(screen, "RGBA")
    panel = (48, 44, w - 48, h - 52)
    draw.rounded_rectangle(panel, radius=18, fill=(236, 241, 238, 230))
    inner = (78, 76, w - 78, h - 88)
    draw.rounded_rectangle(inner, radius=14, fill=(224, 230, 229, 255))
    for i in range(6):
        x = inner[0] + 32 + i * 72
        top = inner[3] - rng.randint(42, 182)
        draw.rounded_rectangle((x, top, x + 34, inner[3] - 26), radius=9, fill=(*blend(accent, (255, 255, 255), 0.2), 148))
    points = []
    for i in range(9):
        x = inner[0] + 34 + i * ((inner[2] - inner[0] - 68) / 8)
        y = inner[3] - 74 - math.sin(i * 0.9 + rng.random()) * 42 - i * rng.uniform(2, 7)
        points.append((x, y))
    draw.line(points, fill=(*accent, 190), width=8, joint="curve")
    for p in points:
        draw.ellipse((p[0] - 8, p[1] - 8, p[0] + 8, p[1] + 8), fill=(255, 255, 255, 235), outline=(*accent, 190), width=3)
    if topic_key == "internal-linking":
        for _ in range(10):
            x = rng.randint(inner[0] + 35, inner[2] - 35)
            y = rng.randint(inner[1] + 35, inner[3] - 35)
            draw.ellipse((x - 12, y - 12, x + 12, y + 12), fill=(*accent, 130))
    if topic_key == "structured-data":
        for i in range(9):
            y = inner[1] + 28 + i * 24
            draw.rounded_rectangle((inner[0] + 28, y, inner[0] + rng.randint(170, 370), y + 9), radius=4, fill=(48, 72, 85, 88))
    if topic_key == "core-web-vitals":
        for i in range(3):
            cx = inner[0] + 112 + i * 140
            cy = inner[1] + 96
            draw.arc((cx - 42, cy - 42, cx + 42, cy + 42), 190, 350, fill=(*accent, 170), width=9)
            draw.line((cx, cy, cx + rng.randint(15, 36), cy - rng.randint(18, 34)), fill=(43, 50, 56, 150), width=5)
    base_mask = screen.split()[-1]
    shadow = Image.new("RGBA", base.size, (0, 0, 0, 0))
    temp = Image.new("L", base.size, 0)
    temp.paste(base_mask, (int(center[0] - w / 2) + 24, int(center[1] - h / 2) + 26))
    shadow.putalpha(temp.filter(ImageFilter.GaussianBlur(28)).point(lambda p: p * 120 // 255))
    base.alpha_composite(shadow)
    paste_rotated(base, screen, center, rng.uniform(-4, 4))
    keyboard = rounded_layer((760, 72), 22, (76, 78, 78, 218), None, 1)
    paste_rotated(base, keyboard, (center[0], center[1] + 255), rng.uniform(-4, 4))


def add_phone(base, rng, center, accent):
    phone = rounded_layer((165, 315), 36, (25, 29, 34, 245), (90, 94, 100, 150), 2)
    draw = ImageDraw.Draw(phone, "RGBA")
    draw.rounded_rectangle((18, 24, 147, 288), radius=26, fill=(231, 237, 234, 236))
    for i in range(5):
        y = 62 + i * 39
        x = 38 if i % 2 else 54
        draw.rounded_rectangle((x, y, x + rng.randint(54, 88), y + 16), radius=8, fill=(*accent, 112))
    draw.ellipse((72, 294, 93, 315), fill=(95, 101, 105, 160))
    paste_rotated(base, phone, center, rng.uniform(-12, 12))


def add_topic_objects(base, rng, topic_key, accent, accent_b):
    draw = ImageDraw.Draw(base, "RGBA")
    if topic_key == "international-hreflang":
        for row in range(4):
            for col in range(5):
                x = 980 + col * 72
                y = 155 + row * 55
                draw.rounded_rectangle((x, y, x + 46, y + 28), radius=10, fill=(*blend(accent, accent_b, (row + col) / 8), 120))
    elif topic_key == "internal-linking":
        nodes = [(1040 + rng.randint(-80, 170), 160 + rng.randint(-30, 250)) for _ in range(8)]
        for a, b in zip(nodes, nodes[1:] + nodes[:1]):
            draw.line((a[0], a[1], b[0], b[1]), fill=(*accent_b, 105), width=6)
        for x, y in nodes:
            draw.ellipse((x - 18, y - 18, x + 18, y + 18), fill=(*accent, 150), outline=(255, 255, 255, 160), width=3)
    elif topic_key == "audit-checklist":
        for i in range(6):
            y = 135 + i * 46
            draw.rounded_rectangle((1018, y, 1044, y + 26), radius=7, fill=(245, 244, 238, 210), outline=(*accent, 130), width=3)
            if i % 2 == 0:
                draw.line((1024, y + 14, 1032, y + 22, 1040, y + 7), fill=(*accent_b, 180), width=4)
    elif topic_key == "structured-data":
        for i in range(8):
            x = 1000 + rng.randint(-40, 140)
            y = 125 + i * 37
            draw.rounded_rectangle((x, y, x + rng.randint(95, 190), y + 13), radius=6, fill=(36, 54, 63, 98))
    else:
        for i in range(5):
            x = 1010 + rng.randint(-40, 150)
            y = 125 + i * 58
            draw.rounded_rectangle((x, y, x + rng.randint(110, 230), y + 24), radius=12, fill=(*blend(accent, accent_b, rng.random()), 95))


def add_vignette(image):
    overlay = Image.new("L", (WIDTH, HEIGHT), 0)
    draw = ImageDraw.Draw(overlay)
    draw.rectangle((0, 0, WIDTH, HEIGHT), fill=0)
    for radius, alpha in ((1080, 12), (890, 18), (710, 22)):
        mask = Image.new("L", (WIDTH, HEIGHT), 255)
        mask_draw = ImageDraw.Draw(mask)
        mask_draw.ellipse((WIDTH / 2 - radius, HEIGHT / 2 - radius * 0.62, WIDTH / 2 + radius, HEIGHT / 2 + radius * 0.62), fill=0)
        overlay = Image.composite(Image.new("L", (WIDTH, HEIGHT), alpha), overlay, mask)
    dark = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    dark.putalpha(overlay.filter(ImageFilter.GaussianBlur(60)))
    image.alpha_composite(dark)


def generate(slug, topic_key, lang, title, overwrite=False):
    out_path = OUT_DIR / f"{slug}.webp"
    if out_path.exists() and not overwrite:
        return False
    seed = seed_for(slug)
    rng = random.Random(seed)
    primary, secondary = TOPIC_ACCENTS[topic_key]
    lang_a, lang_b = LANG_ACCENTS[lang]
    accent = blend(primary, lang_a, 0.38)
    accent_b = blend(secondary, lang_b, 0.36)
    image = textured_background(seed, accent)
    add_document(image, rng, (360 + rng.randint(-35, 35), 520 + rng.randint(-28, 38)), (390, 510), rng.uniform(-13, -4), accent_b, 7)
    add_document(image, rng, (1160 + rng.randint(-28, 28), 548 + rng.randint(-25, 25)), (360, 470), rng.uniform(5, 14), accent, 6)
    add_laptop(image, rng, (805 + rng.randint(-28, 28), 405 + rng.randint(-16, 20)), accent, topic_key)
    add_topic_objects(image, rng, topic_key, accent, accent_b)
    add_phone(image, rng, (270 + rng.randint(-20, 20), 245 + rng.randint(-16, 16)), accent_b)
    draw = ImageDraw.Draw(image, "RGBA")
    for _ in range(9):
        x = rng.randint(110, 1450)
        y = rng.randint(110, 760)
        draw.ellipse((x - 2, y - 2, x + 2, y + 2), fill=(255, 255, 255, rng.randint(28, 55)))
    add_vignette(image)
    image = image.convert("RGB").filter(ImageFilter.UnsharpMask(radius=1.4, percent=94, threshold=3))
    image.save(out_path, "WEBP", quality=88, method=6)
    return True


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--all", action="store_true", help="Overwrite every complete SEO image.")
    args = parser.parse_args()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    topics, slugify = load_topics()
    written = []
    skipped = []
    for topic in topics:
        for lang in ("fr", "en", "de", "nl"):
            title = topic["titles"][lang]
            slug = slugify(title)
            if generate(slug, topic["key"], lang, title, overwrite=args.all):
                written.append(slug)
            else:
                skipped.append(slug)
    print({"written": len(written), "skipped": len(skipped), "outDir": str(OUT_DIR)})
    for slug in written:
        print(slug)


if __name__ == "__main__":
    main()
