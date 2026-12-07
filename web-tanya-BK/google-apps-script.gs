/**
 * Google Apps Script — Backend Formulir "Tanya BK" (Ruang BK)
 * ============================================================
 * Cara pasang (1x saja):
 * 1. Buat Google Sheet baru di Google Drive (misal: "Data Tanya BK").
 * 2. Klik menu: Extensions -> Apps Script.
 * 3. Hapus kode bawaan di Code.gs, lalu tempel (paste) seluruh isi file ini dan Simpan (Ctrl+S).
 * 4. Klik tombol: Deploy -> New deployment -> pilih jenis "Web app":
 *    - Description   : Tanya BK v1
 *    - Execute as    : Me (akun Google Anda)
 *    - Who has access: Anyone
 * 5. Klik "Deploy", izinkan akses (Authorize access) jika diminta.
 * 6. Salin "Web app URL" (berakhiran /exec), lalu tempelkan ke variabel
 *    APPS_SCRIPT_URL di file web-tanya-BK/tanya-BK.html.
 */

const SHEET_NAME = 'Tanya BK';
const HEADERS = [
  'Waktu Masuk',
  'Kode Tiket',
  'Mode',
  'Nama',
  'Kelas / Status',
  'Bidang',
  'Tindak Lanjut',
  'Kontak Balasan',
  'Isi Pertanyaan',
  'Status'
];

/**
 * Mencegah Formula Injection di Google Sheets (=, +, -, @ di awal sel).
 */
function sanitizeCell(value, maxLen) {
  let str = String(value == null ? '' : value).trim();
  if (maxLen && str.length > maxLen) {
    str = str.slice(0, maxLen);
  }
  if (/^[=+\-@\t\r]/.test(str)) {
    str = "'" + str;
  }
  return str;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Endpoint GET untuk cek cepat apakah Web App sudah aktif di browser.
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: 'Ruang BK - Tanya BK',
    message: 'Endpoint Google Sheets aktif.'
  });
}

/**
 * Endpoint POST penerima data dari formulir web-tanya-BK/tanya-BK.html.
 */
function doPost(e) {
  try {
    let data = (e && e.parameter) ? e.parameter : {};
    if ((!data || Object.keys(data).length === 0) && e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    // Proteksi honeypot anti-bot (jika terisi, abaikan tanpa menyimpan)
    if (data.website && String(data.website).trim() !== '') {
      return jsonResponse({ ok: true, ignored: true });
    }

    const bidang = sanitizeCell(data.bidang, 40);
    const pesan = sanitizeCell(data.pesan, 2000);

    if (!bidang) {
      return jsonResponse({ ok: false, error: 'Bidang topik wajib dipilih.' });
    }
    if (pesan.length < 10) {
      return jsonResponse({ ok: false, error: 'Pesan minimal 10 karakter.' });
    }

    const isAnon = String(data.anonim || '').toLowerCase() === 'ya' || data.anonim === 'true';
    const mode = isAnon ? 'Anonim' : 'Dengan Identitas';
    const nama = isAnon ? 'Anonim' : (sanitizeCell(data.nama, 80) || '-');
    const kelas = isAnon ? '-' : (sanitizeCell(data.kelas, 40) || '-');
    const respon = sanitizeCell(data.respon, 80) || '-';
    const kontak = respon === 'Cukup Bercerita (Tanpa Balasan)'
      ? '-'
      : (sanitizeCell(data.kontak, 100) || '-');
    const ticket = /^BK-\d{4}-\d{3}$/.test(String(data.ticket || ''))
      ? String(data.ticket)
      : 'BK-' + new Date().getFullYear() + '-' + Math.floor(100 + Math.random() * 900);

    const waktu = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || 'Asia/Jakarta',
      'dd/MM/yyyy HH:mm:ss'
    );

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sheet = ss.getSheetByName(SHEET_NAME);
      if (!sheet) {
        sheet = ss.getActiveSheet();
        if (sheet.getLastRow() === 0) {
          sheet.setName(SHEET_NAME);
        } else {
          sheet = ss.insertSheet(SHEET_NAME);
        }
      }

      if (sheet.getLastRow() === 0) {
        sheet.appendRow(HEADERS);
        sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
        sheet.setFrozenRows(1);
      }

      sheet.appendRow([
        waktu,
        ticket,
        mode,
        nama,
        kelas,
        bidang,
        respon,
        kontak,
        pesan,
        'Belum Ditinjau'
      ]);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ ok: true, ticket: ticket });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: 'Terjadi kesalahan pada server Google Sheets.'
    });
  }
}
