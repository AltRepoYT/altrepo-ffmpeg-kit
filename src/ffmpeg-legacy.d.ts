declare global {
  interface Window {
    FFmpeg: {
      createFFmpeg: (options?: any) => any;
      fetchFile: (url: string | File | Blob) => Promise<Uint8Array>;
    };
  }
}
export {};
