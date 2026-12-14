/**
 * TechArima leads -> Google Sheet (opens in Excel too: File > Download > .xlsx).
 *
 * Receives the JSON that the website (/api/chat, lib/leads.ts) and the ArimaAI LiveKit agent
 * (request_callback in agent/agent.py) POST to their webhook, and appends one row per lead.
 *
 * Setup (once):
 *  1. Create a Google Sheet, then Extensions > Apps Script. Replace the code with this file. Save.
 *  2. Project Settings (gear) > Script properties > Add: LEADS_KEY = a long random string.
 *  3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Deploy, authorise.
 *  4. Your webhook URL is the Web app URL + "?key=" + LEADS_KEY.
 *     Treat that URL like a password: anyone who has it can add rows.
 *  5. Test: run `testRow` from the editor once. A row with source "test" should appear.
 */

const SHEET_NAME = 'Leads';
const HEADERS = ['Received at', 'Source', 'Name', 'Email', 'Phone', 'Topic / message', 'Status', 'Notes'];

function doPost(e) {
  const key = PropertiesService.getScriptProperties().getProperty('LEADS_KEY');
  if (!key || !e || !e.parameter || e.parameter.key !== key) {
    return json_({ ok: false, error: 'unauthorised' });
  }
  let data;
  try {
    data = JSON.parse(e.postData && e.postData.contents ? e.postData.contents : '{}');
  } catch (err) {
    return json_({ ok: false, error: 'bad json' });
  }
  appendLead_(data);
  return json_({ ok: true });
}

/** Maps both payload shapes (website lead and agent callback) onto the same columns. */
function appendLead_(d) {
  // The agent sends one "contact" field: put it under Email if it looks like an email, else Phone.
  const contact = clean_(d.contact);
  const email = clean_(d.email) || (contact.indexOf('@') > 0 ? contact : '');
  const phone = clean_(d.phone) || (email === contact ? '' : contact);
  const row = [
    d.receivedAt ? new Date(d.receivedAt) : new Date(),
    clean_(d.source),
    clean_(d.name),
    email,
    phone,
    clean_(d.message || d.topic),
    'New',
    '',
  ];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow(row);
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Plain text only, max 1000 chars; a leading = + - @ is escaped so a lead can never run as a formula. */
function clean_(v) {
  let s = v === undefined || v === null ? '' : String(v).trim().slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function testRow() {
  appendLead_({ name: 'Test lead', contact: 'test@example.com', topic: 'Setup check', source: 'test' });
}
