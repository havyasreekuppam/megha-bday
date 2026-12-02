# MEGHAA — Chapter 25

A responsive, cinematic birthday keepsake built with React, TypeScript and Vite. All prototype artwork is stored locally in `public/assets/images`; it is original vector illustration and is clearly labelled as placeholder art rather than a photograph of Meghaa.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

The project uses pinned dependency versions in `package.json` and `package-lock.json`. Runtime does not need a backend or external image/audio service. The current audio controller creates short Web Audio tones on user interaction; it does not include a licensed background music track.

## Personalise the content

Edit [`src/config/birthday.ts`](src/config/birthday.ts) for Meghaa’s name, birthday dates, magazine copy, wishes, memory descriptions, hidden note and closing message. Swap the photo-like illustrations referenced in [`src/components/shared/assets.ts`](src/components/shared/assets.ts) for approved local images when they are available. Keep a source and licence record in [`public/assets/ASSET-CREDITS.md`](public/assets/ASSET-CREDITS.md).

## Add real photographs and audio

Put car imagery in `public/assets/images/cars`, cover and page art in `magazine`, portraits in `portraits`, memory photographs in `memories`, and cake imagery in `cake`. Add cleared audio under `public/assets/audio` and update `AudioController` before enabling external tracks. The current placeholder illustrations are self-created SVGs, not downloaded stock assets.

## Deploy to Vercel

Import the repository into Vercel. Use `npm run build` as the build command and `dist` as the output directory. No environment variables are required.

## Magazine songs

The six supplied pages are in `public/assets/magazine` and ordered in `src/config/magazine.ts`.
To enable playback, supply cleared recordings of Manasa from Ye Maaya Chesave
and the Pesamale recording shown on page 6. Save them as
`public/assets/audio/manasa.mp3` and `public/assets/audio/pesamale.mp3`, then set
the two song `src` values in `src/config/magazine.ts` to
`/assets/audio/manasa.mp3` and `/assets/audio/pesamale.mp3` respectively.
Playback starts from the page hotspot and pauses when turning the page or scrolling away.
