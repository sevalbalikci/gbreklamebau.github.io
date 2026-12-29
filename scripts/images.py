#!/usr/bin/env python3
"""
Image pipeline for gbreklamebau.com.

Reads content/images.json, takes each original from image-originals/
(not deployed) and writes:

  assets/img/<slug>-640.webp, -960.webp, -1600.webp   (never upscaled)
  assets/img/og/<slug>.jpg                             (1200x630, if "og": true)
  assets/img/og/home.jpg                               (branded share image)
  assets/img/logo-<w>.webp                             (header logo)
  content/images.generated.json                        (sizes for the build)

EXIF and other metadata are dropped (Pillow only writes what it is given),
and the EXIF orientation is applied first so portrait photos stay upright.

Run after adding or changing a photo, then run the site build:
  python3 scripts/images.py && node scripts/build.mjs
Only missing or outdated files are written; --force rewrites everything.
Needs Pillow (pip install Pillow).
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "image-originals")
OUT = os.path.join(ROOT, "assets", "img")
OG = os.path.join(OUT, "og")
WIDTHS = [640, 960, 1600]
QUALITY = 76
FORCE = "--force" in sys.argv


def outdated(target, source):
    return FORCE or not os.path.exists(target) or os.path.getmtime(target) < os.path.getmtime(source)


def load(path):
    im = Image.open(path)
    im = ImageOps.exif_transpose(im)
    return im.convert("RGB")


def cover(im, w, h):
    """Crop to w:h around the centre, then resize."""
    return ImageOps.fit(im, (w, h), Image.LANCZOS, centering=(0.5, 0.5))


def main():
    data = json.load(open(os.path.join(ROOT, "content", "images.json"), encoding="utf-8"))
    os.makedirs(OG, exist_ok=True)
    generated = {}
    expected = set()
    seen = set()

    for entry in data["images"]:
        slug, src = entry["slug"], os.path.join(SRC, entry["src"])
        if slug in seen:
            sys.exit(f"duplicate slug: {slug}")
        seen.add(slug)
        if not os.path.exists(src):
            sys.exit(f"missing original for {slug}: {src}")
        im = None
        with Image.open(src) as probe:
            probe = ImageOps.exif_transpose(probe)
            width, height = probe.size
        widths = [w for w in WIDTHS if w < width] + [min(width, WIDTHS[-1])]
        widths = sorted(set(widths))
        for w in widths:
            target = os.path.join(OUT, f"{slug}-{w}.webp")
            expected.add(target)
            if outdated(target, src):
                im = im or load(src)
                h = round(height * w / width)
                im.resize((w, h), Image.LANCZOS).save(target, "WEBP", quality=QUALITY, method=6)
        if entry.get("og"):
            target = os.path.join(OG, f"{slug}.jpg")
            expected.add(target)
            if outdated(target, src):
                im = im or load(src)
                cover(im, 1200, 630).save(target, "JPEG", quality=82, optimize=True, progressive=True)
        generated[slug] = {
            "alt": entry["alt"],
            "width": width if width <= WIDTHS[-1] else WIDTHS[-1],
            "height": round(height * min(width, WIDTHS[-1]) / width),
            "widths": widths,
            "og": bool(entry.get("og")),
        }

    expected |= make_logo()
    expected |= make_home_share(generated)

    # Remove files in assets/img that no entry produces any more
    for folder in (OUT, OG):
        for name in os.listdir(folder):
            path = os.path.join(folder, name)
            if os.path.isfile(path) and path not in expected:
                os.remove(path)
                print("removed", os.path.relpath(path, ROOT))

    with open(os.path.join(ROOT, "content", "images.generated.json"), "w", encoding="utf-8") as fh:
        json.dump(generated, fh, ensure_ascii=False, indent=1, sort_keys=True)
        fh.write("\n")
    print(f"{len(generated)} images ready")


def make_logo():
    """Header logo: shown at 46px height (.logo in modern-style.css), plus a 2x file."""
    src = os.path.join(SRC, "logo.png")
    out = set()
    for h in (46, 92):
        target = os.path.join(OUT, f"logo-{h}.webp")
        out.add(target)
        if outdated(target, src):
            im = Image.open(src).convert("RGBA")
            w = round(im.width * h / im.height)
            im.resize((w, h), Image.LANCZOS).save(target, "WEBP", lossless=True, method=6)
    return out


def make_home_share(generated):
    """1200x630 share image for the homepage and pages without their own."""
    target = os.path.join(OG, "home.jpg")
    photo = os.path.join(SRC, "reklamebau/product40.jpg")
    font_path = os.path.join(ROOT, "scripts", "fonts", "InstrumentSerif-Regular.ttf")
    if not outdated(target, photo) and os.path.getmtime(target) >= os.path.getmtime(__file__):
        return {target}
    im = cover(load(photo), 1200, 630)
    # dark veil on the left for legible type
    veil = Image.new("L", (1200, 630))
    vd = ImageDraw.Draw(veil)
    for x in range(1200):
        vd.line([(x, 0), (x, 630)], fill=int(max(0, 215 - x * 0.22)))
    im = Image.composite(Image.new("RGB", im.size, (13, 20, 28)), im, veil)
    d = ImageDraw.Draw(im)
    big = ImageFont.truetype(font_path, 76)
    small = ImageFont.truetype(font_path, 34)
    d.text((64, 300), "Leuchtreklame &", font=big, fill=(243, 240, 234))
    d.text((64, 380), "Metalltechnik aus Graz", font=big, fill=(241, 220, 174))
    d.text((64, 500), "G & B Reklamebau  ·  gbreklamebau.com", font=small, fill=(243, 240, 234))
    logo = Image.open(os.path.join(SRC, "logo.png")).convert("RGBA")
    lh = 110
    logo = logo.resize((round(logo.width * lh / logo.height), lh), Image.LANCZOS)
    im.paste(logo, (64, 70), logo)
    im.save(target, "JPEG", quality=84, optimize=True, progressive=True)
    return {target}


if __name__ == "__main__":
    main()
