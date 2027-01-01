// GamesHTML.it — Mailing List Script v2 (con CORS fix)

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Leggi i dati
    var email = '';
    var source = 'gameshtml.it';
    
    if (e.postData && e.postData.contents) {
      try {
        var data = JSON.parse(e.postData.contents);
        email = data.email || '';
        source = data.source || 'gameshtml.it';
      } catch(ex) {
        // fallback parametri GET/POST form
        email = e.parameter.email || '';
        source = e.parameter.source || 'gameshtml.it';
      }
    } else {
      email = e.parameter.email || '';
      source = e.parameter.source || 'gameshtml.it';
    }

    // Validazione email
    if (!email || email.indexOf('@') === -1) {
      return buildResponse({ success: false, message: 'Email non valida' });
    }

    // Controlla duplicati
    var lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      var emails = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (var i = 0; i < emails.length; i++) {
        if (emails[i][0].toString().toLowerCase() === email.toLowerCase()) {
          return buildResponse({ success: false, message: 'Email già iscritta!' });
        }
      }
    }

    // Aggiungi intestazione se foglio vuoto
    if (lastRow === 0) {
      sheet.appendRow(['Email', 'Data iscrizione', 'Fonte', 'Stato']);
    }

    // Salva email
    var now = new Date();
    var dateStr = Utilities.formatDate(now, 'Europe/Rome', 'dd/MM/yyyy HH:mm');
    sheet.appendRow([email, dateStr, source, 'Attivo']);

    return buildResponse({ success: true, message: 'Iscritto con successo! 🎉' });

  } catch(err) {
    return buildResponse({ success: false, message: 'Errore: ' + err.toString() });
  }
}

function doGet(e) {
  // Supporta anche iscrizione via GET (per test)
  var email = e.parameter.email || '';
  if (email) {
    return doPost({ 
      postData: { contents: JSON.stringify({ email: email }) },
      parameter: {}
    });
  }
  return buildResponse({ status: 'GamesHTML Mailing List API attiva ✅' });
}

function buildResponse(obj) {
  var output = ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
  return output;
}
