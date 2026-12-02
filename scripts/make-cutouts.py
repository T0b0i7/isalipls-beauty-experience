"""Build transparent cap/body layers from the official product photograph.

Each gloss crop is masked along the real bottle contour, then split at the
cap seam detected in the photograph. No pixel of the product is redrawn.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "products"
OUT = SRC / "cutouts"
OUT.mkdir(parents=True, exist_ok=True)

W, H = 440, 900
SEAM = 392
LEFT, RIGHT = 112, 327
TOP, BOTTOM = 30, 881


def rounded_mask(box, radius, corners):
    """Supersampled rounded rectangle mask with selected corners."""
    scale = 4
    mask = Image.new("L", (W * scale, H * scale), 0)
    draw = ImageDraw.Draw(mask)
    x0, y0, x1, y1 = [v * scale for v in box]
    r = radius * scale
    draw.rounded_rectangle(
        (x0, y0, x1, y1),
        radius=r,
        fill=255,
        corners=corners,
    )
    mask = mask.resize((W, H), Image.LANCZOS)
    return mask.filter(ImageFilter.GaussianBlur(0.45))


def build(index):
    src = Image.open(SRC / f"gloss-{index}.jpg").convert("RGBA")

    # Cap: rounded top, straight seam at the cap/body junction.
    cap_box = (LEFT, TOP, RIGHT, SEAM + 3)
    cap_mask = rounded_mask(cap_box, 26, (True, True, False, False))
    cap = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    cap.paste(src, (0, 0), cap_mask)
    cap.save(OUT / f"gloss-{index}-cap.png", optimize=True)

    # Body: straight top, rounded glass base.
    body_box = (LEFT, SEAM - 2, RIGHT, BOTTOM)
    body_mask = rounded_mask(body_box, 30, (False, False, True, True))
    body = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    body.paste(src, (0, 0), body_mask)
    body.save(OUT / f"gloss-{index}-body.png", optimize=True)

    # A small preview strip to verify edges on a dark surface.
    preview = Image.new("RGBA", (W, H), (54, 12, 27, 255))
    preview.alpha_composite(cap)
    preview.alpha_composite(body)
    return preview


previews = [build(i) for i in range(1, 5)]
sheet = Image.new("RGBA", (W * 4, H), (54, 12, 27, 255))
for i, preview in enumerate(previews):
    sheet.alpha_composite(preview, (i * W, 0))
sheet.convert("RGB").resize((W * 4 // 2, H // 2), Image.LANCZOS).save(
    ROOT / "docs" / "screenshots" / "_cutouts-preview.jpg", quality=88
)
print("cutouts written to", OUT)
