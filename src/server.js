import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";

const mimeTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".wasm": "application/wasm",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg"
};

export async function serveDirectory(dir, port = 8080) {
  const server = createServer(async (req, res) => {
    // Add COOP/COEP headers for SharedArrayBuffer support
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");

    try {
      // Remove query string
      const urlPath = req.url.split('?')[0];
      let filePath = join(dir, urlPath === "/" ? "index.html" : urlPath);
      
      const fileStat = await stat(filePath).catch(() => null);
      if (fileStat && fileStat.isDirectory()) {
        filePath = join(filePath, "index.html");
      }

      const content = await readFile(filePath);
      const ext = extname(filePath).toLowerCase();
      res.setHeader("Content-Type", mimeTypes[ext] || "application/octet-stream");
      res.writeHead(200);
      res.end(content);
    } catch (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404);
        res.end("404 Not Found");
      } else {
        res.writeHead(500);
        res.end("500 Internal Server Error: " + err.message);
      }
    }
  });

  server.listen(port, () => {
    console.log(`Serving ${dir} on http://localhost:${port}`);
    console.log(`Headers injected:`);
    console.log(` - Cross-Origin-Opener-Policy: same-origin`);
    console.log(` - Cross-Origin-Embedder-Policy: require-corp`);
  });
}
