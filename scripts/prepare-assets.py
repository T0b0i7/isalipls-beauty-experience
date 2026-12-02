"""Generate product crops and PWA icons from the official brand visuals."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


def crop_products() -> None:
    src = Image.open(PUBLIC / "products" / "collection.jpg").convert("RGB")
    w, h = src.size
    print("collection:", src.size)
    # Bottle columns measured on the 1080x764 official photograph.
    boxes = [
        (176, 96, 352, 712),
        (366, 96, 542, 712),
        (556, 96, 732, 712),
        (746, 96, 922, 712),
    ]
    sx = w / 1080
    sy = h / 764
    for i, (l, t, r, b) in enumerate(boxes, start=1):
        box = (round(l * sx), round(t * sy), round(r * sx), round(b * sy))
        crop = src.crop(box)
        # Normalise to a consistent card-friendly ratio and upscale gently.
        target = (440, 900)
        ratio = min(target[0] / crop.width, target[1] / crop.height)
        resized = crop.resize(
            (round(crop.width * ratio), round(crop.height * ratio)),
            Image.LANCZOS,
        )
        canvas = Image.new("RGB", target, (247, 214, 219))
        canvas.paste(resized, ((target[0] - resized.width) // 2, (target[1] - resized.height) // 2))
        canvas.save(PUBLIC / "products" / f"gloss-{i}.jpg", quality=90, optimize=True)
        print("wrote gloss-%d.jpg %s" % (i, canvas.size))


def rounded(img: Image.Image, radius: int) -> Image.Image:
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, img.size[0], img.size[1]), radius=radius, fill=255)
    out = img.convert("RGBA")
    out.putalpha(mask)
    return out


def icons() -> None:
    logo = Image.open(PUBLIC / "branding" / "isalipls-logo.jpg").convert("RGB")
    sizes = {
        "icon-192.png": 192,
        "icon-512.png": 512,
        "icon-maskable-512.png": 512,
        "apple-touch-icon.png": 180,
    }
    for name, size in sizes.items():
        canvas = Image.new("RGB", (size, size), (248, 208, 214))
        inner = int(size * (0.78 if "maskable" in name else 0.9))
        art = logo.resize((inner, inner), Image.LANCZOS)
        canvas.paste(art, ((size - inner) // 2, (size - inner) // 2))
        if "maskable" in name:
            # Keep the artwork inside the 80% safe zone.
            mask = Image.new("L", (size, size), 0)
            ImageDraw.Draw(mask).ellipse((size * 0.08, size * 0.08, size * 0.92, size * 0.92), fill=255)
            mask = mask.filter(ImageFilter.GaussianBlur(1))
            canvas = Image.composite(canvas, Image.new("RGB", (size, size), (248, 208, 214)), mask)
        canvas.save(PUBLIC / "icons" / name, optimize=True)
        print("wrote", name, size)

    # Next.js app icon + favicon
    app_icon = logo.resize((256, 256), Image.LANCZOS)
    app_icon.save(ROOT / "src" / "app" / "icon.png", optimize=True)

    # Open Graph card (1200x630) built from the official mockup.
    mock = Image.open(PUBLIC / "branding" / "mockup.png").convert("RGB")
    og = Image.new("RGB", (1200, 630), (250, 220, 226))
    ratio = max(1200 / mock.width, 630 / mock.height)
    resized = mock.resize((round(mock.width * ratio), round(mock.height * ratio)), Image.LANCZOS)
    left = (resized.width - 1200) // 2
    top = (resized.height - 630) // 2
    og.paste(resized.crop((left, top, left + 1200, top + 630)), (0, 0))
    og.save(PUBLIC / "branding" / "og.jpg", quality=86, optimize=True)
    print("wrote og.jpg 1200x630")


if __name__ == "__main__":
    crop_products()
    icons()
