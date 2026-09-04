export function proxy() {
  const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Content retired | Hotel The Suncity</title></head><body style="margin:0;background:#f4efe6;color:#241812;font-family:system-ui,sans-serif;display:grid;min-height:100vh;place-items:center"><main style="max-width:42rem;padding:3rem"><p style="color:#9c6b31;text-transform:uppercase;letter-spacing:.16em;font-size:.75rem">Hotel The Suncity</p><h1 style="font-family:Georgia,serif;font-weight:400;font-size:clamp(2.5rem,8vw,5rem);line-height:.95">This old demo page has been retired.</h1><p style="line-height:1.7;color:#665b54">It was unrelated template content from the former website and is no longer part of the hotel’s official information.</p><a href="/" style="display:inline-block;margin-top:1rem;color:#7a211c">Visit the current hotel website →</a></main></body></html>`;
  return new Response(body, { status: 410, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, follow", "cache-control": "public, max-age=3600" } });
}

export const config = {
  matcher: ["/case/:path*", "/gva_template/:path*", "/event/:path*", "/category-portfolio/:path*"],
};
