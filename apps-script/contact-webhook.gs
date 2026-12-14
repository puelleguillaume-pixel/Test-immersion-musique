// Déploiement : coller ce fichier dans un nouveau projet sur https://script.google.com,
// puis Déployer → Nouveau déploiement → Type "Application Web" → Exécuter en tant que : Moi,
// Qui a accès : Tout le monde. Copier l'URL obtenue dans VITE_CONTACT_WEBHOOK_URL.
// Reçoit un POST JSON { name, email, subject, message } et envoie un email à RECEIVING_EMAIL.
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
