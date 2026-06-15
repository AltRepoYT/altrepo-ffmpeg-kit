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

export const modern012st = {
  id: "modern-0.12-st",
  wrapperVersion: "@ffmpeg/ffmpeg@0.12.10",
  coreVersion: "@ffmpeg/core@0.12.10",
  api: "class FFmpeg",
  requiredFiles: [
    { name: "ffmpeg.js", minBytes: 4000, contains: ["FFmpeg"] },
    { name: "814.ffmpeg.js", minBytes: 2000 },
    { name: "ffmpeg-core.js", minBytes: 100000, contains: ["createFFmpegCore"] },
    { name: "ffmpeg-core.wasm", minBytes: 30000000 }
  ]
};

export const modern012mt = {
  id: "modern-0.12-mt",
  wrapperVersion: "@ffmpeg/ffmpeg@0.12.10",
  coreVersion: "@ffmpeg/core-mt@0.12.10",
  api: "class FFmpeg",
  requiredFiles: [
    { name: "ffmpeg.js", minBytes: 4000, contains: ["FFmpeg"] },
    { name: "814.ffmpeg.js", minBytes: 2000 },
    { name: "ffmpeg-core.js", minBytes: 100000, contains: ["createFFmpegCore"] },
    { name: "ffmpeg-core.wasm", minBytes: 30000000 },
    { name: "ffmpeg-core.worker.js", minBytes: 3000 }
  ]
};

export const manifests = {
  [legacy011.id]: legacy011,
  [modern012st.id]: modern012st,
  [modern012mt.id]: modern012mt
};

export const defaultManifest = legacy011;
