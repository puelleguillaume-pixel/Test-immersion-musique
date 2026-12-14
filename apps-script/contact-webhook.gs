// Google Apps Script — webhook derrière le formulaire de contact/booking.
//
// Déploiement :
//   1. script.google.com → Nouveau projet → coller ce fichier dans Code.gs
//   2. Déployer → Nouveau déploiement → type "Application Web"
//      - Exécuter en tant que : Moi
//      - Qui a accès : Tout le monde
//   3. Copier l'URL du déploiement dans VITE_CONTACT_WEBHOOK_URL (.env / Netlify)
//
// Contrat attendu côté site (src/lib/contact.ts) : POST JSON
// { name, email, subject, message } → répond 200 avec un corps quelconque.

const RECEIVING_EMAIL = "naifos.contact@gmail.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const name = (data.name || "").toString().trim();
    const email = (data.email || "").toString().trim();
    const subject = (data.subject || "Nouveau message").toString().trim();
    const message = (data.message || "").toString().trim();

    MailApp.sendEmail({
      to: RECEIVING_EMAIL,
      replyTo: email || undefined,
      subject: `[Site Naifos] ${subject}`,
      body: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON,
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
