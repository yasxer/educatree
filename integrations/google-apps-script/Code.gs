/**
 * Reçoit les demandes du formulaire du site, les ajoute à cette feuille
 * Google Sheets et les envoie par e-mail.
 *
 * Installation : Google Sheets > Extensions > Apps Script, coller ce fichier,
 * puis Déployer > Nouveau déploiement > Application Web
 * (exécuter en tant que : moi ; accès : tout le monde).
 * L'URL obtenue (…/exec) va dans CONTACT_WEBHOOK_URL.
 *
 * @OnlyCurrentDoc
 */

// Adresse qui reçoit les demandes. Après un changement :
// Déployer > Gérer les déploiements > Modifier > Nouvelle version (l'URL reste la même).
const TO = 'educa.tree@gmail.com';

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(8000);
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Reçu le'].concat(data.rows.map((r) => r[0]), 'E-mail envoyé'));
      sheet.setFrozenRows(1);
    }
    // l'apostrophe force le texte : garde le 0 des téléphones et bloque les formules
    sheet.appendRow([new Date()].concat(data.rows.map((r) => (r[1] ? "'" + r[1] : ''))));
    const row = sheet.getLastRow();

    let sent = 'oui';
    try {
      const mail = { to: TO, subject: data.subject, body: data.text, name: 'Site EducaTree' };
      if (data.email) mail.replyTo = data.email;
      MailApp.sendEmail(mail);
    } catch (err) {
      console.error(err); // quota atteint, par exemple : la demande reste dans la feuille
      sent = 'NON';
    }
    sheet.getRange(row, data.rows.length + 2).setValue(sent);
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
