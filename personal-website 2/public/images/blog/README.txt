NOTES / BLOG COVER PHOTOS
===========================

What goes here: cover images for each post shown on the Notes page and at
the top of each individual note (blog post).

Recommended file type: .jpg or .webp.
Recommended aspect ratio: 16:10 (landscape), at least 1200x750px so it
looks sharp as a large cover image.

Naming convention already used in src/data/notes.js:
  <topic>-cover.svg

To add a new post, add a new object to the `notes` array in
src/data/notes.js (slug, title, date, category, coverImage, excerpt,
content, tags), and drop the matching cover image file in this folder.
Filenames referenced in src/data/notes.js must match exactly what's in
this folder, including the file extension.
