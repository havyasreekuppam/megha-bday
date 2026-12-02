# Asset credits and status

## Local prototype art

The following SVG illustrations were drawn for this prototype and are not stock photography or depictions of Meghaa:

- `images/cars/car-front.svg` — stylised front view of a luxury sports car.
- `images/magazine/cover-art.svg` — magazine cover illustration with sports car.
- `images/portraits/portrait-placeholder.svg` — generic portrait placeholder.
- `images/memories/memory-placeholder.svg` — generic landscape placeholder.
- `images/cake/chocolate-cake.svg` — layered cake illustration used during the cutting interaction.
- `../favicon.svg` — monogram icon.

These are local assets and work without an internet connection. They are fallbacks for the missing editorial portrait, car, memory and cake photographs.

## Missing requested assets

No downloaded Unsplash/Pexels/Pixabay photographs or audio files are included. The npm registry and public host DNS were unavailable from the workspace during this implementation, so binary asset downloads and source/licence verification could not be completed. The audio controller currently produces quiet Web Audio tones only; no background music or recorded SFX are bundled.

When replacing the placeholders, download from a source page with a verified licence and record the photographer/creator, source page, licence and local filename here. Do not substitute CDN URLs for local files.

## User-provided assets

- `images/cars/ferrari-44-cutout.png` — transparent cutout of the user-provided Ferrari SF-25 #44 image (`image(3).png` in the project root). The body and wheel layers in `ferrari-44-body.png`, `ferrari-44-front-wheel.png`, and `ferrari-44-rear-wheel.png` are derived from that same photograph for the welcome screen departure animation.
