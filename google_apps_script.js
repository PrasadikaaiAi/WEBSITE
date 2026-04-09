/* ═══════════════════════════════════════════════════════════════
   PRASADIKA AI — Job Application Handler (Google Apps Script)
   
   SETUP:
   1. Paste your Google Sheet ID below
   2. Deploy as Web App (Execute as: Me, Access: Anyone)
   3. Copy the entire doPost, doGet, and variable declarations
      into your Apps Script editor (Code.gs)
   ═══════════════════════════════════════════════════════════════ */

/* ─── Paste your Sheet ID here ─── */
var SHEET_ID  = '10RCbn-FVdYlAdO2og5YPDE09WXlwxzoN-4c4rwnI4F0';
var SHEET_TAB = 'Sheet1';  // change if your sheet tab has a different name

/* ─── POST handler — receives form submissions ─── */
function doPost(e) {
  try {
    // Parse JSON body (sent from frontend via fetch with JSON.stringify)
    var data = JSON.parse(e.postData.contents);

    var role       = data.role       || '';
    var name       = data.name       || '';
    var college    = data.college    || '';
    var email      = data.email      || '';
    var resumeB64  = data.resumeBase64 || '';
    var resumeName = data.resumeName || 'resume.pdf';
    var resumeMime = data.resumeMime || 'application/pdf';

    var resumeUrl = '';

    // Save resume to Google Drive root (My Drive) if Base64 data exists
    if (resumeB64 && resumeB64.length > 0) {
      var folder  = DriveApp.getRootFolder();
      var decoded = Utilities.base64Decode(resumeB64);
      var blob    = Utilities.newBlob(decoded, resumeMime, resumeName);
      var file    = folder.createFile(blob);

      // Make viewable by anyone with the link
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      resumeUrl = file.getUrl();
    }

    // Append row to Google Sheet
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_TAB);
    sheet.appendRow([
      new Date(),     // A — Timestamp
      role,           // B — Position (auto-filled)
      name,           // C — Candidate Name
      college,        // D — College / University
      email,          // E — Email Address
      resumeUrl       // F — Resume Link
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', resumeUrl: resumeUrl }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    Logger.log('ERROR: ' + err.toString());
    Logger.log('Post Data: ' + (e && e.postData ? e.postData.contents : 'no postData'));
    
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/* ─── GET handler — health check ─── */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Prasadika AI Careers endpoint is live.' }))
    .setMimeType(ContentService.MimeType.JSON);
}
