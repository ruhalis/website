# Design 14: painted sky, one screen

The whole page is the daylight sky of Gérôme's "Bonaparte Before the Sphinx" and runs into the
footer picture with no line. Both paintings are untouched.

- Ground: --night #2a548a at the top to --dusk #3a6796 (= --sky, the picture's top edge). Over it,
  the painted ground: assets/img/sky-grain.webp (canvas weave, faint), sky-mottle-a/b.webp (soft
  colour blotches cut from two parts of the sky, drawn at different sizes so their repeats never
  line up), and six very large radial patches placed once down the page, none near the foot. The
  tiles are neutral grey, laid with background-blend-mode: overlay. The footer has no field of its
  own; the picture is masked in over its top 13 to 16 per cent.
- Ink: sand white #fbf4e3, quiet text #f1ead9. Details (halo, play rings, underlines, numbers,
  buttons) are the Sphinx's lit ochre, --gold #f0cf8c; text on a gold button is --coat #1b2238.
- Projects are a viewer: a list of seven rows (still, name, one-line result, length) and one screen.
  A row puts its project on the screen; when a clip ends the next one starts (the two short loops
  play twice first; a browser that refuses to start a clip with sound leaves it waiting with the
  ring). Under 900px the screen comes first and the list sits under it. Without the script the
  seven follow each other.
- Text is short on purpose: one lede and at most one more sentence per project, a one-sentence
  About with the CV button, Contact. Experience is not on the page; it is in the CV.
- The top line is sticky and gets a pane of sky once the hero has gone by.
- The Go2 clip's baked-in side bars are recoloured to the sky (about #2c5b93); the poster matches.

## Previous: design 13j, gold details

Variant: design 13i with the Saxe line work turned gold, --gold #dcb667 (7.9:1 on --night, 5:1
on --dusk): the halo round the rider's head, the play rings, link underlines, focus outlines,
and the plate numbers ("Plate II."). Nothing else changes; text stays off-white and cool grey.

## Previous: design 13i, one sky

Variant: design 13h with the black gone. The whole page is the sky above the footer painting:
the body is a gradient from --night #13254a at the top to --dusk #264574 (flat for the last
fifth), and the footer runs from --dusk into the painted sky. What was Saxe text is off-white
ink (the name, the role, "Projects", plate titles, section labels); plate captions and quiet
text are the cool grey #c7ccd8 (9.5:1 on --night, 6:1 on --dusk). Saxe #9bbdf0 stays for line
work only: the halo, the play rings, link underlines, focus. The navy band is no longer a band:
About, Experience and Contact sit on the same sky under a hairline. The hero plate is still the
greyscale-on-black render, screened onto the blue (mix-blend-mode: screen), so its black is the
sky. Black remains behind the videos and in the fade under the footer credits. The Go2 clip has
black side bars baked into part of its footage, which now show against the blue.

## Previous: design 13h, the page ends in daylight

Variant: design 13g with a new footer. Gérôme's "Bonaparte Before the Sphinx" (1886, public
domain) fills the bottom of the page in colour, full width, and the footer text lies inside it.
From 1280px up the picture starts at the navy band, whose navy thins out over the top 15vw of the
sky, and the text sits in the open left half of that sky, clear of the Sphinx (the block is 57vw
wide; the head starts at 57%): the name in Bodoni, the intro line, two link columns (the seven
projects; About, Experience, Contact, CV). The two painting credits and the copyright lie over
the foreground at the foot of the picture, which fades to black there. Narrower than 1280px the
text stands above the picture on a navy-to-sky gradient and laps its top 8vw, where the picture
is masked in; on phones the credits go under the picture on black.
tools/sky-foot.py renders assets/img/foot-sphinx-{800,1600,2400}.webp. It deepens the sky only
(pixels bluer than red): 0.83 at the top edge, 0.66 from 26% to 38% of the height, back to 1 at
50%, with a little saturation, so ink on the sky is 4.8:1 or better down to where the text ends
and the Sphinx and the sand keep their light. It prints the top-edge colour, --sky #3a6796.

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
