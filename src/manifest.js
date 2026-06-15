export const legacy011 = {
  id: "legacy-0.11",
  wrapperVersion: "@ffmpeg/ffmpeg@0.11.6",
  coreVersion: "@ffmpeg/core@0.11.0",
  api: "window.FFmpeg.createFFmpeg",
  requiredFiles: [
    { name: "ffmpeg.min.js", minBytes: 20000, contains: ["createFFmpeg", "fetchFile"] },
    { name: "046d0074eee1d99a674a.js", minBytes: 100000 },
    { name: "ffmpeg-core.js", minBytes: 100000, contains: ["createFFmpegCore"] },
    { name: "ffmpeg-core.wasm", minBytes: 20000000 },
    { name: "ffmpeg-core.worker.js", minBytes: 3000 }
  ]
};

export const manifests = {
  [legacy011.id]: legacy011
};

export const defaultManifest = legacy011;
