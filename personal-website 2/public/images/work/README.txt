WORK / CASE STUDY PHOTOS
=========================

What goes here: hero and supporting images for each case study on the
Work and Work Detail pages.

Recommended file type: .jpg or .webp for photos/screenshots, .png for
screenshots with transparency or crisp UI detail.
Recommended aspect ratio: 3:2 for hero images, flexible for supporting
images (the PhotoGrid and detail layout both crop gracefully via
object-fit: cover).

Naming convention already used in src/data/work.js:
  project-<n>-hero.svg   <- main/cover image for project <n>
  project-<n>-01.svg,    <- additional supporting images
  project-<n>-02.svg

To add real photos, replace these placeholder .svg files with your own
.jpg/.webp files, then update the `images` array for that project in
src/data/work.js so each `src` path matches your new filename exactly.
