#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["numpy>=1.26", "pillow>=10.1"]
# ///
"""Footer plate: Gérôme's "Bonaparte Before the Sphinx" in colour, the sky deepened towards the top.

    uv run tools/sky-foot.py <repo root> assets/img

Writes foot-sphinx-{2400,1600,800}.webp and prints the colour of the top edge. The footer's
field in site.css (--sky) is that colour, so the painted sky runs up into the page without a
seam. The grade is a graduated multiply: TOP at the upper edge, easing to 1 at the horizon,
so the desert keeps its light and the small text on the sky keeps its contrast."""
import sys, numpy as np
from PIL import Image
root = sys.argv[1]; out = sys.argv[2]
TOP, HORIZON = 0.80, 0.44          # multiply at the top edge; where it reaches 1 (fraction of height)
src = Image.open(root + '/references/Gerome_-_Bonaparte_Before_the_Sphinx.jpg').convert('RGB')
v = np.asarray(src, dtype=np.float32)
h, w, _ = v.shape
t = np.clip(np.arange(h, dtype=np.float32) / (HORIZON * h), 0, 1)
t = t * t * (3 - 2 * t)            # smoothstep
v = v * (TOP + (1 - TOP) * t)[:, None, None]
img = Image.fromarray(np.clip(v + 0.5, 0, 255).astype(np.uint8))
r, g, b = (int(round(c)) for c in v[:6].reshape(-1, 3).mean(axis=0))
print('top edge #%02x%02x%02x' % (r, g, b))
for tw in (2400, 1600, 800):
    th = round(h * tw / w)
    name = f'{out}/foot-sphinx-{tw}.webp'
    img.resize((tw, th), Image.LANCZOS).save(name, quality=82, method=6)
    print(name, tw, th)
