export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function encodeForm(data: Record<string, string>): string {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

/**
 * Submits via Netlify's built-in form handling — no external service or API
 * key needed. Netlify intercepts this POST at the edge because of the
 * static mirror form in index.html (see the comment there), stores the
 * submission, and emails it per the site's Forms notification settings in
 * the Netlify dashboard.
 */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const res = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: encodeForm({ "form-name": "booking", "bot-field": "", ...payload }),
  });

  if (!res.ok) {
    throw new Error(
      "Envoi indisponible pour le moment — écris plutôt sur Instagram ou Genius en attendant.",
    );
  }
}
