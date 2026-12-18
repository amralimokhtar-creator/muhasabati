/**
 * Google Apps Script — خادم التذاكر والردود الرسمي لتطبيق وموقع «مُحَاسَبَتِي»
 * مجاني 100% ويعمل على Google Sheets دون كشف بريد المطوّر للمستخدمين.
 */

const SHEET_NAME = 'Muhasabati_Support';
const HEADERS = [
  'ticket_id',
  'created_at',
  'source',
  'name',
  'category',
  'app_version',
  'device_info',
  'message',
  'status',
  'admin_reply',
  'replied_at',
  'contact_email',
  'contact_phone'
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  } else if (sheet.getLastColumn() < HEADERS.length) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function generateTicketId_() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return 'MH-' + suffix;
}

function getAdminSecret_() {
  return String(PropertiesService.getScriptProperties().getProperty('ADMIN_SECRET') || '').trim();
}

function rowToTicket_(row, includePrivate) {
  const base = {
    ticket_id: String(row[0] || ''),
    created_at: String(row[1] || ''),
    source: String(row[2] || 'website'),
    name: String(row[3] || ''),
    category: String(row[4] || ''),
    app_version: String(row[5] || ''),
    message: String(row[7] || ''),
    status: String(row[8] || 'open'),
    admin_reply: String(row[9] || ''),
    replied_at: String(row[10] || '')
  };
  if (includePrivate) {
    base.device_info = String(row[6] || '');
    base.contact_email = String(row[11] || '');
    base.contact_phone = String(row[12] || '');
  }
  return base;
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = String(params.action || 'ping').trim();
    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();

    if (action === 'check') {
      const rawIds = String(params.ids || '').trim();
      if (!rawIds || lastRow <= 1) {
        return jsonOut_({ ok: true, tickets: [] });
      }
      const wanted = {};
      rawIds.split(',').forEach(function (id) {
        const clean = String(id || '').trim().toUpperCase();
        if (clean) wanted[clean] = true;
      });
      const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
      const matched = [];
      for (let i = rows.length - 1; i >= 0; i--) {
        const tid = String(rows[i][0] || '').trim().toUpperCase();
        if (wanted[tid]) {
          matched.push(rowToTicket_(rows[i], false));
        }
      }
      return jsonOut_({ ok: true, tickets: matched });
    }

    if (action === 'admin_list') {
      const configured = getAdminSecret_();
      const provided = String(params.secret || '').trim();
      if (!configured || provided !== configured) {
        return jsonOut_({ ok: false, error: 'Unauthorized' });
      }
      if (lastRow <= 1) {
        return jsonOut_({ ok: true, tickets: [] });
      }
      const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
      const tickets = [];
      for (let i = rows.length - 1; i >= 0; i--) {
        if (String(rows[i][0] || '').trim()) {
          tickets.push(rowToTicket_(rows[i], true));
        }
      }
      return jsonOut_({ ok: true, tickets: tickets });
    }

    return jsonOut_({ ok: true, service: 'Muhasabati Support API' });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  try {
    const rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);
    const action = String(data.action || 'submit').trim();
    const sheet = getOrCreateSheet_();

    if (action === 'submit') {
      const name = String(data.name || '').trim().slice(0, 80);
      const category = String(data.category || 'استفسار عام').trim().slice(0, 60);
      const message = String(data.message || '').trim().slice(0, 3000);
      const source = String(data.source || 'website').trim().slice(0, 30);
      const appVersion = String(data.app_version || '').trim().slice(0, 40);
      const deviceInfo = String(data.device_info || '').trim().slice(0, 200);
      const contactEmail = String(data.contact_email || '').trim().slice(0, 120);
      const contactPhone = String(data.contact_phone || '').trim().slice(0, 40);

      if (!name || !message) {
        return jsonOut_({ ok: false, error: 'Name and message are required' });
      }
      if (source === 'website' && !contactEmail && !contactPhone) {
        return jsonOut_({ ok: false, error: 'Email or phone is required for website submissions' });
      }

      const ticketId = generateTicketId_();
      const createdAt = new Date().toISOString();

      sheet.appendRow([
        ticketId,
        createdAt,
        source,
        name,
        category,
        appVersion,
        deviceInfo,
        message,
        'open',
        '',
        '',
        contactEmail,
        contactPhone
      ]);

      // إشعار داخلي للمطوّر على حسابه المالك للسكربت دون كشف بريده في أي مكان عام
      try {
        const ownerEmail = Session.getEffectiveUser().getEmail();
        if (ownerEmail) {
          MailApp.sendEmail({
            to: ownerEmail,
            subject: '[محاسبتي] تذكرة جديدة ' + ticketId + ' (' + category + ')',
            body:
              'رقم التذكرة: ' + ticketId + '\n' +
              'المصدر: ' + source + '\n' +
              'الاسم: ' + name + '\n' +
              'التصنيف: ' + category + '\n' +
              'الإصدار: ' + (appVersion || '-') + '\n' +
              'البريد الإلكتروني للزائر: ' + (contactEmail || '-') + '\n' +
              'رقم الهاتف للزائر: ' + (contactPhone || '-') + '\n' +
              'معلومات الجهاز: ' + (deviceInfo || '-') + '\n\n' +
              'الرسالة:\n' + message + '\n\n' +
              'للرد: افتح لوحة المطوّر أو جدول Google Sheets.'
          });
        }
      } catch (_) {}

      return jsonOut_({
        ok: true,
        ticket_id: ticketId,
        status: 'open',
        created_at: createdAt
      });
    }

    if (action === 'admin_reply') {
      const configured = getAdminSecret_();
      const provided = String(data.secret || '').trim();
      if (!configured || provided !== configured) {
        return jsonOut_({ ok: false, error: 'Unauthorized' });
      }

      const targetId = String(data.ticket_id || '').trim().toUpperCase();
      const replyText = String(data.reply || '').trim().slice(0, 3000);
      if (!targetId || !replyText) {
        return jsonOut_({ ok: false, error: 'ticket_id and reply are required' });
      }

      const lastRow = sheet.getLastRow();
      if (lastRow <= 1) {
        return jsonOut_({ ok: false, error: 'Ticket not found' });
      }

      const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
      const repliedAt = new Date().toISOString();
      for (let i = 0; i < rows.length; i++) {
        if (String(rows[i][0] || '').trim().toUpperCase() === targetId) {
          const rowIndex = i + 2;
          sheet.getRange(rowIndex, 9).setValue('replied');
          sheet.getRange(rowIndex, 10).setValue(replyText);
          sheet.getRange(rowIndex, 11).setValue(repliedAt);
          return jsonOut_({
            ok: true,
            ticket_id: targetId,
            status: 'replied',
            replied_at: repliedAt
          });
        }
      }
      return jsonOut_({ ok: false, error: 'Ticket not found' });
    }

    if (action === 'admin_archive') {
      const configured = getAdminSecret_();
      const provided = String(data.secret || '').trim();
      if (!configured || provided !== configured) {
        return jsonOut_({ ok: false, error: 'Unauthorized' });
      }

      const targetId = String(data.ticket_id || '').trim().toUpperCase();
      const shouldArchive = Boolean(data.archived);
      if (!targetId) {
        return jsonOut_({ ok: false, error: 'ticket_id is required' });
      }

      const lastRow = sheet.getLastRow();
      if (lastRow <= 1) {
        return jsonOut_({ ok: false, error: 'Ticket not found' });
      }

      const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
      for (let i = 0; i < rows.length; i++) {
        if (String(rows[i][0] || '').trim().toUpperCase() === targetId) {
          const rowIndex = i + 2;
          const hasReply = String(rows[i][9] || '').trim().length > 0;
          const nextStatus = shouldArchive ? 'archived' : (hasReply ? 'replied' : 'open');
          sheet.getRange(rowIndex, 9).setValue(nextStatus);
          return jsonOut_({
            ok: true,
            ticket_id: targetId,
            status: nextStatus
          });
        }
      }
      return jsonOut_({ ok: false, error: 'Ticket not found' });
    }

    if (action === 'admin_delete') {
      const configured = getAdminSecret_();
      const provided = String(data.secret || '').trim();
      if (!configured || provided !== configured) {
        return jsonOut_({ ok: false, error: 'Unauthorized' });
      }

      const targetId = String(data.ticket_id || '').trim().toUpperCase();
      if (!targetId) {
        return jsonOut_({ ok: false, error: 'ticket_id is required' });
      }

      const lastRow = sheet.getLastRow();
      if (lastRow <= 1) {
        return jsonOut_({ ok: false, error: 'Ticket not found' });
      }

      const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
      for (let i = 0; i < rows.length; i++) {
        if (String(rows[i][0] || '').trim().toUpperCase() === targetId) {
          const rowIndex = i + 2;
          sheet.deleteRow(rowIndex);
          return jsonOut_({
            ok: true,
            ticket_id: targetId,
            deleted: true
          });
        }
      }
      return jsonOut_({ ok: false, error: 'Ticket not found' });
    }

    return jsonOut_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
