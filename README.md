# @altrepo/ffmpeg-kit

Known-compatible browser `ffmpeg.wasm` assets with a small CLI for copying and checking them.

Test the package idea in the [MP4 to MP3 Converter web version](https://altrepo.net/convert/mp4-to-mp3/).

Repository: [AltRepoYT/altrepo-ffmpeg-kit](https://github.com/AltRepoYT/altrepo-ffmpeg-kit)

This package starts with the legacy browser API because many static apps still expect:

```js
window.FFmpeg.createFFmpeg
window.FFmpeg.fetchFile
```

The included bundle pins compatible files together:

- `@ffmpeg/ffmpeg@0.11.6`
- `@ffmpeg/core@0.11.0`

## Install

```bash
npm install @altrepo/ffmpeg-kit
```

## Copy Assets

```bash
npx altrepo-ffmpeg init public/vendor/ffmpeg
```

Use `--force` to replace existing files.

## Check Assets

```bash
npx altrepo-ffmpeg doctor public/vendor/ffmpeg
```

The doctor command checks that required files exist, are plausible sizes, and that the wrapper/core expose the expected symbols.

## Plain HTML

Load the wrapper before your app code:

```html
<script src="/vendor/ffmpeg/ffmpeg.min.js" defer></script>
<script src="/js/app.js" defer></script>
```

Then initialize with local core files:

```js
const { createFFmpeg, fetchFile } = window.FFmpeg;

const ffmpeg = createFFmpeg({
  log: true,
  corePath: "/vendor/ffmpeg/ffmpeg-core.js"
});
```

## Why This Exists

`ffmpeg.wasm` is powerful, but browser setup is easy to get wrong. The wrapper, core JS, WASM binary, worker, companion chunks, and API version all have to match. This package makes that boring on purpose.
