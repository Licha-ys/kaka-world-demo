from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "assets" / "generated" / "mika-core.png"
OUT_ROOT = ROOT / "public" / "assets" / "mika-seq"
CANVAS = 1024
BASE_SIZE = 740


STATE_FRAMES = {
    "default_idle": [
        {"offset": (0, 8), "scale": 1.0, "rotate": 0, "brightness": 1.0, "saturation": 1.0, "alpha": 1.0, "blink": False},
        {"offset": (0, -8), "scale": 1.01, "rotate": 0, "brightness": 1.02, "saturation": 1.0, "alpha": 1.0, "blink": False},
        {"offset": (0, -4), "scale": 1.0, "rotate": 0, "brightness": 1.03, "saturation": 1.03, "alpha": 1.0, "blink": True},
        {"offset": (0, 4), "scale": 1.0, "rotate": 0, "brightness": 1.0, "saturation": 1.0, "alpha": 1.0, "blink": False},
    ],
    "fresh_light": [
        {"offset": (0, 0), "scale": 1.0, "rotate": 0, "brightness": 1.04, "saturation": 1.08, "alpha": 0.95, "glow": (128, 232, 178, 96)},
        {"offset": (0, -14), "scale": 1.025, "rotate": -1.2, "brightness": 1.08, "saturation": 1.14, "alpha": 0.94, "glow": (128, 232, 178, 132)},
        {"offset": (0, -28), "scale": 1.03, "rotate": 1.2, "brightness": 1.1, "saturation": 1.16, "alpha": 0.96, "glow": (128, 232, 178, 150), "sparkles": "mint"},
        {"offset": (0, -8), "scale": 1.01, "rotate": 0, "brightness": 1.06, "saturation": 1.1, "alpha": 0.95, "glow": (128, 232, 178, 116)},
    ],
    "hydrated": [
        {"offset": (0, 4), "scale": 1.0, "rotate": 0, "brightness": 1.04, "saturation": 1.08, "alpha": 0.96, "glow": (133, 216, 255, 96), "water": 1},
        {"offset": (4, -6), "scale": 1.01, "rotate": 0.8, "brightness": 1.08, "saturation": 1.1, "alpha": 0.96, "glow": (133, 216, 255, 132), "water": 2},
        {"offset": (-6, -2), "scale": 1.01, "rotate": -0.8, "brightness": 1.07, "saturation": 1.12, "alpha": 0.96, "glow": (133, 216, 255, 140), "water": 3},
        {"offset": (0, 2), "scale": 1.0, "rotate": 0, "brightness": 1.05, "saturation": 1.08, "alpha": 0.96, "glow": (133, 216, 255, 112), "water": 4},
    ],
    "heavy_load": [
        {"offset": (0, 8), "scale": 1.0, "rotate": 0, "brightness": 0.99, "saturation": 1.02, "alpha": 1.0, "glow": (255, 176, 110, 84), "warm": 1},
        {"offset": (0, 28), "scale": 0.985, "rotate": 0, "brightness": 0.96, "saturation": 1.0, "alpha": 1.0, "glow": (255, 176, 110, 118), "warm": 2},
        {"offset": (0, 22), "scale": 0.99, "rotate": -1.0, "brightness": 0.96, "saturation": 0.98, "alpha": 1.0, "glow": (255, 176, 110, 130), "warm": 3},
        {"offset": (0, 14), "scale": 0.995, "rotate": 0, "brightness": 0.98, "saturation": 1.0, "alpha": 1.0, "glow": (255, 176, 110, 108), "warm": 4},
    ],
    "good_mood": [
        {"offset": (0, 0), "scale": 1.0, "rotate": 0, "brightness": 1.06, "saturation": 1.1, "alpha": 1.0, "glow": (255, 207, 90, 112), "sparkles": "gold"},
        {"offset": (0, -18), "scale": 1.02, "rotate": -2.0, "brightness": 1.1, "saturation": 1.14, "alpha": 1.0, "glow": (255, 207, 90, 148), "sparkles": "gold"},
        {"offset": (0, -34), "scale": 1.035, "rotate": 2.0, "brightness": 1.12, "saturation": 1.18, "alpha": 1.0, "glow": (255, 207, 90, 164), "sparkles": "rainbow"},
        {"offset": (0, -10), "scale": 1.01, "rotate": 0, "brightness": 1.08, "saturation": 1.12, "alpha": 1.0, "glow": (255, 207, 90, 126), "sparkles": "gold"},
    ],
    "low_energy": [
        {"offset": (0, 18), "scale": 0.995, "rotate": 0, "brightness": 0.84, "saturation": 0.82, "alpha": 0.86, "dim": 1},
        {"offset": (0, 36), "scale": 0.985, "rotate": -1.0, "brightness": 0.8, "saturation": 0.78, "alpha": 0.82, "dim": 2},
        {"offset": (0, 42), "scale": 0.98, "rotate": 1.0, "brightness": 0.78, "saturation": 0.74, "alpha": 0.8, "dim": 3, "blink": True},
        {"offset": (0, 28), "scale": 0.99, "rotate": 0, "brightness": 0.82, "saturation": 0.78, "alpha": 0.84, "dim": 4},
    ],
}


def fit_source():
    image = Image.open(SOURCE).convert("RGBA")
    image.thumbnail((BASE_SIZE, BASE_SIZE), Image.LANCZOS)
    return image


def recolor_alpha(alpha, color, blur=30):
    glow = Image.new("RGBA", alpha.size, color)
    glow.putalpha(alpha.filter(ImageFilter.GaussianBlur(blur)))
    return glow


def apply_character_adjustments(image, frame):
    adjusted = ImageEnhance.Brightness(image).enhance(frame.get("brightness", 1.0))
    adjusted = ImageEnhance.Color(adjusted).enhance(frame.get("saturation", 1.0))
    if frame.get("alpha", 1.0) < 1:
        alpha = adjusted.getchannel("A").point(lambda value: int(value * frame["alpha"]))
        adjusted.putalpha(alpha)
    if frame.get("blink"):
        adjusted = adjusted.resize((adjusted.width, int(adjusted.height * 0.985)), Image.LANCZOS)
    scale = frame.get("scale", 1.0)
    adjusted = adjusted.resize((int(adjusted.width * scale), int(adjusted.height * scale)), Image.LANCZOS)
    if frame.get("rotate"):
        adjusted = adjusted.rotate(frame["rotate"], resample=Image.BICUBIC, expand=True)
    return adjusted


def draw_sparkles(canvas, mode):
    draw = ImageDraw.Draw(canvas)
    if mode == "rainbow":
        points = [((238, 210), "#FFCF5A"), ((782, 246), "#FF9FCF"), ((804, 634), "#8BD8FF"), ((274, 620), "#7BCF8E")]
    elif mode == "mint":
        points = [((266, 248), "#7BCF8E"), ((792, 612), "#8BD8FF"), ((760, 250), "#E3FFF4")]
    else:
        points = [((250, 230), "#FFCF5A"), ((782, 290), "#FFD77E"), ((760, 654), "#FFCF5A")]
    for (x, y), color in points:
        draw.ellipse((x - 7, y - 7, x + 7, y + 7), fill=color)
        draw.line((x - 18, y, x + 18, y), fill=color, width=3)
        draw.line((x, y - 18, x, y + 18), fill=color, width=3)


def draw_water(canvas, phase):
    draw = ImageDraw.Draw(canvas, "RGBA")
    shift = phase * 16
    draw.arc((260 + shift, 268, 760 + shift, 780), 206, 282, fill=(255, 255, 255, 92), width=8)
    draw.arc((210 - shift, 180, 820 - shift, 840), 214, 284, fill=(133, 216, 255, 86), width=6)


def draw_warm_layer(canvas, phase):
    overlay = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay, "RGBA")
    alpha = 42 + phase * 12
    draw.ellipse((244, 418, 782, 814), fill=(255, 176, 110, alpha))
    canvas.alpha_composite(overlay)


def draw_dim_layer(canvas):
    overlay = Image.new("RGBA", canvas.size, (92, 106, 138, 34))
    canvas.alpha_composite(overlay)


def compose_frame(source, frame):
    canvas = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    character = apply_character_adjustments(source, frame)
    alpha = character.getchannel("A")
    x = (CANVAS - character.width) // 2 + frame["offset"][0]
    y = (CANVAS - character.height) // 2 + frame["offset"][1]

    if frame.get("glow"):
        glow = recolor_alpha(alpha, frame["glow"], blur=34)
        canvas.alpha_composite(glow, (x, y))

    canvas.alpha_composite(character, (x, y))

    if frame.get("water"):
        draw_water(canvas, frame["water"])
    if frame.get("warm"):
        draw_warm_layer(canvas, frame["warm"])
    if frame.get("dim"):
        draw_dim_layer(canvas)
    if frame.get("sparkles"):
        draw_sparkles(canvas, frame["sparkles"])

    return canvas


def main():
    source = fit_source()
    OUT_ROOT.mkdir(parents=True, exist_ok=True)
    for state, frames in STATE_FRAMES.items():
        state_dir = OUT_ROOT / state
        state_dir.mkdir(parents=True, exist_ok=True)
        for index, frame in enumerate(frames, start=1):
            output = state_dir / f"frame_{index:02d}.png"
            compose_frame(source, frame).save(output)
            print(output.relative_to(ROOT))


if __name__ == "__main__":
    main()
