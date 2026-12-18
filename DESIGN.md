# Design 13h: the page ends in daylight

Variant: design 13g with a new footer. Gérôme's "Bonaparte Before the Sphinx" (1886, public
domain) fills the bottom of the page in colour, full width. Its sky runs up into the page as the
footer's field: the navy band deepens into --sky #40658b, the colour of the painting's top edge,
and the top 13% of the picture is masked out so there is no seam. On the sky: the name in Bodoni,
the intro line, two link columns (the seven projects; About, Experience, Contact, CV), a rule,
then the two painting credits and the copyright, which lie over the top 8vw of the picture.
tools/sky-foot.py renders assets/img/foot-sphinx-{800,1600,2400}.webp with a graduated multiply
(0.80 at the top edge, 1 at the horizon) so ink on the sky stays at 4.5:1 or better and the
desert keeps its light, and prints the top-edge colour for --sky.

## Previous: design 13g, Saxe halo, all blue, posters in colour

Variant: design 13f with the burgundy gone and the posters lifted. The band is navy #15284d
(was burgundy #5a1828); the "Projects" heading and the six plate titles are Saxe, so blue is
the page's one colour. Saxe is brighter: #9bbdf0 (10.9:1 on black, 7.6:1 on the band; was
#84aee3). Band muted text is a cool grey #c7ccd8 (9.0:1). The posters are no longer crushed
greyscale: tools/dark-posters.py now writes the frame itself, in colour, at 80% (a linear
multiply, no curve), and the CSS brightness(1.25) on them is gone, so the still sits exactly
one step below the footage and lifts to it on play. The burgundy values are kept below for
reference.

## Previous: design 13f

Variant: design 13d with more contrast so the page reads less dark. Field stays pure black; the
band is a visible burgundy #5a1828 (was #3a0c14); headings and plate titles #dc5f7b (6.0:1, was
#9c2f44 at 2.9:1); Saxe #84aee3 (9.1:1, was #4F7CAC); ink #f8f5ef; muted #bdb5a8 (10:1); band
muted #cdbfb0 (7.3:1 on the band); Saxe on the band 5.7:1; hero credit #857e73 (5.2:1); rules
rgba(170,162,148,.32). The hero rider is lifted with filter: brightness(1.6) contrast(1.05)
on the black field (no glow behind him); the posters get brightness(1.25); black stays black,
so nothing seams. A navy glow behind the rider was tried and dropped. Design 13e (ink-navy and
brass) was tried and reverted.

## Previous: design 13d

Variant: design 13 unchanged except for text colour. The stepped name, the role line and the
monospace plate captions are Saxe blue #4F7CAC; the "Projects" heading and the six small-caps
plate titles are a legible burgundy #9c2f44. On the dark burgundy band the "About" and "Contact"
headings are Saxe blue instead. Body paragraphs stay off-white/muted; rules stay grey.
Contrast (WCAG): Saxe on black 4.81:1; #9c2f44 on black 2.90:1 (display sizes only, 1.45rem+,
just under 3:1); Saxe on band #3a0c14 3.87:1; ink #ece7dc on black 17.03:1, on band 13.71:1;
band muted #a99e8e on band 6.41:1.

## Base: design 13, Saxe halo

Concept: design 05's dark rider, design 01's stepped name and design 07's plates, on pure black.
The rider from David's "Napoleon Crossing the Alps" is a very dark greyscale cut-out dissolving
into black across the right two thirds of a short (about 70vh) hero; one 1.5px Saxe-blue ring is
drawn slowly around his head (static under reduced motion). "Arlan / Baikurazov" in Bodoni Moda
sits left, the surname stepped in by 0.72em, overlapping the dark part of the plate. The six
projects follow at once as two columns of plates (one on phones): small-caps title, 1px rule,
dark greyscale poster, a monospace caption "Plate I. … [3:22, sound]", then the description.
The play control is a small Saxe-blue ring with a triangle. About and Contact sit on the page's
only colour field, one dark burgundy band.

- Palette: field #000; band #3a0c14; accent Saxe blue #4F7CAC (rings, link underlines, focus);
  text #ece7dc, muted #8f877a (#a99e8e on the band); rules rgba(143,135,122,.26).
- Type: Bodoni Moda for the name and the About statement; Montserrat Light (300) for the Projects
  heading, plate titles and body; system monospace for labels, captions and the footer.
- Assets: assets/img/hero-halo-{800,1400}.webp from tools/halo-hero.py; assets/posters/*-dark.webp
  from tools/dark-posters.py. The ring SVG is cropped like the picture (cover, top-aligned).
- site.js: one clip plays at a time and nothing autoplays (the 5 s pick-up clip loops once started);
  without JS every clip is a plain <video controls>. 404.html restyled to match.

Video posters are plain dark greyscale with no vignette.
