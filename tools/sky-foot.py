#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["numpy>=1.26", "pillow>=10.1"]
# ///
"""Footer plate: Gérôme's "Bonaparte Before the Sphinx" in colour, the sky deepened.

    uv run tools/sky-foot.py <repo root> assets/img

Writes foot-sphinx-{2400,1600,800}.webp and prints the colour of the top edge. The footer's
field in site.css (--sky) is that colour, so the painted sky runs up into the page without a
seam. The grade is a multiply on the sky only (pixels bluer than they are red), by row: the
painted sky pales steadily towards the horizon, and K holds it at one deep blue down to where
the footer text ends, then lets it go (with a little saturation, as the lower sky is greyer), so the text keeps its contrast and the haze, the Sphinx
and the sand keep their light."""
import sys, numpy as np
from PIL import Image
root = sys.argv[1]; out = sys.argv[2]
Y = [0.00, 0.08, 0.16, 0.26, 0.38, 0.50]   # fraction of the height
K = [0.83, 0.75, 0.70, 0.66, 0.66, 1.00]   # multiply on the sky there
src = Image.open(root + '/references/Gerome_-_Bonaparte_Before_the_Sphinx.jpg').convert('RGB')
v = np.asarray(src, dtype=np.float32)
h, w, _ = v.shape
k = np.interp(np.arange(h) / h, Y, K)
r = round(0.02 * h)                  # round the corners of the profile
g = np.exp(-0.5 * (np.arange(-3 * r, 3 * r + 1) / r) ** 2)
k = np.convolve(np.pad(k, 3 * r, mode='edge'), g / g.sum(), mode='valid').astype(np.float32)
sky = np.clip((v[..., 2] - v[..., 0] - 8) / 30, 0, 1)
sky = sky * sky * (3 - 2 * sky)      # smoothstep: 1 on the sky, 0 on stone and sand
d = (1 - k)[:, None] * sky           # how much each pixel is deepened
grey = v.mean(axis=2, keepdims=True)
v = grey + (v - grey) * (1 + 1.1 * d)[..., None]   # the lower sky is greyer: keep it blue as it darkens
v = v * (1 - d)[..., None]
img = Image.fromarray(np.clip(v + 0.5, 0, 255).astype(np.uint8))
r, g, b = (int(round(c)) for c in v[:6].reshape(-1, 3).mean(axis=0))
print('top edge #%02x%02x%02x' % (r, g, b))
for tw in (2400, 1600, 800):
    th = round(h * tw / w)
    name = f'{out}/foot-sphinx-{tw}.webp'
    img.resize((tw, th), Image.LANCZOS).save(name, quality=82, method=6)
    print(name, tw, th)
