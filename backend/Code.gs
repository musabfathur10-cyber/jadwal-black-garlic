/**
 * Backend checklist Jadwal Konten Balaasyiq.
 * Isi SS_ID dengan ID Google Sheet (bagian URL di antara /d/ dan /edit), lalu Deploy sebagai Web App
 * (Jalankan sebagai: Saya, Yang memiliki akses: Siapa saja).
 */
const SS_ID = '1i6HgrRhuXU-5XhoPWnz1ipae6QNVUkNAzfQTDJXiKmU';
const SHEET = 'Status';
const HEAD = ['ID', 'Tanggal', 'Jam', 'Kreator', 'Produk', 'Sudah Posting', 'Link Video', 'Diperbarui'];

function sheet_() {
  const ss = SpreadsheetApp.openById(SS_ID);
  let s = ss.getSheetByName(SHEET);
  if (!s) {
    s = ss.insertSheet(SHEET);
    s.getRange('A:H').setNumberFormat('@');
    s.appendRow(HEAD);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
  }
  return s;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Teks biasa saja, jangan sampai dibaca sebagai rumus
function clean_(v, max) {
  let s = String(v == null ? '' : v).slice(0, max || 120);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doGet() {
  const v = sheet_().getDataRange().getDisplayValues();
  v.shift();
  return out_({
    ok: true,
    rows: v.filter(r => r[0]).map(r => ({ id: r[0], done: r[5] === 'Ya', link: r[6] || '', at: r[7] || '' }))
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents);
    const id = clean_(b.id, 100);
    if (!id || id.split('|').length !== 3) return out_({ ok: false, error: 'id' });
    let link = String(b.link || '').trim().slice(0, 500);
    if (link && !/^https:\/\//.test(link)) return out_({ ok: false, error: 'link' });
    const [tgl, jam, kreator] = id.split('|');
    const at = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm');
    const row = [id, tgl, jam, kreator, clean_(b.produk), b.done ? 'Ya' : 'Belum', link, at];
    const s = sheet_();
    const hit = s.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext();
    if (hit) s.getRange(hit.getRow(), 1, 1, row.length).setValues([row]);
    else s.appendRow(row);
    return out_({ ok: true, at: at });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
