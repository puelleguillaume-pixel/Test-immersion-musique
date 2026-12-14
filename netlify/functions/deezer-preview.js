// Netlify Function — fetches a Deezer track's 30s preview link just-in-time.
//
// Why this exists: Deezer's public search/track API doesn't send
// Access-Control-Allow-Origin, so a browser can't call it directly from the
// site (blocked by CORS even though the request itself would succeed). And
// the preview URL it returns is a signed link that expires in ~15 minutes,
// so it can't be looked up once and stored in src/data/collabs.ts either.
//
// This function runs server-side (no CORS to worry about there) and is
// served from the same origin as the site once deployed, so the browser can
// call it with a plain fetch. It's called on click, not ahead of time, so
// the preview link is always fresh for however long playback needs it.
//
// Note: this only works once the site is deployed to Netlify with this
// function picked up (a connected-repo build, or `netlify dev` locally) —
// not from a plain `npm run dev` or a static drag-and-drop deploy. The
// client falls back to opening the track on Deezer directly when this
// endpoint isn't reachable (see WaveformPlayer.tsx).
export const handler = async (event) => {
  const id = event.queryStringParameters?.id;
  if (!id || !/^\d+$/.test(id)) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "missing or invalid track id" }),
    };
  }

  try {
    const res = await fetch(`https://api.deezer.com/track/${id}`);
    if (!res.ok) {
      return { statusCode: 502, body: JSON.stringify({ error: "deezer lookup failed" }) };
    }
    const data = await res.json();
    if (!data.preview) {
      return { statusCode: 404, body: JSON.stringify({ error: "no preview available" }) };
    }
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ previewUrl: data.preview, link: data.link }),
    };
  } catch {
    return { statusCode: 500, body: JSON.stringify({ error: "unexpected error" }) };
  }
};
