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
 */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  if (!CONTACT_WEBHOOK_URL) throw new Error(UNAVAILABLE_MESSAGE);

  const res = await fetch(CONTACT_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(UNAVAILABLE_MESSAGE);
}
