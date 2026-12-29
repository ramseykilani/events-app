#!/usr/bin/env python3
"""Generate Events icons from the approved, opaque assets/icon.png (requires Pillow)."""

from pathlib import Path

from PIL import Image, ImageDraw

APP = Path(__file__).resolve().parents[1] / "apps" / "events"
ASSETS = APP / "assets"
LANCZOS = Image.Resampling.LANCZOS


def centered(logo: Image.Image, width: int) -> Image.Image:
    """Feather just the outer petrol margin into Expo's matching background."""
    tile = logo.resize((width, width), LANCZOS)
    mask = Image.new("L", tile.size)
    draw = ImageDraw.Draw(mask)
    for i in range(10):
        draw.rectangle((i, i, width - i - 1, width - i - 1), fill=round(255 * i / 9))
    tile.putalpha(mask)
    canvas = Image.new("RGBA", logo.size)
    offset = (logo.width - width) // 2
    canvas.paste(tile, (offset, offset))
    return canvas


def doorway(size: int, width: int) -> Image.Image:
    """The open doors and star, simplified for Android's alpha-only masks."""
    mask = Image.new("L", (1024, 1024))
    draw = ImageDraw.Draw(mask)
    draw.arc((98, 50, 926, 878), 180, 360, fill=255, width=74)
    for side in (-1, 1):
        draw.polygon([(512 + side * x, y) for x, y in
                      [(414, 460), (340, 262), (166, 428), (166, 974), (414, 836)]],
                     fill=255)
    draw.polygon([(512, 359), (550, 486), (643, 526), (550, 566),
                  (512, 693), (474, 566), (381, 526), (474, 486)], fill=255)
    icon = Image.new("RGBA", (size, size), (255, 255, 255, 0))
    offset = (size - width) // 2
    alpha = Image.new("L", icon.size)
    alpha.paste(mask.resize((width, width), LANCZOS), (offset, offset))
    icon.putalpha(alpha)
    return icon


def main() -> None:
    logo = Image.open(ASSETS / "icon.png")
    if logo.size != (1024, 1024) or logo.mode != "RGB":
        raise SystemExit("icon.png must be an opaque 1024×1024 RGB PNG")

    # Keep the open doors within the adaptive icon's central 66/108 dp safe circle.
    centered(logo, 620).save(ASSETS / "adaptive-icon.png")
    centered(logo, 512).save(ASSETS / "splash-icon.png")
    doorway(1024, 608).save(ASSETS / "monochrome-icon.png")
    doorway(96, 88).save(ASSETS / "notification-icon.png")

    # Each Pages project ships independently; none hotlinks another project's files.
    small = logo.resize((192, 192), LANCZOS)
    favicon = logo.resize((64, 64), LANCZOS)
    touch = logo.resize((180, 180), LANCZOS)
    small.save(ASSETS / "favicon.png")
    for site in ("landing", "landing-v2", "public"):
        favicon.save(APP / site / "favicon.png")
        small.save(APP / site / "icon.png")
        touch.save(APP / site / "apple-touch-icon.png")


if __name__ == "__main__":
    main()
