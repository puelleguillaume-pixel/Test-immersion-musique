// Déploiement : coller ce fichier dans un nouveau projet sur https://script.google.com,
// puis Déployer → Nouveau déploiement → Type "Application Web" → Exécuter en tant que : Moi,
// Qui a accès : Tout le monde. Copier l'URL obtenue dans VITE_CONTACT_WEBHOOK_URL.
// Reçoit un POST JSON { name, email, subject, message } et envoie un email à RECEIVING_EMAIL.
//
// IMPORTANT : SENDER_EMAIL doit être configuré comme alias "Envoyer en tant que" vérifié
// dans les paramètres Gmail du compte qui exécute ce script (Paramètres → Comptes et
// importation → Envoyer des e-mails en tant que), sinon GmailApp.sendEmail échoue avec
// une erreur "Invalid from address" et le formulaire de contact semblera cassé.
const RECEIVING_EMAIL = "naifos.contact@gmail.com";
const SENDER_EMAIL = "naifos.contact@gmail.com";
const SENDER_NAME = "Naifos";
const SITE_URL = "https://naifos.netlify.app";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const name = (data.name || "").toString().trim();
    const email = (data.email || "").toString().trim();
    const subject = (data.subject || "Nouveau message").toString().trim();
    const message = (data.message || "").toString().trim();

    GmailApp.sendEmail(
      RECEIVING_EMAIL,
      `[Site Naifos] ${subject}`,
      `Nom : ${name}\nEmail : ${email}\nSujet : ${subject}\n\n${message}`,
      {
        from: SENDER_EMAIL,
        name: SENDER_NAME,
        replyTo: email || undefined,
        htmlBody: buildHtmlEmail({ name, email, subject, message }),
      },
    );

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON,
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Email HTML aligné sur la DA du site (noir #0a0e15, rouge cuir #ea2630,
// mono JetBrains Mono pour les labels) — rendu en table pour la compatibilité
// des clients mail, avec un fallback texte brut fourni en parallèle via `body`.
function buildHtmlEmail({ name, email, subject, message }) {
  const row = (label, value) => `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid rgba(244,239,230,0.08);">
        <div style="font-family:'JetBrains Mono',ui-monospace,Consolas,monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#7fa0c4;margin-bottom:6px;">${label}</div>
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#f4efe6;">${value}</div>
      </td>
    </tr>`;

  const safeName = escapeHtml(name) || "—";
  const safeSubject = escapeHtml(subject) || "—";
  const safeEmail = escapeHtml(email);
  const emailValue = safeEmail
    ? `<a href="mailto:${safeEmail}" style="color:#ea2630;text-decoration:none;">${safeEmail}</a>`
    : "—";
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>") || "—";

  return `
<div style="background:#0a0e15;padding:40px 16px;">
  <table role="presentation" width="100%" style="max-width:560px;margin:0 auto;border-collapse:collapse;background:#1a2433;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="height:6px;background:#ea2630;line-height:6px;font-size:0;">&nbsp;</td>
    </tr>
    <tr>
      <td style="padding:32px 32px 8px;">
        <table role="presentation" style="border-collapse:collapse;">
          <tr>
            <td style="padding-right:14px;">
              <img src="${SITE_URL}/apple-touch-icon.png" width="48" height="48" alt="Naifos" style="display:block;border-radius:50%;border:2px solid #ea2630;" />
            </td>
            <td>
              <div style="font-family:'JetBrains Mono',ui-monospace,Consolas,monospace;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#7fa0c4;">Naifos</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:19px;font-weight:bold;color:#f4efe6;margin-top:2px;">Nouveau message</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 32px 0;">
        <table role="presentation" width="100%" style="border-collapse:collapse;">
          ${row("Nom", safeName)}
          ${row("Email", emailValue)}
          ${row("Sujet", safeSubject)}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 32px 32px;">
        <div style="font-family:'JetBrains Mono',ui-monospace,Consolas,monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#7fa0c4;margin-bottom:10px;">Message</div>
        <div style="background:#242f40;border-radius:10px;padding:18px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#f4efe6;white-space:pre-wrap;">${safeMessage}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:0 32px 28px;">
        <a href="${SITE_URL}/contact" style="display:inline-block;background:#ea2630;color:#f4efe6;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;padding:11px 22px;border-radius:8px;">Répondre sur le site</a>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 32px;border-top:1px solid rgba(244,239,230,0.08);">
        <div style="font-family:'JetBrains Mono',ui-monospace,Consolas,monospace;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:#5e7fa3;">
          Formulaire de contact — naifos.netlify.app
        </div>
      </td>
    </tr>
  </table>
</div>`;
}
