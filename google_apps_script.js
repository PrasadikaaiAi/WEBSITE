/* ═══════════════════════════════════════════════════════════════
   PRASADIKA AI — Website Form Handler (Google Apps Script)
   
   SETUP:
   1. Paste your Google Sheet ID below
   2. Deploy as Web App (Execute as: Me, Access: Anyone)
   3. Copy the entire doPost, doGet, and variable declarations
      into your Apps Script editor (Code.gs)
   ═══════════════════════════════════════════════════════════════ */

/* ─── Paste your Sheet ID here ─── */
var SHEET_ID  = '10RCbn-FVdYlAdO2og5YPDE09WXlwxzoN-4c4rwnI4F0';
var SHEET_TAB = 'Sheet1';  // change if your sheet tab has a different name

/* ─── POST handler — receives contact and career form submissions ─── */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('Missing request body');
    }

    var data = JSON.parse(e.postData.contents);
    var submissionType = data.type || data.formType || 'career';

    if (submissionType === 'contact') {
      return handleContactSubmission(data);
    }

    return handleCareerSubmission(data);

  } catch (err) {
    Logger.log('ERROR: ' + err.toString());
    Logger.log('Post Data: ' + (e && e.postData ? e.postData.contents : 'no postData'));

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function handleContactSubmission(data) {
  var name    = data.name    || '';
  var email   = data.email   || '';
  var company = data.company || '';
  var message = data.message || '';

  if (!name || !email || !message) {
    throw new Error('Missing required contact fields');
  }

  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_TAB);
  sheet.appendRow([
    new Date(), // A - Timestamp
    'Contact',  // B - Submission Type
    '',         // C - Role / Service
    name,       // D - Name
    company,    // E - Company / Organization
    email,      // F - Email Address
    message     // G - Message / Resume Link
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', type: 'contact' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function handleCareerSubmission(data) {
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
      new Date(), // A - Timestamp
      'Career',   // B - Submission Type
      role,       // C - Role / Service
      name,       // D - Name
      college,    // E - Company / Organization
      email,      // F - Email Address
      resumeUrl   // G - Message / Resume Link
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', type: 'career', resumeUrl: resumeUrl }))
      .setMimeType(ContentService.MimeType.JSON);
}

/* ─── GET handler — health check ─── */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Prasadika AI website form endpoint is live.' }))
    .setMimeType(ContentService.MimeType.JSON);
}
