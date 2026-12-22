/**
 * Video streaming for files in public/media.
 *
 * Static hosting answers every request with the whole file. iPhones and Safari refuse to play a
 * video unless the server can send it in byte ranges, so /watch/<file> reads the file from
 * /media/<file> and honours the Range header.
 */
// File name to size in bytes, read from public/media at build time (see vite.config.ts), because
// the asset host does not always report a length.
declare const __MEDIA_SIZES__: Record<string, number>;

type Assets = { fetch: (request: Request) => Promise<Response> };
type RuntimeRequest = Request & {
  runtime?: { cloudflare?: { env?: { ASSETS?: Assets } } };
};

export function parseRange(header: string | null, size: number) {
  const m = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!m || (!m[1] && !m[2])) return null;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return start > end || start >= size ? ("invalid" as const) : { start, end };
}

/** Pass through only bytes start..end of a stream, then stop reading. */
function slice(body: ReadableStream<Uint8Array>, start: number, end: number) {
  const reader = body.getReader();
  let at = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return controller.close();
        const from = Math.max(0, start - at);
        const to = Math.min(value.byteLength, end + 1 - at);
        at += value.byteLength;
        if (to > from) controller.enqueue(value.subarray(from, to));
        if (at > end) {
          controller.close();
          await reader.cancel();
          return;
        }
        if (to > from) return;
      }
    },
    cancel: (reason) => reader.cancel(reason),
  });
}

export async function serveMedia(request: Request, env: unknown): Promise<Response | null> {
  const url = new URL(request.url);
  const name = url.pathname.match(/^\/watch\/([^/]+)$/)?.[1];
  const size = name ? __MEDIA_SIZES__[name] : undefined;
  if (!size) return null;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { allow: "GET, HEAD" } });
  }

  const source = new URL(`/media/${name}`, url);
  const assets =
    (env as { ASSETS?: Assets } | undefined)?.ASSETS ??
    (request as RuntimeRequest).runtime?.cloudflare?.env?.ASSETS;
  // Local dev server has no asset binding, and already supports ranges itself.
  if (!assets) return Response.redirect(source.toString(), 302);

  const file = await assets.fetch(new Request(source));
  if (!file.ok || !file.body) return file;

  const headers = new Headers({
    "content-type": "video/mp4",
    "accept-ranges": "bytes",
    "cache-control": "public, max-age=86400",
  });
  const etag = file.headers.get("etag");
  if (etag) headers.set("etag", etag);

  const range = parseRange(request.headers.get("range"), size);
  if (range === "invalid") {
    await file.body.cancel();
    return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
  }
  const { start, end } = range ?? { start: 0, end: size - 1 };
  headers.set("content-length", String(end - start + 1));
  if (range) headers.set("content-range", `bytes ${start}-${end}/${size}`);
  const status = range ? 206 : 200;
  if (request.method === "HEAD") {
    await file.body.cancel();
    return new Response(null, { status, headers });
  }
  let body: ReadableStream = range ? slice(file.body, start, end) : file.body;
  // Cloudflare drops content-length on plain streams; a fixed-length one keeps it for Safari.
  const Fixed = (globalThis as { FixedLengthStream?: new (n: number) => TransformStream })
    .FixedLengthStream;
  if (Fixed) body = body.pipeThrough(new Fixed(end - start + 1));
  return new Response(body, { status, headers });
}
