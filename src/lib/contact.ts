const CONTACT_WEBHOOK_URL = import.meta.env.VITE_CONTACT_WEBHOOK_URL;

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const UNAVAILABLE_MESSAGE =
  "Envoi indisponible pour le moment — écris plutôt sur Instagram ou Genius en attendant.";

/**
 * Posts to the Google Apps Script webhook behind the booking/contact form.
 * The script (see apps-script/contact-webhook.gs) accepts this JSON body
 * and responds 2xx.
 *
 * Content-Type is text/plain rather than application/json: Apps Script Web
 * Apps don't answer CORS preflight (OPTIONS) requests, so a "non-simple"
 * content-type would make every cross-origin call fail with "Failed to
 * fetch" before it even reaches the script. text/plain keeps this a simple
 * request (no preflight) while the body is still JSON, which doPost parses.
 */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  if (!CONTACT_WEBHOOK_URL) throw new Error(UNAVAILABLE_MESSAGE);

  const res = await fetch(CONTACT_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(UNAVAILABLE_MESSAGE);
}
