import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("out");
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const port = Number(process.env.PORT || 4173);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

async function send(response, path, status, head) {
  const file = await stat(path);
  if (!file.isFile()) throw new Error("Not a file");
  response.writeHead(status, {
    "Content-Type": types[extname(path)] || "application/octet-stream",
    "Content-Length": file.size,
  });
  if (head) response.end();
  else createReadStream(path).pipe(response);
}

createServer(async (request, response) => {
  const head = request.method === "HEAD";
  if (request.method !== "GET" && !head) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  try {
    const { pathname, search } = new URL(request.url, "http://localhost");
    if (prefix && pathname === prefix) {
      response.writeHead(308, { Location: `${prefix}/${search}` }).end();
      return;
    }
    if (!pathname.startsWith(`${prefix}/`)) throw new Error("Outside preview base path");
    const localPath = decodeURIComponent(pathname.slice(prefix.length));
    const requested = resolve(root, `.${localPath}`);
    if (requested !== root && !requested.startsWith(root + sep))
      throw new Error("Outside export root");

    const entry = await stat(requested);
    if (entry.isDirectory() && !pathname.endsWith("/")) {
      response.writeHead(308, { Location: `${pathname}/${search}` }).end();
      return;
    }

    await send(
      response,
      entry.isDirectory() ? join(requested, "index.html") : requested,
      200,
      head,
    );
  } catch {
    try {
      await send(response, join(root, "404.html"), 404, head);
    } catch {
      response.writeHead(404).end();
    }
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Static export running at http://127.0.0.1:${port}${prefix}/`);
});
