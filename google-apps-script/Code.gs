const SPREADSHEET_ID = '1yVpSA6FhQW2gAnUDNaPFSeUAOpRlCbpjp8vVZtjfDY0';
const TAB_NAME = 'Alertes de lancement';

function doPost(event) {
    const email = String(event?.parameter?.email || '').trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
        return resultPage('Adresse invalide', 'Reviens au formulaire et vérifie ton adresse e-mail.');
    }

    const lock = LockService.getScriptLock();
    let locked = false;

    try {
        lock.waitLock(5000);
        locked = true;
        const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
        const sheet = spreadsheet.getSheetByName(TAB_NAME) || spreadsheet.insertSheet(TAB_NAME);
        if (!sheet.getLastRow()) sheet.appendRow(['Adresse e-mail', 'Date d’inscription']);

        const lastRow = sheet.getLastRow();
        const existingEmail = lastRow > 1 && sheet.getRange(2, 1, lastRow - 1, 1)
            .createTextFinder(email)
            .matchEntireCell(true)
            .matchCase(false)
            .findNext();

        // The leading apostrophe stores the address as text even if it starts with "=".
        if (!existingEmail) sheet.appendRow(["'" + email, new Date()]);
        SpreadsheetApp.flush();
        return resultPage('Inscription confirmée', 'Tu recevras un e-mail à la sortie de Musubi.');
    } catch (error) {
        console.error('Échec de l’enregistrement de l’inscription', error.name);
        return resultPage('Inscription indisponible', 'Reviens au formulaire et réessaie dans quelques instants.');
    } finally {
        if (locked) lock.releaseLock();
    }
}

function resultPage(title, message) {
    return HtmlService.createHtmlOutput(`
        <main lang="fr" style="max-width: 32rem; margin: 4rem auto; padding: 1.5rem; font-family: system-ui">
            <h1 style="color: #c51612">${title}</h1>
            <p>${message}</p>
            <p>Utilise le bouton Retour de ton navigateur pour revenir à Musubi.</p>
        </main>
    `).setTitle(title).addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
