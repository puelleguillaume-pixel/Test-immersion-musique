const CONTACT_WEBHOOK_URL = import.meta.env.VITE_CONTACT_WEBHOOK_URL;

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Posts to the Google Apps Script webhook behind the booking/contact form.
 * The script is expected to accept this JSON body and respond 2xx.
 */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  if (!CONTACT_WEBHOOK_URL) {
    throw new Error(
      "Envoi indisponible pour le moment — écris plutôt sur Instagram ou Genius en attendant.",
    );
  }

  const res = await fetch(CONTACT_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Envoi impossible pour le moment.");
  }
}
