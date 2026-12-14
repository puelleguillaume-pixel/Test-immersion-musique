import { supabase } from "@/lib/supabase";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const UNAVAILABLE_MESSAGE =
  "Envoi indisponible pour le moment — écris plutôt sur Instagram ou Genius en attendant.";

/**
 * Inserts straight into the `contact_messages` table (see
 * supabase/migrations/0002_contact_messages.sql). Row-level security lets
 * the anon key insert only — never read, update or delete — so a visitor
 * can submit a message but never see anyone else's.
 */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  if (!supabase) throw new Error(UNAVAILABLE_MESSAGE);

  const { error } = await supabase.from("contact_messages").insert(payload);
  if (error) throw new Error(UNAVAILABLE_MESSAGE);
}
