from PIL import Image

src = r"C:\Users\malsaati\Desktop\pers\hello-react-playground\src\assets\images\brand\logo-wcs.webp"
out = r"C:\Users\malsaati\Desktop\pers\hello-react-playground\src\assets\images\brand\logo-wcs-header.webp"

img = Image.open(src).convert("RGBA")
pixels = img.load()
w, h = img.size

GOLD = (197, 143, 57)  # #C58F39


def is_near_black(r, g, b, a):
    return a > 0 and r < 28 and g < 28 and b < 28


def is_gold(r, g, b, a):
    if a < 10:
        return False
    return r > 110 and g > 60 and b < 130 and r >= g and (r - b) > 30


def is_plum_wordmark(r, g, b, a):
    if a < 10 or is_near_black(r, g, b, a) or is_gold(r, g, b, a):
        return False
    brightness = (r + g + b) / 3.0
    # Dark burgundy / mauve wordmark tones
    if brightness < 95 and r >= g - 5 and g >= b - 12 and r > 25:
        return True
    if 40 <= r <= 110 and 20 <= g <= 80 and 30 <= b <= 90 and brightness < 100:
        return True
    return False


changed = 0
transparent = 0
for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        if is_near_black(r, g, b, a):
            pixels[x, y] = (0, 0, 0, 0)
            transparent += 1
        elif is_plum_wordmark(r, g, b, a):
            brightness = max((r + g + b) / 3.0, 1.0)
            # Soften antialias edges while keeping solid glyph areas gold
            if brightness > 30:
                pixels[x, y] = (*GOLD, a)
            else:
                t = brightness / 30.0
                pixels[x, y] = (
                    int(GOLD[0] * t),
                    int(GOLD[1] * t),
                    int(GOLD[2] * t),
                    a,
                )
            changed += 1
        elif is_gold(r, g, b, a):
            pixels[x, y] = (*GOLD, a)

img.save(out, "WEBP", quality=95)
print(f"saved {out}")
print(f"wordmark pixels recolored: {changed}, black->transparent: {transparent}")
