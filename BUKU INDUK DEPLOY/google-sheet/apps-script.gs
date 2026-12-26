/**
 * ============================================================
 * BUKU INDUK ASET PRASARANA — BALAI TEKNIK PERKERETAAPIAN
 * Ditjen Perkeretaapian — Kementerian Perhubungan
 * ============================================================
 *
 * CARA PAKAI:
 * 1. Buka Google Spreadsheet baru, beri nama "Buku Induk Aset Prasarana BTP"
 * 2. Menu Ekstensi > Apps Script
 * 3. Hapus isi Code.gs, tempel SELURUH kode di bawah ini, lalu Ctrl+S
 * 4. Deploy > New deployment > ikon gerigi > tipe "Web app"
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    - Deploy > salin URL Web app
 * 5. Tempel URL tersebut di menu "Pengaturan" pada web Buku Induk Aset
 *
 * Kode ini menyediakan 2 fungsi:
 *   doGet  -> membaca seluruh data (dipakai tombol Sinkron)
 *   doPost -> menyimpan data dari web (otomatis setiap kali data diubah)
 *
 * CATATAN URUTAN KOLOM (PENTING):
 *   Baris 1 Spreadsheet adalah acuan dan TIDAK PERNAH diubah urutannya.
 *   Saat web mengirim data, kolom hanya disusun ulang mengikuti judul yang
 *   sudah ada (judul dicocokkan — huruf besar/kecil & tanda baca diabaikan,
 *   nama yang sedikit berbeda tetap dikenali). Judul baru ditambahkan di
 *   belakang, kolom tambahan milik Spreadsheet dipertahankan.
 * ============================================================
 */

var SHEET_NAMES = ['Aset Stasiun', 'Perlintasan', 'Jalur Lintas', 'Bangunan Hikmat', 'Daerah Rawan'];

function getSheet_(nama) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(nama);
  if (!sh) { sh = ss.insertSheet(nama); }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatCell_(v) {
  if (v instanceof Date) { return Utilities.formatDate(v, 'Asia/Jakarta', 'yyyy-MM-dd'); }
  if (v === null || v === undefined) { return ''; }
  return v;
}

/** Normalisasi judul kolom: huruf kecil, tanpa tanda baca, spasi rapat */
function norm_(s) {
  return String(s === null || s === undefined ? '' : s).toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Kemiripan dua judul (koefisien Dice pada bigram) — untuk judul yang diganti nama */
function mirip_(a, b) {
  a = norm_(a); b = norm_(b);
  if (!a || !b) { return 0; }
  if (a === b) { return 1; }
  var ga = [], gb = [], i;
  for (i = 0; i < a.length - 1; i++) { ga.push(a.substr(i, 2)); }
  for (i = 0; i < b.length - 1; i++) { gb.push(b.substr(i, 2)); }
  if (!ga.length || !gb.length) { return 0; }
  var sisa = {}, sama = 0;
  ga.forEach(function (g) { sisa[g] = (sisa[g] || 0) + 1; });
  gb.forEach(function (g) { if (sisa[g] > 0) { sisa[g]--; sama++; } });
  return (2 * sama) / (ga.length + gb.length);
}

/** Membaca seluruh data dari Spreadsheet */
function doGet() {
  var out = {
    ok: true,
    sheets: {},
    updated: PropertiesService.getScriptProperties().getProperty('updated') || ''
  };
  SHEET_NAMES.forEach(function (nama) {
    var sh = getSheet_(nama);
    var values = sh.getDataRange().getValues();
    if (values.length === 0) {
      out.sheets[nama] = { headers: [], rows: [] };
      return;
    }
    var headers = values[0].map(function (h) { return String(h).trim(); });
    var rows = [];
    for (var i = 1; i < values.length; i++) {
      var r = values[i];
      var kosong = r.every(function (c) { return String(c).trim() === ''; });
      if (kosong) { continue; }
      rows.push(r.map(formatCell_));
    }
    out.sheets[nama] = { headers: headers, rows: rows };
  });
  return json_(out);
}

/**
 * Susun data dari web mengikuti urutan judul yang SUDAH ada di Spreadsheet.
 *   headers/rows -> kiriman web (urutan menurut web)
 *   kepalaLama   -> baris 1 Spreadsheet sekarang
 *   barisLama    -> isi Spreadsheet sekarang (tanpa baris judul)
 * Mengembalikan matriks siap tulis (baris pertama = judul) atau null.
 */
function susunKolom_(headers, rows, kepalaLama, barisLama) {
  var baruAsli = (headers || []).map(function (h) {
    return String(h === null || h === undefined ? '' : h).trim();
  });
  var baru = baruAsli.map(norm_);
  var isi = rows || [];
  var lama = barisLama || [];
  var lamaJudul = kepalaLama || [];
  var dipakai = {};          /* indeks kolom web yang sudah dipakai */
  var pasangan = [];         /* pasangan per baris judul lama: {h, p} / {h, l} */
  var cocok = 0, isiJudul = 0, i, k;

  lamaJudul.forEach(function (h, i) { if (h) { isiJudul++; } });
  var judulRapat = isiJudul >= 2 && isiJudul >= Math.ceil(lamaJudul.length / 2);
  var jumlahSama = isi.length === lama.length;

  if (!judulRapat || !isiJudul) { return null; }   /* baris 1 bukan judul kolom */

  /* 1) judul persis (huruf besar/kecil & tanda baca diabaikan) */
  lamaJudul.forEach(function (h, idx) {
    if (!h) { return; }
    var n = norm_(h);
    for (k = 0; k < baru.length; k++) {
      if (!dipakai[k] && baru[k] === n) {
        dipakai[k] = true; cocok++; pasangan[idx] = { h: h, p: k }; return;
      }
    }
  });

  /* 2) judul yang sedikit berbeda namanya (mis. "KM (M)" vs "KM/M") */
  lamaJudul.forEach(function (h, idx) {
    if (!h || pasangan[idx]) { return; }
    var best = -1, skor = 0;
    for (k = 0; k < baru.length; k++) {
      if (dipakai[k]) { continue; }
      var s = mirip_(h, baru[k]);
      if (s > skor) { skor = s; best = k; }
    }
    if (best >= 0 && skor >= 0.6) {
      dipakai[best] = true; cocok++; pasangan[idx] = { h: h, p: best };
    }
  });

  /* Percaya urutan lama bila sebagian besar judul cocok */
  if (cocok < Math.ceil(isiJudul * 0.6)) { return null; }

  var sisaLama = [], sisaBaru = [];
  lamaJudul.forEach(function (h, idx) { if (h && !pasangan[idx]) { sisaLama.push(idx); } });
  baru.forEach(function (h, k) { if (!dipakai[k]) { sisaBaru.push(k); } });

  /* 3) sisa judul tersisa sama banyak -> dipasangkan secara berurutan
        (mencakup judul yang diganti nama maupun kolom baru di tengah) */
  if (jumlahSama && sisaLama.length === sisaBaru.length) {
    sisaLama.forEach(function (idx, n) {
      pasangan[idx] = { h: lamaJudul[idx], p: sisaBaru[n] };
      dipakai[sisaBaru[n]] = true;
    });
    sisaLama = []; sisaBaru = [];
  }

  /* 4) kolom tambahan milik Spreadsheet (tidak dikirim web) -> dipertahankan */
  if (jumlahSama) {
    sisaLama.forEach(function (idx) { pasangan[idx] = { h: lamaJudul[idx], l: idx }; });
    sisaLama = [];
  }

  /* Susun judul: urutan baris 1 lama dipertahankan apa adanya (termasuk kolom
     yang TIDAK dikirim web — mis. "Kesesuaian Berkala" yang dihitung aplikasi),
     lalu judul baru dari web menyusul di belakang.
     Kolom lama tanpa pasangan hanya dipertahankan bila jumlah baris sama banyak
     supaya baris yang dihapus di web tidak "bangkit kembali". */
  var urut = [];
  lamaJudul.forEach(function (h, idx) {
    if (pasangan[idx]) { urut.push(pasangan[idx]); }
    else if (h && jumlahSama) { urut.push({ h: h, l: idx }); }
  });
  baru.forEach(function (h, k) { if (!dipakai[k]) { urut.push({ h: baruAsli[k], p: k }); } });
  if (!urut.length) { return null; }

  var pakaiLama = urut.some(function (c) { return c.l !== undefined; });
  var nBaris = Math.max(isi.length, pakaiLama ? lama.length : 0);
  var out = [urut.map(function (c) { return c.h; })];
  for (i = 0; i < nBaris; i++) {
    out.push(urut.map(function (c) {
      var v = (c.p !== undefined) ? (isi[i] ? isi[i][c.p] : '') : (lama[i] ? lama[i][c.l] : '');
      return v === null || v === undefined ? '' : v;
    }));
  }
  return out;
}

/** Menyimpan data dari web ke Spreadsheet — urutan baris 1 TIDAK diubah */
function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var sheets = body.sheets || {};
    var saved = [];
    Object.keys(sheets).forEach(function (nama) {
      var data = sheets[nama];
      if (!data || !data.headers || !data.headers.length) { return; }
      var sh = getSheet_(nama);
      var lama = sh.getDataRange().getValues();
      var kepalaLama = lama.length ? lama[0].map(function (h) {
        return String(h === null || h === undefined ? '' : h).trim();
      }) : [];
      var barisLama = lama.length > 1 ? lama.slice(1) : [];

      var hasil = susunKolom_(data.headers, data.rows || [], kepalaLama, barisLama);
      if (!hasil) { hasil = [data.headers].concat(data.rows || []); }

      sh.clearContents();
      sh.getRange(1, 1, hasil.length, hasil[0].length).setValues(hasil);
      sh.getRange(1, 1, 1, hasil[0].length)
        .setFontWeight('bold')
        .setBackground('#12455a')
        .setFontColor('#ffffff');
      sh.setFrozenRows(1);
      saved.push(nama);
    });
    PropertiesService.getScriptProperties().setProperty('updated', new Date().toISOString());
    return json_({ ok: true, saved: saved });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}
