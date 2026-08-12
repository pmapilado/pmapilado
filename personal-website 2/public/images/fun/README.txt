FOR FUN / BEYOND WORK PHOTOS
==============================

What goes here: personal photos for each interest category shown on the
For Fun page and the Beyond Work section of Home (gardening, DIY,
thrifting, baking, travel, yoga, surfing, etc).

Recommended file type: .jpg or .webp.
Recommended aspect ratio: flexible — PhotoGrid handles mixed aspect ratios
gracefully via object-fit: cover, so square, portrait, or landscape photos
all work fine. Aim for at least 800px on the shortest side.

Naming convention already used in src/data/interests.js:
  <category>-01.svg, <category>-02.svg, etc.
  e.g. gardening-01.svg, movement-02.svg

To add a new photo to an existing category, drop the file in this folder
and add its path + descriptive alt text to that category's `images` array
in src/data/interests.js. To add a whole new category (e.g. "Skiing"),
add a new object to the `interests` array in that same file — no
component code changes needed.

Filenames referenced in src/data/interests.js must match exactly what's
in this folder, including the file extension.
