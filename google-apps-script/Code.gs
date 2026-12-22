// ================= CONFIG =================
const SHEET_NAME      = 'Leads';
const NOTIFY_EMAIL    = 'sales@yourcompany.com';   // company inbox (comma-separate for several)
const COMPANY_NAME    = 'Your Company';
const SEND_AUTO_REPLY = false;                     // true = also email the customer a "thanks" note
const FIELDS          = ['name', 'email', 'phone', 'company', 'type', 'city', 'area', 'message', 'source']; // must match form input names
const MAX_LEN         = 1000;                      // max characters per field
const TIMEZONE        = 'Asia/Kolkata';
// ==========================================

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json({ ok: false, error: 'Server busy, please try again' });

  try {
    const data = (e && e.parameter) || {};
    if (data.website) return json({ ok: true }); // honeypot

    const lead = {};
    FIELDS.forEach((f) => (lead[f] = String(data[f] || '').trim().slice(0, MAX_LEN)));

    if (!lead.name) return json({ ok: false, error: 'Name is required' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
      return json({ ok: false, error: 'A valid email is required' });
    }

    getSheet().appendRow([new Date(), ...FIELDS.map((f) => sheetSafe(lead[f]))]);

    const time = Utilities.formatDate(new Date(), TIMEZONE, 'dd-MM-yyyy hh:mm a');
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: lead.email,
      subject: `New website lead: ${lead.name}`,
      body: FIELDS.map((f) => `${label(f)}: ${lead[f] || '-'}`).join('\n') + `\n\nReceived: ${time}`,
    });

    if (SEND_AUTO_REPLY) {
      try {
        MailApp.sendEmail({
          to: lead.email,
          subject: `Thanks for contacting ${COMPANY_NAME}`,
          body: `Hi ${lead.name},\n\nThanks for reaching out! We've received your enquiry and our team will get back to you shortly.\n\nRegards,\n${COMPANY_NAME}`,
        });
      } catch (err) {
        console.warn('Auto-reply failed: ' + err);
      }
    }

    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Something went wrong. Please try again.' });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, message: 'Lead endpoint is running' });
}

function testDoPost() {
  const res = doPost({ parameter: { name: 'Test User', email: 'test@example.com', phone: '9876543210', company: 'Test Co', type: 'Find a warehouse', city: 'Pune', area: '25000', message: 'Test enquiry', source: 'manual-test' } });
  console.log(res.getContent());
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', ...FIELDS.map(label)]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, FIELDS.length + 1).setFontWeight('bold');
  }
  return sheet;
}

function sheetSafe(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }
function label(f) { return f.charAt(0).toUpperCase() + f.slice(1); }
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
