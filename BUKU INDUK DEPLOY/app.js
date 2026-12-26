/* ============================================================
   BUKU INDUK ASET PRASARANA — BALAI TEKNIK PERKERETAAPIAN
   Ditjen Perkeretaapian — Kementerian Perhubungan
   Aplikasi web pengelolaan aset prasarana perkeretaapian
   ============================================================ */
'use strict';

/* =========================== KONFIGURASI =========================== */

var LS_KEY = 'bukuIndukAsetBTP_v1';

var KONDISI = ['Baik', 'Sedang', 'Rusak Ringan', 'Rusak Berat', 'Rusak Total'];
var STATUS_UMUM = ['Aktif', 'Tidak Aktif', 'Cadangan', 'Dinonaktifkan'];

var JENIS_BERKALA = [
  { tgl: 'periksa', per: 'pPeriksa', nama: 'Pemeriksaan' },
  { tgl: 'rawat', per: 'pRawat', nama: 'Pemeliharaan' },
  { tgl: 'uji', per: 'pUji', nama: 'Uji Kelayakan' }
];

/* Ekor field bersama: kondisi, tanggal berkala, periode, status */
function ekorFields(labelKondisi) {
  return [
    { k: 'kondisi', l: labelKondisi || 'Kondisi Aset', t: 'select', o: KONDISI, d: 'Baik', wajib: true },
    { k: 'periksa', l: 'Terakhir Diperiksa', t: 'date' },
    { k: 'rawat', l: 'Terakhir Dirawat', t: 'date' },
    { k: 'uji', l: 'Terakhir Uji Kelayakan', t: 'date' },
    { k: 'pPeriksa', l: 'Periode Pemeriksaan (bulan)', t: 'number', d: 3, bantuan: 'Berkala pemeriksaan dalam bulan (mis. 3 = tiap 3 bulan)' },
    { k: 'pRawat', l: 'Periode Pemeliharaan (bulan)', t: 'number', d: 6, bantuan: 'Berkala pemeliharaan dalam bulan' },
    { k: 'pUji', l: 'Periode Uji Kelayakan (bulan)', t: 'number', d: 12, bantuan: 'Berkala uji kelayakan dalam bulan' },
    { k: 'status', l: 'Status Penggunaan', t: 'select', o: STATUS_UMUM, d: 'Aktif', wajib: true },
    { k: 'petugas', l: 'Penanggung Jawab', t: 'text' },
    { k: 'catatan', l: 'Catatan', t: 'textarea' }
  ];
}

/* =========================== SKEMA DATA =========================== */

var SCHEMA = {
  stasiun: {
    key: 'stasiun',
    judul: 'Stasiun',
    ikon: '🚉',
    deskripsi: 'Profil stasiun: nama, letak (kilometer), kelas, jumlah jalur & peron, persinyalan, wesel, tiang sinyal, pelayanan, kepemilikan, serta jadwal pemeriksaan dan pemeliharaan',
    sheet: 'Aset Stasiun',
    prefix: 'ST',
    fields: [
      { k: 'nama', l: 'Nama Stasiun', t: 'text', wajib: true, ph: 'Stasiun Medan' },
      { k: 'km', l: 'Letak Stasiun (Kilometer)', t: 'text', ph: 'KM 0+000' },
      { k: 'kode', l: 'Kode', t: 'text', wajib: true, ph: 'ST-001' },
      { k: 'status', l: 'Status', t: 'select', o: STATUS_UMUM, d: 'Aktif', wajib: true },
      { k: 'kelas', l: 'Kelas', t: 'select', o: ['Kelas I', 'Kelas II', 'Kelas III', 'Kelas IV', 'Besar', 'Kecil', 'Halte', 'Perhentian', 'Lainnya'] },
      { k: 'jumlahJalur', l: 'Jumlah Jalur', t: 'number', ph: '4' },
      { k: 'peron', l: 'Jumlah Peron', t: 'number', ph: '2' },
      { k: 'persinyalan', l: 'Jenis Persinyalan', t: 'select', o: ['Manual', 'Semi Otomatis', 'Otomatis', 'Interlocking Mekanik', 'Interlocking Elektrik', 'Interlocking Elektronik', 'SIL-02 NEXT G', 'Tanpa Persinyalan', 'Lainnya'] },
      { k: 'pelayanan', l: 'Jenis Pelayanan', t: 'select', o: ['Penumpang', 'Barang', 'Penumpang & Barang', 'Orang', 'Pergantian Kereta (Emplasemen)', 'Persimpangan', 'Lintas Batas', 'Lainnya'] },
      { k: 'peraga', l: 'Peraga Sinyal', t: 'select', o: ['Lampu', 'Lampu & Semboyan', 'Semboyan', 'Lampu & Papan Nama', 'Tanpa Peraga', 'Lainnya'] },
      { k: 'jenisWesel', l: 'Jenis Wesel', t: 'text', ph: 'Manual / Elektrik' },
      { k: 'jmlWesel', l: 'Jumlah Unit Wesel', t: 'number', ph: '12' },
      { k: 'tiangSinyal', l: 'Jumlah Tiang Sinyal', t: 'number', ph: '8' },
      { k: 'detektor', l: 'Pendeteksi Sarana', t: 'select', o: ['Axle Counter', 'Track Circuit / Loop', 'Pendeteksi Pecah Rel', 'Kombinasi', 'Tidak Ada', 'Lainnya'] },
      { k: 'catudaya', l: 'Catu Daya', t: 'select', o: ['PLN', 'PLN + Genset', 'Genset', 'Aki / Battery', 'Panel Surya', 'Lainnya'] },
      { k: 'kepemilikan', l: 'Kepemilikan', t: 'text', ph: 'Medan atas (DJKA) dan Medan Bawah (PT KAI)' },
      /* — disatukan seperti kategori lain: kondisi + jadwal berkala — */
      { k: 'kondisi', l: 'Kondisi Stasiun', t: 'select', o: KONDISI, d: 'Baik', wajib: true },
      { k: 'periksa', l: 'Terakhir Diperiksa', t: 'date' },
      { k: 'rawat', l: 'Terakhir Dirawat', t: 'date' },
      { k: 'uji', l: 'Terakhir Uji Kelayakan', t: 'date' },
      { k: 'pPeriksa', l: 'Periode Pemeriksaan (bulan)', t: 'number', d: 3, bantuan: 'Berkala pemeriksaan dalam bulan (mis. 3 = tiap 3 bulan)' },
      { k: 'pRawat', l: 'Periode Pemeliharaan (bulan)', t: 'number', d: 6, bantuan: 'Berkala pemeliharaan dalam bulan' },
      { k: 'pUji', l: 'Periode Uji Kelayakan (bulan)', t: 'number', d: 12, bantuan: 'Berkala uji kelayakan dalam bulan' },
      { k: 'petugas', l: 'Penanggung Jawab', t: 'text' },
      { k: 'catatan', l: 'Catatan', t: 'textarea' }
    ],
    kolom: ['kode', 'nama', 'km', 'status', 'kelas', 'jumlahJalur', 'peron', 'persinyalan', 'pelayanan', 'peraga', 'jenisWesel', 'jmlWesel', 'tiangSinyal', 'detektor', 'catudaya', 'kepemilikan', 'kondisi', 'periksa', 'rawat', 'uji', 'berkala']
  },

  perlintasan: {
    key: 'perlintasan',
    judul: 'Perlintasan',
    ikon: '🚧',
    deskripsi: 'Perlintasan sebidang dan tidak sebidang sepanjang lintas, termasuk jalan yang dilintasi dan kelengkapan fasilitasnya',
    sheet: 'Perlintasan',
    prefix: 'PL',
    fields: [
      /* — kolom formulir resmi (urut sesuai formulir Ditjen Perkeretaapian) — */
      { k: 'resor', l: 'RESOR', t: 'text', ph: 'Resor Medan' },
      { k: 'lintas', l: 'LINTAS', t: 'text', wajib: true, dl: 'lintas', ph: 'Lintas Priok–Manggarai' },
      { k: 'petakJalur', l: 'PETAK JALUR', t: 'text', ph: 'Petak 1' },
      { k: 'stasiunAntara', l: 'STASIUN ANTARA', t: 'text', dl: 'stasiun', ph: 'Stasiun Medan' },
      { k: 'km', l: 'KM/M', t: 'text', dl: 'km', ph: 'KM 2+829' },
      { k: 'noJplLama', l: 'NO JPL LAMA', t: 'text', ph: '123' },
      { k: 'noJplBaru', l: 'NO JPL BARU', t: 'text', ph: '456' },
      { k: 'btp', l: 'BTP', t: 'text', ph: 'BTP Medan' },
      { k: 'daop', l: 'DAOP', t: 'text', ph: 'DAOP I Medan' },
      { k: 'coordX', l: 'TITIK KOORDINAT-x', t: 'text', ph: '3.6021' },
      { k: 'coordY', l: 'TITIK KOORDINAT-y', t: 'text', ph: '98.7560' },
      { k: 'statusJaminan', l: 'STATUS', t: 'select', o: ['DIAGUA PT KAI', 'DIAGUA PEMDA/SUBKH', 'DIAGUA PIRKAI/SWASTA', 'DIAGUA SWASTA YA', 'TIDAK DIAGUA'] },
      { k: 'luarJaminan', l: 'LUAR', t: 'select', o: ['DIAGUA', 'TIDAK DIAGUA'] },
      { k: 'pintuJpl', l: 'JENIS PINTU', t: 'text', ph: 'Tidak Ada / Pintu Baja' },
      { k: 'kondisiPintu', l: 'KONDISI PINTU', t: 'text', ph: 'Baik / Rusak' },
      { k: 'jumlahTrek', l: 'JUMLAH TREK', t: 'number', ph: '1' },
      { k: 'jalan', l: 'NAMA JALAN', t: 'text', ph: 'Jl. Alfalah' },
      { k: 'statusJalan', l: 'KLASIFIKASI JALAN', t: 'text', ph: 'Kota / Desa' },
      { k: 'lebarJalan', l: 'LEBAR JALAN', t: 'text', ph: '4 m' },
      { k: 'konstruksi', l: 'PERKERASAN', t: 'text', ph: 'Aspal / Beton' },
      { k: 'kondisiPerkerasan', l: 'KONDISI PERKERASAN', t: 'text', ph: 'Baik / Rusak' },
      { k: 'laluLintas', l: 'LALU LINTAS', t: 'text', ph: 'Padat / Sedang / Sepi' },
      { k: 'lhr', l: 'LHR', t: 'text', ph: '12.000' },
      /* — kecelakaan: satu kolom jumlah kejadian (28 kolom formulir lama digabung) — */
      { k: 'jumlahKecelakaan', l: 'JUMLAH KECELAKAAN', t: 'number', ph: '0',
        bantuan: 'Jumlah kejadian kecelakaan pada perlintasan ini' }
    ].concat([
      /* — data lama (tidak ada pada formulir resmi, tetap disimpan) — */
      { k: 'kode', l: 'Kode Aset', t: 'text', wajib: true, ph: 'PL-001' },
      { k: 'nama', l: 'Nama Perlintasan', t: 'text', wajib: true, ph: 'JPL KM 2+829' },
      { k: 'jenis', l: 'Jenis Perlintasan', t: 'select', o: ['Sebidang', 'Tidak Sebidang'], wajib: true },
      { k: 'sifat', l: 'Status JPL', t: 'select', o: ['Resmi', 'Liar'] },
      { k: 'penjagaan', l: 'Penjagaan', t: 'select', o: ['Ada', 'Tidak Ada'] },
      { k: 'kelengkapan', l: 'Kelengkapan', t: 'text', ph: 'APLL, Portal, Sirine, Pagar' },
      { k: 'pengatur', l: 'Pengatur Lalu Lintas', t: 'text', ph: 'PLPJ / PLP / Tanpa' },
      { k: 'jam', l: 'Jam Operasional', t: 'text', ph: '06.00 – 18.00' }
    ]).concat(ekorFields('Kondisi Perlintasan')),
    kolom: ['resor', 'lintas', 'petakJalur', 'stasiunAntara', 'km', 'noJplLama', 'noJplBaru', 'btp', 'daop', 'coordX', 'coordY', 'statusJaminan', 'luarJaminan', 'pintuJpl', 'kondisiPintu', 'jumlahTrek', 'jalan', 'statusJalan', 'lebarJalan', 'konstruksi', 'kondisiPerkerasan', 'laluLintas', 'lhr', 'jumlahKecelakaan', 'kode', 'nama', 'jenis', 'sifat', 'penjagaan', 'kelengkapan', 'pengatur', 'jam', 'kondisi', 'periksa', 'rawat', 'uji', 'berkala', 'status']
  },

  jalur: {
    key: 'jalur',
    judul: 'Data Jalan Rel',
    ikon: '🛤️',
    deskripsi: 'Ruas jalur / jalan rel: KM awal–akhir, panjang, jenis jalur, elektrifikasi, batas kecepatan, kondisi, dan kelayakannya',
    sheet: 'Jalur Lintas',
    prefix: 'JL',
    fields: [
      { k: 'kode', l: 'Kode Ruas', t: 'text', wajib: true, ph: 'JL-001' },
      { k: 'nama', l: 'Nama Ruas / Lengkung', t: 'text', wajib: true, ph: 'Lengkung No 14' },
      { k: 'lintas', l: 'Lintas', t: 'text', wajib: true, dl: 'lintas', ph: 'Lintas Priok–Manggarai' },
      { k: 'jalurNama', l: 'Jalur', t: 'text', ph: 'Hilir / Hulu' },
      { k: 'kmAwal', l: 'KM ML (Awal)', t: 'text', ph: 'KM 22+725' },
      { k: 'kmAkhir', l: 'KM AL (Akhir)', t: 'text', ph: 'KM 22+796' },
      { k: 'panjang', l: 'Panjang (km)', t: 'number', ph: '18.4' },
      { k: 'jenis', l: 'Jenis Jalur', t: 'select', o: ['Tunggal', 'Ganda'], wajib: true },
      { k: 'elektrifikasi', l: 'Elektrifikasi', t: 'select', o: ['Ya', 'Tidak'] },
      { k: 'kecepatan', l: 'Batas Kecepatan (km/jam)', t: 'number', ph: '80' },
      /* — data lengkung (boleh dikosongkan untuk ruas biasa) — */
      { k: 'jenisRel', l: 'Jenis Rel', t: 'select', o: ['R42', 'R50', 'R54', 'R60', 'Lainnya'] },
      { k: 'panjangLengkung', l: 'Panjang Lengkung (m)', t: 'text', ph: '73' },
      { k: 'panjangAlih', l: 'Panjang Lengkung Alih (m)', t: 'text', ph: '23' },
      { k: 'panjangTotal', l: 'Panjang Total (m)', t: 'text', ph: '94' },
      { k: 'radius', l: 'Radius (m)', t: 'text', ph: '100' },
      { k: 'anakPanah', l: 'Anak Panah (mm)', t: 'text', ph: '454' },
      { k: 'pertinggian', l: 'Pertinggian (mm)', t: 'text', ph: '66' }
    ].concat(ekorFields('Kondisi Jalur')),
    kolom: ['kode', 'nama', 'lintas', 'kmAwal', 'kmAkhir', 'jenis', 'jenisRel', 'kecepatan', 'radius', 'kondisi', 'periksa', 'rawat', 'uji', 'berkala', 'status']
  },

  bangunan: {
    key: 'bangunan',
    judul: 'Bangunan Hikmat',
    ikon: '🏗️',
    deskripsi: 'Bangunan sepanjang lintas: jembatan, terowongan, gorong-gorong, dinding penahan, dan sebagainya',
    sheet: 'Bangunan Hikmat',
    prefix: 'BG',
    fields: [
      /* — kolom formulir resmi (urut sesuai formulir Ditjen Perkeretaapian) — */
      { k: 'wilayah', l: 'WILAYAH BTP/DADP/DIVRE', t: 'text', ph: 'BTP Medan' },
      { k: 'lintas', l: 'LINTAS/KILOMETER', t: 'text', wajib: true, dl: 'lintas', ph: 'Lintas Batavia–Buitenzorg' },
      { k: 'nama', l: 'NOMOR JEMBATAN KA (BH)', t: 'text', wajib: true, ph: 'BH 02' },
      { k: 'km', l: 'KILOMETER', t: 'text', dl: 'km', ph: 'KM 1+822' },
      { k: 'jenisJembatan', l: 'JENIS JEMBATAN', t: 'text', ph: 'Baja / Beton / Pracetak' },
      { k: 'bentang', l: 'BENTANG (m¹)', t: 'text', ph: '5 m' },
      { k: 'bangunanAtas', l: 'BANGUNAN ATAS', t: 'text', ph: 'Baja / Beton' },
      { k: 'bangunanBawah', l: 'BANGUNAN BAWAH', t: 'text', ph: 'Beton' },
      { k: 'rm', l: 'RM', t: 'text', ph: 'RM 1' },
      { k: 'bantalanJenis', l: 'JENIS BANTALAN', t: 'text', ph: 'Baja / Beton' },
      { k: 'bantalanJumlah', l: 'JUMLAH BANTALAN', t: 'number', ph: '2' },
      { k: 'keterangan', l: 'KETERANGAN', t: 'textarea', ph: 'Kondisi / catatan lapangan…' },
      /* — data lama (tidak ada pada formulir resmi, tetap disimpan) — */
      { k: 'kode', l: 'Kode Aset', t: 'text', wajib: true, ph: 'BG-001' },
      { k: 'jenis', l: 'Jenis Bangunan', t: 'select', o: ['Jembatan', 'Terowongan', 'Gorong-gorong', 'Box Culvert', 'Dinding Penahan', 'Underpass', 'Overpass', 'Saluran Drainase', 'Pilar Penyangga', 'Plaza / Track Slab', 'Lainnya'], wajib: true },
      { k: 'bentangKe', l: 'Bentang Ke', t: 'text', ph: '1' },
      { k: 'ukuran', l: 'Ukuran (P × L × T)', t: 'text', ph: '45 m × 10 m × 6 m' },
      { k: 'material', l: 'Material', t: 'select', o: ['Beton', 'Baja', 'Batu', 'Kayu', 'Campuran', 'Lainnya'] },
      { k: 'tahun', l: 'Tahun Pembangunan', t: 'number', ph: '1928' }
    ].concat(ekorFields('Kondisi Bangunan')),
    kolom: ['kode', 'nama', 'wilayah', 'lintas', 'km', 'jenisJembatan', 'bentang', 'bangunanAtas', 'bangunanBawah', 'rm', 'bantalanJenis', 'bantalanJumlah', 'keterangan', 'jenis', 'bentangKe', 'ukuran', 'material', 'tahun', 'kondisi', 'periksa', 'rawat', 'uji', 'berkala', 'status']
  },

  rawan: {
    key: 'rawan',
    judul: 'Daerah Rawan',
    ikon: '⚠️',
    deskripsi: 'Daerah rawan sepanjang lintas — banjir, longsor, ambles, dan titik kerawanan lain beserta tingkat serta tindak lanjutnya',
    sheet: 'Daerah Rawan',
    prefix: 'RW',
    fields: [
      { k: 'kode', l: 'Kode', t: 'text', wajib: true, ph: 'RW-001' },
      { k: 'nama', l: 'Nama Daerah / Segmen', t: 'text', wajib: true, ph: 'Km 12+800 Sei Mencirim' },
      { k: 'lintas', l: 'Lintas', t: 'text', wajib: true, dl: 'lintas', ph: 'Lintas Belawan–Tanjungbalai' },
      { k: 'km', l: 'Posisi (KM)', t: 'text', dl: 'km', ph: 'KM 12+800' },
      { k: 'jenis', l: 'Jenis Kerawanan', t: 'select', o: ['Banjir', 'Longsor', 'Ambles', 'Kikisan', 'Erosi Tebing', 'Pohon Tumbang', 'Kecelakaan Perlintasan', 'Lainnya'], wajib: true },
      { k: 'tingkat', l: 'Tingkat Kerawanan', t: 'select', o: ['Tinggi', 'Sedang', 'Rendah'], d: 'Sedang', wajib: true },
      { k: 'wilayah', l: 'Wilayah / Kabupaten', t: 'text', ph: 'Kota Medan' },
      { k: 'keterangan', l: 'Keterangan & Tindak Lanjut', t: 'textarea', ph: 'Pemantauan rutin saat musim hujan…' },
      { k: 'status', l: 'Status', t: 'select', o: STATUS_UMUM, d: 'Aktif', wajib: true },
      /* — disatukan seperti kategori lain: kondisi + jadwal berkala — */
      { k: 'kondisi', l: 'Kondisi Lokasi', t: 'select', o: KONDISI, d: 'Baik', wajib: true },
      { k: 'periksa', l: 'Terakhir Diperiksa', t: 'date' },
      { k: 'rawat', l: 'Terakhir Dirawat', t: 'date' },
      { k: 'uji', l: 'Terakhir Uji Kelayakan', t: 'date' },
      { k: 'pPeriksa', l: 'Periode Pemeriksaan (bulan)', t: 'number', d: 3, bantuan: 'Berkala pemeriksaan dalam bulan (mis. 3 = tiap 3 bulan)' },
      { k: 'pRawat', l: 'Periode Pemeliharaan (bulan)', t: 'number', d: 6, bantuan: 'Berkala pemeliharaan dalam bulan' },
      { k: 'pUji', l: 'Periode Uji Kelayakan (bulan)', t: 'number', d: 12, bantuan: 'Berkala uji kelayakan dalam bulan' },
      { k: 'petugas', l: 'Penanggung Jawab', t: 'text' },
      { k: 'catatan', l: 'Catatan', t: 'textarea' }
    ],
    kolom: ['kode', 'nama', 'lintas', 'km', 'jenis', 'tingkat', 'wilayah', 'kondisi', 'periksa', 'rawat', 'uji', 'berkala', 'status']
  }
};

var URUT_TAB = ['stasiun', 'jalur', 'perlintasan', 'bangunan', 'rawan'];

function daftarSkema() { return URUT_TAB.map(function (k) { return SCHEMA[k]; }); }

/* =========================== NAMA KOLOM (mengikuti Spreadsheet/Excel) ===========================
   Judul kolom pada tabel, formulir, detail, dan ekspor TIDAK harus sama dengan bawaan kode.
   Cukup ubah judul pada BARIS PERTAMA di Google Spreadsheet (atau file Excel), lalu tekan
   ⟳ Sinkron / ⬆ Impor Excel — judul baru otomatis dipakai di seluruh halaman web. */

var LABEL_BAWAAN = { berkala: 'Kesesuaian Berkala' };

/* Rapikan teks judul kolom agar bisa dibandingkan */
function normKolom(s) {
  return String(s === undefined || s === null ? '' : s)
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/* Similaritas dua nama kolom: potongan kata + pasangan huruf (bigram) */
function kemiripanKolom(a, b) {
  a = normKolom(a); b = normKolom(b);
  if (!a || !b) return 0;
  if (a === b) return 1;
  var ta = a.split(' ').filter(Boolean), tb = b.split(' ').filter(Boolean);
  var sama = ta.filter(function (t) { return tb.indexOf(t) >= 0; }).length;
  var jaccard = sama / Math.max(ta.length, tb.length, 1);
  var ga = [], gb = [], i;
  for (i = 0; i < a.length - 1; i++) ga.push(a.substr(i, 2));
  for (i = 0; i < b.length - 1; i++) gb.push(b.substr(i, 2));
  var pakai = {}, hit = 0;
  ga.forEach(function (g) {
    for (var j = 0; j < gb.length; j++) {
      if (gb[j] === g && !pakai[j]) { pakai[j] = true; hit++; break; }
    }
  });
  var dice = (2 * hit) / Math.max(ga.length + gb.length, 1);
  return Math.max(jaccard, dice);
}

/* Nama kolom yang tampil di web untuk kategori `tab`, kolom `k` */
function lbl(tab, k) {
  var peta = STATE.label && STATE.label[tab];
  if (peta && peta[k]) return peta[k];
  var f = fieldOf(tab, k);
  if (f && f.l) return f.l;
  return LABEL_BAWAAN[k] || k;
}

/* Kolom tambahan dari Spreadsheet yang tidak dikenal aplikasi: kuncinya
   "@<nomor kolom>#<judul asli>" supaya urutannya bisa sama persis baris 1. */
function kolomEkstra(k) { return typeof k === 'string' && k.charAt(0) === '@'; }
function teksEkstra(k) { var i = k.indexOf('#'); return i >= 0 ? k.slice(i + 1) : k.slice(1); }

/* Judul kolom untuk tabel — kolom ekstra memakai judul asli dari Spreadsheet */
function judulKolom(tab, k) { return kolomEkstra(k) ? teksEkstra(k) : lbl(tab, k); }

/* Nilai sel tabel — kolom hitung (Kesesuaian Berkala) dihitung aplikasi,
   kolom ekstra diambil dari salinan nilai mentah hasil tarikan Spreadsheet.
   Nilai turunan web (mis. Kode/Nama/Status yang dibuat saat sel Spreadsheet
   kosong) TIDAK ditampilkan — sel kosong di sheet tetap kosong di web. */
function nilaiKolom(r, k, bk) {
  if (kolomEkstra(k)) return (r && r._x) ? r._x[k] : '';
  if (k === 'berkala') return bk ? bk.overall : undefined;
  if (r && r._auto && r._auto[k]) return '';
  return r ? r[k] : undefined;
}
/* Nilai field apa adanya dari Spreadsheet (nilai turunan web dianggap kosong) */
function nilaiTampil(r, k) { return (r && r._auto && r._auto[k]) ? '' : (r ? r[k] : undefined); }

/* Petakan baris judul (header) sebuah lembar ke kunci field.
   Urutan pencocokan: 1) nama persis → 2) nama mirip (fuzzy) → 3) urutan kolom.
   Mengembalikan array sepanjang `headers` berisi kunci field atau null. */
function petakanHeader(sc, headers) {
  var daftar = (headers || []).map(function (h) {
    return String(h === undefined || h === null ? '' : h).trim();
  });
  var hasil = daftar.map(function () { return null; });
  var sisa = sc.fields.slice();
  var sudah = {};

  /* Kolom khusus yang DIHITUNG aplikasi (mis. "Kesesuaian Berkala") ikut menjadi
     kandidat pemetaan — supaya urutannya persis seperti baris 1 Spreadsheet,
     bukan menempel di belakang. */
  var kandidat = sc.fields.concat(sc.kolom
    .filter(function (k) { return !sc.fields.some(function (f) { return f.k === k; }); })
    .map(function (k) { return { k: k, l: lbl(sc.key, k) }; }));

  /* Kolom "NO" (nomor urut) dibuat otomatis saat ekspor — bukan field data,
     jadi jangan dikonsumsi saat memetakan judul. */
  var abaikan = {};
  daftar.forEach(function (h, i) {
    var n = normKolom(h);
    if (n === 'no' || n === 'nomor' || n === 'no urut' || n === 'nomor urut') abaikan[i] = true;
  });

  /* Sheet lama masih memakai kecelakaan sebagai 28 kolom "KECELAKAAN 1..28",
     atau judul gabung "KECELAKAAN" yang menaungi banyak sel kosong — keduanya
     digabung menjadi satu kolom "JUMLAH KECELAKAAN". Kolom/sel kosong bekas
     kecelakaan ditandai `abaikan` supaya tidak menggeser pemetaan kolom lain. */
  var grupKec = [];
  daftar.forEach(function (h, i) {
    if (h && /^kecelakaan(\s*\d+)?$/.test(normKolom(h))) grupKec.push(i);
  });
  if (grupKec.length) {
    var fKec = sc.fields.find(function (x) { return x.k === 'jumlahKecelakaan'; });
    if (fKec && !sudah[fKec.k]) {
      hasil[grupKec[0]] = fKec.k;
      sudah[fKec.k] = true;
      keluarkan(fKec);
    }
    for (var g = 1; g < grupKec.length; g++) abaikan[grupKec[g]] = true;
    var akhirKec = grupKec[grupKec.length - 1];
    var qk = akhirKec;
    while (qk + 1 < daftar.length && !daftar[qk + 1]) qk++;
    for (var e = akhirKec + 1; e <= qk; e++) abaikan[e] = true;
  }

  function keluarkan(f) {
    var i = sisa.indexOf(f);
    if (i >= 0) sisa.splice(i, 1);
  }

  function ambil() {
    var f = sisa[0];
    if (!f) return null;
    keluarkan(f);
    sudah[f.k] = true;
    return f;
  }

  /* 1) nama persis: label sekarang, label bawaan, atau kunci field */
  daftar.forEach(function (h, i) {
    if (!h || hasil[i] || abaikan[i]) return;
    var n = normKolom(h);
    var f = kandidat.find(function (x) {
      return !sudah[x.k] && (normKolom(lbl(sc.key, x.k)) === n || normKolom(x.l) === n || normKolom(x.k) === n);
    });
    if (f) { hasil[i] = f.k; sudah[f.k] = true; keluarkan(f); }
  });

  /* 1b) sel judul KOSONG = bagian dari judul gabung (merge) di sebelahnya.
         Sel datanya tetap terisi, jadi dipetakan ke field berikutnya secara
         berurutan. Contoh formulir resmi:
           "JENIS PINTU/KONDISI" menaungi 2 kolom (JENIS, KONDISI)
           "PERKERASAN"         menaungi 2 kolom (PERKERASAN, KONDISI)
           "TITIK KOORDINAT"    menaungi 2 kolom (x, y) */
  for (var i = 0; i < daftar.length; i++) {
    if (daftar[i] || abaikan[i]) continue;
    var p = i - 1;
    while (p >= 0 && !daftar[p]) p--;
    if (p < 0 || abaikan[p]) { continue; }
    var q = i;
    while (q + 1 < daftar.length && !daftar[q + 1]) q++;
    if (!hasil[p]) {
      var fp = ambil();
      if (fp) hasil[p] = fp.k;
    }
    for (var c = 1; c <= q - p; c++) {
      var fc = ambil();
      if (!fc) break;
      hasil[p + c] = fc.k;
    }
    i = q; /* lewati sel kosong pendamping judul */
  }

  /* 2) nama mirip — ambil kecocokan tertinggi di atas ambang */
  daftar.forEach(function (h, i) {
    if (!h || hasil[i] || abaikan[i] || !sisa.length) return;
    var terbaik = null, skorTerbaik = 0;
    kandidat.forEach(function (f) {
      if (sudah[f.k]) return;
      var s = Math.max(kemiripanKolom(h, lbl(sc.key, f.k)), kemiripanKolom(h, f.l));
      if (s > skorTerbaik) { skorTerbaik = s; terbaik = f; }
    });
    if (terbaik && skorTerbaik >= 0.55) {
      hasil[i] = terbaik.k; sudah[terbaik.k] = true; keluarkan(terbaik);
    }
  });

  /* 3) urutan kolom — sisa judul dipetakan ke sisa field HANYA bila jumlahnya
        sama banyak (tidak menebak). Bila berbeda, judul yang tersisa dibiarkan
        agar pada langkah 4 menjadi kolom ekstra dengan isinya sendiri. */
  var sisaIdx = [];
  daftar.forEach(function (h, i) { if (h && !hasil[i] && !abaikan[i]) sisaIdx.push(i); });
  if (sisaIdx.length && sisaIdx.length === sisa.length) {
    sisaIdx.forEach(function (i, n) { hasil[i] = sisa[n].k; });
  }

  /* 4) judul yang tidak dikenal aplikasi TETAP dipertahankan sebagai kolom
        tambahan (ditandai "@" + nomor kolom) — urutan & isinya di web jadi sama
        persis dengan Spreadsheet sampai kolom terakhir. */
  daftar.forEach(function (h, i) {
    if (!h || hasil[i] || abaikan[i]) return;
    hasil[i] = '@' + i + '#' + h;
  });

  return hasil;
}

/* Simpan judul dari Spreadsheet/Excel sebagai nama kolom di web */
function simpanLabelDariHeader(sc, headers, peta) {
  var bersih = {}, ada = false;
  peta.forEach(function (kunci, i) {
    var teks = String(headers[i] === undefined || headers[i] === null ? '' : headers[i]).trim();
    if (!kunci || !teks || kolomEkstra(kunci)) return;   /* kolom ekstra: judulnya sudah menempel di kunci */
    bersih[kunci] = teks;
    ada = true;
  });
  if (!ada) return; /* lembar tanpa judul yang dikenal — nama lama dipertahankan */
  STATE.label[sc.key] = bersih;
}

/* Hasil pemetaan header -> daftar kunci field sesuai urutan kolom sheet
   (tanpa duplikat, sel yang tidak dikenai field dilewati) */
function urutanDariPeta(peta) {
  var out = [], terpakai = {};
  (peta || []).forEach(function (k) {
    if (!k || terpakai[k]) return;
    terpakai[k] = 1;
    out.push(k);
  });
  return out;
}

/* Urutan kolom tabel di web = urutan baris 1 Spreadsheet, HANYA kolom yang ada
   di sana. Bila baris 1 pernah terbaca, kolom bawaan skema yang tidak ada di
   sheet (sudah dihapus / memang tidak dipakai) TIDAK ikut ditampilkan —
   Spreadsheet adalah acuan tunggal. Belum pernah tarik data -> urutan bawaan. */
function kolomTabel(tab) {
  var sc = SCHEMA[tab];
  var urut = (STATE.urutan || {})[tab];
  if (!urut || !urut.length) return sc.kolom;

  var out = [], terpakai = {};
  urut.forEach(function (k) {
    if (terpakai[k]) return;
    /* hanya kunci yang memang bisa ditampilkan: kolom ekstra sheet, kolom hitung
       (Kesesuaian Berkala), atau field biasa */
    if (!kolomEkstra(k) && sc.kolom.indexOf(k) < 0 &&
        !sc.fields.some(function (f) { return f.k === k; })) return;
    terpakai[k] = 1;
    out.push(k);
  });
  return out;
}

/* Daftar kolom untuk Ekspor Excel & kirim ke Google Sheet — urutannya juga
   mengikuti baris 1 Spreadsheet. Bila baris 1 sudah terbaca, HANYA kolom yang
   ada di sheet yang ikut; field skema yang tidak ada di sheet tidak dikirim
   (dan tidak ditambahkan kembali) supaya kolom yang Anda hapus tetap hilang.
   Belum pernah tarik data -> semua field skema. */
function urutanEkspor(tab) {
  var sc = SCHEMA[tab];
  var urut = (STATE.urutan || {})[tab];
  if (!urut || !urut.length) return sc.fields.slice();

  var out = [], terpakai = {};
  urut.forEach(function (k) {
    if (terpakai[k]) return;
    if (kolomEkstra(k)) {
      terpakai[k] = 1;
      out.push({ k: k, l: teksEkstra(k), x: true });   /* kolom tambahan Spreadsheet ikut terkirim */
      return;
    }
    var f = sc.fields.find(function (x) { return x.k === k; });
    if (!f) return;
    terpakai[k] = 1;
    out.push(f);
  });
  return out;
}

/* =========================== UTILITAS =========================== */

function uid() {
  return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function escapeHtml(v) {
  return String(v === null || v === undefined ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* Terima berbagai format tanggal -> Date */
function parseDate(v) {
  if (!v) return null;
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  var s = String(v).trim();
  if (!s) return null;
  var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (m) {
    var th = +m[3];
    if (th < 100) th += 2000;
    return new Date(th, +m[2] - 1, +m[1]);
  }
  var d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function toISO(v) {
  var d = parseDate(v);
  if (!d) return '';
  var mm = String(d.getMonth() + 1).padStart(2, '0');
  var dd = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + mm + '-' + dd;
}

function fmtTanggal(v) {
  var d = parseDate(v);
  if (!d) return '-';
  var mm = String(d.getMonth() + 1).padStart(2, '0');
  var dd = String(d.getDate()).padStart(2, '0');
  return dd + '/' + mm + '/' + d.getFullYear();
}

function hariSejak(v) {
  var d = parseDate(v);
  if (!d) return null;
  var hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  return Math.floor((hariIni - d) / 86400000);
}

var toastTimer = null;
function toast(pesan, jenis) {
  var el = document.getElementById('toast');
  el.textContent = pesan;
  el.className = 'tampil' + (jenis ? ' ' + jenis : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.className = ''; }, 3200);
}

/* =========================== HITUNG BERKALA =========================== */

function cekSatu(rec, j) {
  var hari = hariSejak(rec[j.tgl]);
  var periode = Number(rec[j.per]) || 0;
  if (hari === null) return { state: 'belum', label: 'Belum pernah', detail: 'Belum ada tanggal' };
  if (periode <= 0) return { state: 'netral', label: 'Periode belum diisi', detail: 'Tanggal ' + fmtTanggal(rec[j.tgl]) };
  var batas = periode * 30.44;
  if (hari > batas) {
    var telat = Math.ceil(hari - batas);
    return { state: 'terlambat', label: 'Terlambat ' + telat + ' hari', detail: fmtTanggal(rec[j.tgl]) + ' · periode ' + periode + ' bulan', telat: telat };
  }
  var sisa = Math.ceil(batas - hari);
  return { state: 'sesuai', label: 'Sesuai · sisa ' + sisa + ' hari', detail: fmtTanggal(rec[j.tgl]) + ' · periode ' + periode + ' bulan', sisa: sisa };
}

function cekBerkala(rec, tab) {
  /* Kategori tanpa jadwal berkala (mis. Stasiun) → tidak berlaku */
  if (tab && SCHEMA[tab] && !fieldOf(tab, 'periksa')) {
    return {
      items: [],
      overall: { state: 'netral', label: 'Tidak Berlaku', keterangan: 'Kategori ini tidak menggunakan jadwal berkala' }
    };
  }
  var items = JENIS_BERKALA.map(function (j) { return { j: j, r: cekSatu(rec, j) }; });
  var overall;
  if (items.some(function (x) { return x.r.state === 'terlambat'; })) {
    var worst = items.filter(function (x) { return x.r.state === 'terlambat'; })
      .sort(function (a, b) { return (b.r.telat || 0) - (a.r.telat || 0); })[0];
    overall = { state: 'terlambat', label: 'Terlambat', keterangan: worst.j.nama + ' terlambat ' + worst.r.telat + ' hari' };
  } else if (items.every(function (x) { return x.r.state === 'sesuai'; })) {
    overall = { state: 'sesuai', label: 'Sesuai Berkala', keterangan: 'Semua pemeriksaan sesuai jadwal' };
  } else if (items.every(function (x) { return x.r.state === 'belum'; })) {
    overall = { state: 'belum', label: 'Belum Diperiksa', keterangan: 'Belum ada riwayat pemeriksaan' };
  } else {
    overall = { state: 'belum', label: 'Belum Lengkap', keterangan: 'Terdapat data tanggal yang belum lengkap' };
  }
  return { items: items, overall: overall };
}

function badgeKondisi(v) {
  var cls = 'netral';
  if (v === 'Baik') cls = 'baik';
  else if (v === 'Sedang') cls = 'sedang';
  else if (v === 'Rusak Ringan') cls = 'ringan';
  else if (v === 'Rusak Berat') cls = 'berat';
  else if (v === 'Rusak Total') cls = 'total';
  return '<span class="badge ' + cls + '">' + escapeHtml(v || '-') + '</span>';
}

function badgeStatus(v) {
  var cls = 'netral';
  if (v === 'Aktif') cls = 'aktif';
  else if (v === 'Tidak Aktif' || v === 'Dinonaktifkan') cls = 'tidakaktif';
  else if (v === 'Cadangan') cls = 'cadangan';
  return '<span class="badge ' + cls + '">' + escapeHtml(v || '-') + '</span>';
}

function badgeBerkala(overall) {
  var cls = overall.state === 'netral' ? 'netral' : overall.state;
  return '<span class="badge ' + cls + '" title="' + escapeHtml(overall.keterangan || '') + '">' +
    escapeHtml(overall.label) + '</span>';
}

/* =========================== STATE & PENYIMPANAN =========================== */

/* Profil balai — bisa diubah lewat tombol "Ubah Profil" pada Dashboard */
var PROFIL_AWAL = {
  nama: 'BALAI TEKNIK PERKERETAAPIAN KELAS I MEDAN',
  unit: 'Unit Pelaksana Teknis · Direktorat Jenderal Perkeretaapian — Kementerian Perhubungan',
  alamat: 'Jl. Kenanga Raya No. 37B, Tanjung Sari, Medan Selayang, Kota Medan, Sumatera Utara 20132',
  telepon: '(061) 8880398',
  email: 'btpsumbagut@dephub.go.id',
  wilayah: 'Sumatera Utara, Aceh & Riau',
  kepala: '',
  visi: 'Menjadi balai teknik perkeretaapian yang profesional, tangguh, dan terpercaya dalam penyelenggaraan prasarana perkeretaapian yang aman, andal, ramah lingkungan, dan berkelanjutan di wilayah Sumatera Utara, Aceh, dan Riau.',
  misi: 'Melaksanakan penyiapan data, perencanaan, dan pengkajian teknis prasarana perkeretaapian secara akurat dan tepat waktu.\nMelaksanakan pengawasan pelaksanaan pekerjaan prasarana perkeretaapian agar sesuai spesifikasi teknis.\nMelaksanakan pemeliharaan dan pemeriksaan berkala prasarana perkeretaapian agar tetap laik operasi.\nMenyelenggarakan konsultasi dan bantuan teknis bagi pemangku kepentingan perkeretaapian.\nMengembangkan data, informasi, dan kualitas sumber daya manusia di bidang teknik perkeretaapian.',
  tugas: 'Balai Teknik Perkeretaapian Kelas I Medan adalah Unit Pelaksana Teknis Kementerian Perhubungan di bawah Direktorat Jenderal Perkeretaapian (PM 36 Tahun 2022). Kami menyiapkan data, merencanakan, mengawasi, dan memelihara prasarana perkeretaapian Sumatera Utara, Aceh, dan Riau — jalur rel, stasiun, perlintasan sebidang, hingga bangunan sepanjang lintas — agar setiap perjalanan kereta api tetap selamat, aman, andal, dan berkelanjutan.'
};

/* Teks Beranda (portal) — bisa diubah kapan saja lewat tombol ✏ pada Beranda
   atau menu ⚙ Pengaturan → ✏ Teks Beranda. Tersimpan di browser (localStorage). */
var TEKS_AWAL = {
  judul1: 'Portal Prasarana',
  judul2: 'BTP Kelas I Medan',
  uraian: 'Portal Prasarana BTP Kelas I Medan merupakan suatu platform digital terintegrasi yang menyajikan data buku induk aset prasarana perkeretaapian di wilayah kerja Balai Teknik Perkeretaapian Kelas I Medan — mencakup data jalan rel, stasiun, perlintasan sepadang, bangunan hikmat, dan daerah rawan sepanjang lintas. Seluruh data dikelola dalam format Microsoft Excel sehingga mudah diperbarui, diverifikasi, dan diolah kembali oleh petugas seksi prasarana.',
  inggris: 'The official prasarana asset portal of BTP Kelas I Medan — Ditjen Perkeretaapian, Kementerian Perhubungan.',
  tombol: '→ Masuk Ke Buku Induk',
  berita: [
    'Data Buku Induk Aset Prasarana diperbarui secara berkala — tekan ⟳ Sinkron untuk menarik data terbaru',
    'Pemeriksaan berkala perlintasan sepadang KM 12+400 lintas Medan–Tebing Tinggi dilaksanakan pekan ini',
    'Verifikasi data stasiun wilayah kerja BTP Kelas I Medan tahap II dibuka untuk pengisian petugas',
    'Pemutakhiran data bangunan hikmat ruas Belawan–Tebing Tinggi mencapai 92 persen'
  ],
  poster: [
    { src: 'aset/poster/poster-peta-jaringan.png', teks: 'Peta Jaringan Kereta Api di Wilayah Kerja BTP Kelas I Medan' },
    { src: 'aset/poster/poster-jaringan-jalur.png', teks: 'Jaringan Jalur Kereta Api di Wilayah Balai Teknik Perkeretaapian Kelas I Medan' },
    { src: 'aset/poster/poster-lintas-pelayanan.png', teks: 'Lintas Pelayanan KA Penumpang di Divre I Sumatera Utara' },
    /* Infografis DJKA (ditambahkan otomatis ke galeri sliding beranda) */
    { src: 'aset/poster/poster-djka-stop-menerobos.jpg', teks: 'STOP Menerobos Palang Pintu Kereta' },
    { src: 'aset/poster/poster-djka-sepur-badug.jpg', teks: 'Sepur Badug — Kereta Perintis Penjangkau Nusantara' },
    { src: 'aset/poster/poster-djka-ka-perintis.jpg', teks: 'KA Perintis di Indonesia' },
    { src: 'aset/poster/poster-djka-rel-paksa.jpg', teks: 'Kenapa Rel Kereta Api Tidak Dibuat Lurus' },
    { src: 'aset/poster/poster-djka-lapor.jpg', teks: 'Cara Melapor yang Baik & Benar di SP4N-LAPOR' },
    { src: 'aset/poster/poster-djka-wesel.jpg', teks: 'Wesel — Pengatur Arah Perjalanan Kereta Api' },
    { src: 'aset/poster/poster-djka-tunggu-aku.jpg', teks: "Tunggu 'Aku' Sukses Lewat — Perlintasan Sebidang Aman Dilewati" }
  ],
  posterVersi: 2   /* dinaikkan tiap poster bawaan baru ditambahkan */
};

var STATE = {
  tab: 'beranda',
  bab: 'pendahuluan',
  data: { stasiun: [], perlintasan: [], jalur: [], bangunan: [], rawan: [] },
  filter: {},
  sort: {},
  url: '',
  profil: Object.assign({}, PROFIL_AWAL),
  teks: Object.assign({}, TEKS_AWAL),
  label: {},
  urutan: {},        /* urutan kolom tabel mengikuti baris 1 Spreadsheet/Excel */
  dashFilter: 'semua',
  berita: [],          /* berita tambahan buatan pengguna (bagian 📰 Berita di Beranda) */
  beritaFilter: 'semua',
  beritaBuka: false    /* false = daftar berita tampil ringkas (ada tombol tampilkan lebih banyak) */
};

function filterAwal() {
  return { q: '', lintas: '', stasiun: '', km: '', kondisi: '', status: '', berkala: '', jenis: '' };
}

URUT_TAB.forEach(function (t) {
  STATE.filter[t] = filterAwal();
  STATE.sort[t] = { k: 'kode', dir: 1 };
});

function muatLokal() {
  try {
    var mentah = localStorage.getItem(LS_KEY);
    if (!mentah) return;
    var obj = JSON.parse(mentah);
    if (obj && obj.data) {
      URUT_TAB.forEach(function (t) {
        STATE.data[t] = Array.isArray(obj.data[t]) ? obj.data[t] : [];
      });
    }
    STATE.url = (obj && obj.url) || '';
    STATE.profil = Object.assign({}, PROFIL_AWAL, (obj && obj.profil) || {});
    STATE.teks = Object.assign({}, TEKS_AWAL, (obj && obj.teks) || {});
    /* Migrasi penyimpanan lama: nama poster tanpa folder -> folder aset/poster/ */
    if (Array.isArray(STATE.teks.poster)) {
      STATE.teks.poster.forEach(function (p) {
        if (p && p.src && p.src.indexOf('/') < 0 && p.src.indexOf(':') < 0) p.src = 'aset/poster/' + p.src;
      });
    }
    /* Poster bawaan digabungkan bila daftar di browser masih versi lama —
       penghapusan manual tetap dihormati setelah sekali digabung. */
    if (!Array.isArray(STATE.teks.poster)) STATE.teks.poster = TEKS_AWAL.poster.slice();
    var versiPoster = TEKS_AWAL.posterVersi || 1;
    var versiTersimpan = (obj && obj.teks && obj.teks.posterVersi) || 0;   /* versi DAFTAR di browser */
    if (versiTersimpan !== versiPoster) {
      var sudahAda = {};
      STATE.teks.poster.forEach(function (p) { if (p && p.src) sudahAda[p.src] = 1; });
      TEKS_AWAL.poster.forEach(function (p) {
        if (p && p.src && !sudahAda[p.src]) STATE.teks.poster.push({ src: p.src, teks: p.teks });
      });
      STATE.teks.posterVersi = versiPoster;
    }
    STATE.label = (obj && obj.label && typeof obj.label === 'object') ? obj.label : {};
    URUT_TAB.forEach(function (t) {
      if (!STATE.label[t] || typeof STATE.label[t] !== 'object') STATE.label[t] = {};
    });
    STATE.berita = Array.isArray(obj.berita) ? obj.berita : [];
    STATE.urutan = (obj && obj.urutan && typeof obj.urutan === 'object') ? obj.urutan : {};
    URUT_TAB.forEach(function (t) {
      if (!Array.isArray(STATE.urutan[t])) STATE.urutan[t] = [];
    });
  } catch (e) {
    console.warn('Gagal memuat data lokal', e);
  }
}

function simpanLokal() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({ data: STATE.data, url: STATE.url, profil: STATE.profil, teks: STATE.teks, label: STATE.label, urutan: STATE.urutan, berita: STATE.berita, disimpan: new Date().toISOString() }));
  } catch (e) {
    toast('Penyimpanan browser penuh — lakukan Ekspor Excel', 'gagal');
  }
}

/* =========================== NAVIGASI =========================== */

function renderNav() {
  var html = '';
  var tabBtn = function (k, label) {
    return '<button class="tab' + (STATE.tab === k ? ' aktif' : '') + '" data-act="tab" data-tab="' + k + '">' + label + '</button>';
  };
  html += tabBtn('beranda', '🏠 Beranda');
  html += tabBtn('profil', '👤 Profil');
  html += '<span class="nav-sep" aria-hidden="true"></span>';
  html += '<span class="nav-grup" title="Menu Seksi Prasarana">🛤️ SEKSI PRASARANA</span>';
  URUT_TAB.forEach(function (t) {
    var sc = SCHEMA[t];
    html += '<button class="tab' + (STATE.tab === t ? ' aktif' : '') + '" data-act="tab" data-tab="' + t + '">' +
      sc.ikon + ' ' + sc.judul + ' <span class="hitung">' + STATE.data[t].length + '</span></button>';
  });
  document.getElementById('tabs').innerHTML = html;

  /* Menu atas gaya situs resmi (huruf besar, tanpa angka) */
  var atas = document.getElementById('navAtas');
  if (atas) {
    var daftar = [['beranda', 'Beranda'], ['profil', 'Profil']]
      .concat(URUT_TAB.map(function (t) { return [t, SCHEMA[t].judul]; }));
    atas.innerHTML = daftar.map(function (x) {
      return '<button class="natas' + (STATE.tab === x[0] ? ' aktif' : '') + '" data-act="tab" data-tab="' + x[0] + '">' +
        x[1] + '</button>';
    }).join('');
  }
}

/* =========================== TANGGAL =========================== */

var NAMA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
var NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

/* =========================== HALAMAN BERITA =========================== */

function htmlBerita() {
  var chips = [
    ['semua', 'Semua'], ['djka', '🏛️ DJKA'], ['kereta', '🚄 Berita Kereta'],
    ['video', '🎬 Video & Podcast'], ['tambahan', '✏️ Tambahan Manual']
  ];
  var f = STATE.beritaFilter || 'semua';
  return '<div class="berita-hal">' +
    '<header class="berita-kepala">' +
      '<div class="berita-judul-bungkus">' +
        '<h1 class="berita-judul">📰 Berita Perkeretaapian</h1>' +
        '<p class="berita-sub">Temukan berita terbaru dan informasi terkini seputar dunia perkeretaapian di Indonesia.</p>' +
      '</div>' +
      '<div class="berita-aksi">' +
        '<button class="btn" data-act="berita-tambah">➕ Tambah Berita</button>' +
        '<button class="btn utama" data-act="berita-muat">⟳ Muat Ulang</button>' +
      '</div>' +
    '</header>' +
    '<div class="chips-berita" role="tablist">' +
      chips.map(function (c) {
        return '<button class="chip-berita' + (f === c[0] ? ' aktif' : '') + '" data-act="berita-filter" ' +
          'data-f="' + c[0] + '">' + c[1] + '</button>';
      }).join('') +
    '</div>' +
    '<p class="berita-status" id="beritaStatus"></p>' +
    '<div id="beritaHighlight"></div>' +
    '<div id="daftarVideo"></div>' +
    '<h2 class="berita-subjudul" id="judulLain"></h2>' +
    '<div class="kartu-berita-grid" id="daftarBerita"></div>' +
    '<div class="berita-lebih" id="beritaLebih"></div>' +
  '</div>';
}

/* =========================== HALAMAN UTAMA =========================== */

/* Isi strip atas (alamat & email) mengikuti Profil balai */
function isiStripAtas() {
  var p = STATE.profil;
  var a = document.getElementById('stripAlamat');
  if (a) a.textContent = p.alamat || 'Balai Teknik Perkeretaapian Kelas I Medan';
  var e = document.getElementById('stripEmail');
  if (e) e.textContent = p.email || '';

  /* Tulisan berjalan (berita terbaru) — diedit lewat ✏ pada Beranda */
  var g = document.getElementById('pgJalan');
  if (g) {
    var berita = (STATE.teks.berita || []).filter(function (b) { return b && String(b).trim(); });
    if (!berita.length) berita = TEKS_AWAL.berita;
    var aman = escapeHtml(berita.join('   ✦   '));
    g.innerHTML = '<div class="pg-track"><span>' + aman + '</span>' +
      '<span aria-hidden="true">' + aman + '</span></div>';
  }
}

function render() {
  renderNav();
  isiStripAtas();
  if (posPoster.timer) { clearInterval(posPoster.timer); posPoster.timer = null; }
  if (document.body && document.body.classList) {
    document.body.classList.toggle('hal-beranda', STATE.tab === 'beranda');
    document.body.classList.remove('cari-buka');
  }
  var v = document.getElementById('view');
  if (STATE.tab === 'beranda') {
    v.innerHTML = htmlBeranda();
    setelanPoster();
    /* Peta tidak dimuat di Beranda — hanya dibuka lewat tombol "Buka Peta Lintas Jaringan" */
    isiDaftarBerita();   /* daftar berita di paling bawah Beranda */
    muatBerita(false);   /* isi otomatis (pakai cache bila masih segar) */
  } else if (STATE.tab === 'profil') {
    v.innerHTML = htmlProfil();
  } else if (STATE.tab === 'buku') {
    v.innerHTML = htmlBuku();
    isiBuku();
  } else if (STATE.tab === 'berita') {
    v.innerHTML = htmlBerita();
    isiDaftarBerita();
    muatBerita(false);
  } else if (STATE.tab === 'dashboard') {
    v.innerHTML = htmlDashboard();
  } else {
    v.innerHTML = htmlTab(STATE.tab);
    renderTabel(STATE.tab);
    isiDatalist();
  }
}

function kontakBaris(ikon, label, nilai, url) {
  var v = nilai ? escapeHtml(nilai) : '<span class="kontak-kosong">belum diisi — klik Ubah Profil</span>';
  if (url && nilai) v = '<a class="kontak-tautan" href="' + url + '" target="_blank" rel="noopener" title="Buka di Google Maps">' + v + ' 🗺️</a>';
  return '<div class="kontak-baris"><span class="kontak-ikon">' + ikon + '</span>' +
    '<span class="kontak-label">' + label + '</span><span class="kontak-nilai">' + v + '</span></div>';
}

function htmlDashboard() {
  var p = STATE.profil;

  /* ---- Perhitungan ringkasan ---- */
  var total = 0, aktif = 0, rusak = 0, terlambat = 0, sesuai = 0, belum = 0, netral = 0;
  var hitungKondisi = {};
  KONDISI.forEach(function (k) { hitungKondisi[k] = 0; });
  var perTab = {};
  URUT_TAB.forEach(function (t) { perTab[t] = { n: 0, aktif: 0, terlambat: 0 }; });

  daftarSkema().forEach(function (sc) {
    STATE.data[sc.key].forEach(function (r) {
      var b = cekBerkala(r, sc.key);
      total++;
      perTab[sc.key].n++;
      if (hitungKondisi[r.kondisi] !== undefined) hitungKondisi[r.kondisi]++;
      if (r.status === 'Aktif') { aktif++; perTab[sc.key].aktif++; }
      if (r.kondisi === 'Rusak Berat' || r.kondisi === 'Rusak Total') rusak++;
      if (b.overall.state === 'terlambat') { terlambat++; perTab[sc.key].terlambat++; }
      else if (b.overall.state === 'sesuai') sesuai++;
      else if (b.overall.state === 'belum') belum++;
      else netral++;
    });
  });

  /* ---- Hero: Profil Balai ---- */
  var lintasUnik = uniq(daftarSkema().reduce(function (acc, sc) {
    return acc.concat(STATE.data[sc.key].map(function (r) { return r.lintas; }).filter(Boolean));
  }, []));

  /* Peta dekoratif wilayah kerja (Sumatera) */
  var petaSumatera = petaSumateraSVG();

  var hero =
    '<div class="hero">' +
      '<img class="hero-watermark" src="aset/logo/logo-btp-medan.png" alt="" ' +
      'onerror="this.onerror=function(){this.onerror=null;this.src=\'aset/logo/logo-btp-medan.svg\';};this.src=\'aset/logo/logo-btp-medan.jpg\';">' +
      '<div class="hero-kiri">' +
        '<span class="hero-pill">' + escapeHtml(p.unit || '') + '</span>' +
        '<h2 class="hero-judul">Buku Induk <span class="teks-terang">Aset Prasarana</span> Perkeretaapian</h2>' +
        '<div class="hero-kontak">' +
          kontakBaris('📍', 'Alamat', p.alamat) +
          kontakBaris('☎️', 'Kontak', [p.telepon, p.email].filter(Boolean).join(' · ')) +
          kontakBaris('🌐', 'Wilayah', p.wilayah) +
          (p.kepala ? kontakBaris('👤', 'Kepala', p.kepala) : '') +
        '</div>' +
        '<div class="hero-aksi">' +
          '<button class="btn-navy" data-act="tab" data-tab="stasiun">🧭 Jelajahi Aset Prasarana</button>' +
          '<button class="btn-putih" data-act="scrollke" data-ke="daftarAset">📒 Buku Induk Data</button>' +
          '<button class="btn-putih" data-act="editprofil">👤 Profil &amp; Ubah Data Balai</button>' +
        '</div>' +
        '<div class="hero-badges">' +
          '<span class="hero-badge">🎖 Kelas I</span>' +
          '<span class="hero-badge">📅 Data per ' + fmtTanggal(new Date()) + '</span>' +
          '<span class="hero-badge">🗂️ ' + total + ' aset terdata</span>' +
        '</div>' +
      '</div>' +
      '<div class="wilayah-kartu">' +
        '<div class="wilayah-kepala"><h3>Ringkasan Wilayah Kerja</h3><span class="pil-btp">BTP Kelas I</span></div>' +
        '<div class="peta-bungkus">' + petaSumatera + '</div>' +
        '<div class="kotak-angka-grid">' +
          '<div class="kotak-angka"><div class="ka-angka">' + total + '</div><div class="ka-label">Item Prasarana</div></div>' +
          '<div class="kotak-angka"><div class="ka-angka">' + URUT_TAB.length + '</div><div class="ka-label">Kategori</div></div>' +
          '<div class="kotak-angka"><div class="ka-angka">' + lintasUnik.length + '</div><div class="ka-label">Lintas</div></div>' +
          '<div class="kotak-angka"><div class="ka-angka">' + aktif + '</div><div class="ka-label">Status Aktif</div></div>' +
        '</div>' +
      '</div>' +
    '</div>';

  /* ---- Kartu statistik ---- */
  var pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };

  function kartuStat(warna, ikon, label, angka, kaki, progres) {
    return '<div class="stat ' + warna + '">' +
      '<div class="stat-atas"><span class="stat-ikon">' + ikon + '</span>' +
      '<span class="stat-label">' + label + '</span></div>' +
      '<div class="stat-angka">' + angka + '</div>' +
      '<div class="stat-kaki">' + kaki + '</div>' +
      (progres === null ? '' : '<div class="progres"><div class="progres-isi" style="width:' + progres + '%"></div></div>') +
      '</div>';
  }

  var kartu = kartuStat('', '📦', 'Total Aset', total,
    aktif + ' aktif · ' + (total - aktif) + ' non-aktif', pct(aktif, total));

  kartu += kartuStat('hijau', '✅', 'Kondisi Baik', hitungKondisi['Baik'],
    pct(hitungKondisi['Baik'], total) + '% dari seluruh aset', pct(hitungKondisi['Baik'], total));

  kartu += daftarSkema().map(function (sc) {
    var x = perTab[sc.key];
    return '<div class="stat" data-act="tab" data-tab="' + sc.key + '" title="Buka ' + escapeHtml(sc.judul) + '">' +
      '<div class="stat-atas"><span class="stat-ikon">' + sc.ikon + '</span>' +
      '<span class="stat-label">' + sc.judul + '</span></div>' +
      '<div class="stat-angka">' + x.n + '</div>' +
      '<div class="stat-kaki">' + x.aktif + ' aktif' +
      (x.terlambat ? ' · <b style="color:#b3261e">' + x.terlambat + ' terlambat</b>' : '') + '</div>' +
      '<div class="progres"><div class="progres-isi" style="width:' + pct(x.aktif, x.n) + '%"></div></div>' +
      '</div>';
  }).join('');

  kartu += kartuStat('merah', '🛠', 'Rusak Berat / Total', rusak,
    'perlu penanganan segera', pct(rusak, total)) +
    kartuStat('kuning', '⏰', 'Berkala Terlambat', terlambat,
      'lewat jadwal periksa / rawat / uji', pct(terlambat, total));

  /* ---- Grafik kondisi ---- */
  var warnaKondisi = { 'Baik': '#12805c', 'Sedang': '#d97706', 'Rusak Ringan': '#e07f00', 'Rusak Berat': '#dc2626', 'Rusak Total': '#7f1d1d' };
  var batang = KONDISI.map(function (k) {
    var n = hitungKondisi[k];
    var pct = total ? Math.round(n / total * 100) : 0;
    return '<div class="bar-baris"><span class="bar-label">' + k + '</span>' +
      '<div class="bar-track"><div class="bar-isi" style="width:' + pct + '%;background:' + warnaKondisi[k] + '"></div></div>' +
      '<span class="bar-angka">' + n + ' · ' + pct + '%</span></div>';
  }).join('');

  /* ---- Donut kepatuhan berkala ---- */
  var pctSes = total ? Math.round(sesuai / total * 100) : 0;
  var pctTel = total ? Math.round(terlambat / total * 100) : 0;
  var pctBlm = total ? Math.round(belum / total * 100) : 0;
  var konik = total
    ? 'conic-gradient(#12805c 0 ' + pctSes + '%, #dc2626 ' + pctSes + '% ' + (pctSes + pctTel) + '%, #94a3b8 ' + (pctSes + pctTel) + '% ' + (pctSes + pctTel + pctBlm) + '%, #cbd5e1 ' + (pctSes + pctTel + pctBlm) + '% 100%)'
    : '#e2e8f0';

  var donut =
    '<div class="donut-bungkus">' +
      '<div class="donut" style="background:' + konik + '"><div class="donut-dalam">' +
        '<span class="donut-angka">' + pctSes + '%</span>' +
        '<span class="donut-label">Sesuai Berkala</span>' +
      '</div></div>' +
      '<ul class="legend">' +
        '<li><span class="titik" style="background:#12805c"></span>Sesuai Berkala<span class="lg-nilai">' + sesuai + '</span></li>' +
        '<li><span class="titik" style="background:#dc2626"></span>Terlambat<span class="lg-nilai">' + terlambat + '</span></li>' +
        '<li><span class="titik" style="background:#94a3b8"></span>Belum / Belum Lengkap<span class="lg-nilai">' + belum + '</span></li>' +
        (netral ? '<li><span class="titik" style="background:#cbd5e1"></span>Tidak Berlaku (tanpa jadwal)<span class="lg-nilai">' + netral + '</span></li>' : '') +
      '</ul>' +
    '</div>';

  var berkasJenis = JENIS_BERKALA.map(function (j) {
    var n = 0;
    daftarSkema().forEach(function (sc) {
      STATE.data[sc.key].forEach(function (r) { if (cekSatu(r, j).state === 'terlambat') n++; });
    });
    return '<li><span class="kiri"><span class="nm">' + j.nama + '</span>' +
      '<span class="sub-kolom">melebihi periode yang ditentukan</span></span>' +
      '<span class="badge ' + (n ? 'terlambat' : 'sesuai') + '">' + n + ' terlambat</span></li>';
  }).join('');

  /* ---- Daftar aset (klik untuk buka detail) ---- */
  var chips = '<button class="chip' + (STATE.dashFilter === 'semua' ? ' aktif' : '') + '" data-act="dashfilter" data-tab="semua">Semua · ' + total + '</button>' +
    daftarSkema().map(function (sc) {
      return '<button class="chip' + (STATE.dashFilter === sc.key ? ' aktif' : '') + '" data-act="dashfilter" data-tab="' + sc.key + '">' +
        sc.ikon + ' ' + sc.judul + ' · ' + perTab[sc.key].n + '</button>';
    }).join('');

  var daftar = '';
  if (total === 0) {
    daftar = '<div class="kosong"><span class="ikon">🗂️</span>' +
      '<b>Belum ada data aset.</b><br>Tambahkan aset pertama, impor file Excel, atau muat data contoh.' +
      '<div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
      '<button class="btn" data-act="tambah" data-tab="stasiun">＋ Tambah Aset Stasiun</button>' +
      '<button class="btn btn-ghost" data-act="contoh">Muat Data Contoh</button>' +
      '<button class="btn btn-ghost" data-act="pengaturan">⚙ Pengaturan</button>' +
      '</div></div>';
  } else {
    daftar = daftarSkema()
      .filter(function (sc) { return STATE.dashFilter === 'semua' || STATE.dashFilter === sc.key; })
      .map(function (sc) {
        return STATE.data[sc.key]
          .slice()
          .sort(function (a, b) { return String(a.kode || '').localeCompare(String(b.kode || '')); })
          .map(function (r) {
            var b = cekBerkala(r, sc.key);
            var rKode = nilaiTampil(r, 'kode') || '', rNama = nilaiTampil(r, 'nama') || '';
            var meta = '<span class="kode">' + escapeHtml(rKode || '-') + '</span> · ' + escapeHtml(r.lintas || r.kelas || '-') +
              (r.km ? ' · ' + escapeHtml(r.km) : '') +
              (r.kmAwal ? ' · ' + escapeHtml(r.kmAwal) + ' – ' + escapeHtml(r.kmAkhir || '') : '');
            return '<div class="aset-baris" data-act="detail" data-tab="' + sc.key + '" data-id="' + r.id + '" title="Klik untuk membuka detail aset">' +
              '<div class="aset-ikon">' + sc.ikon + '</div>' +
              '<div class="aset-isi"><span class="nm">' + escapeHtml(rNama || rKode || '(tanpa nama)') + '</span>' +
              '<span class="aset-meta">' + meta + '</span></div>' +
              '<div class="aset-kanan">' + badgeKondisi(r.kondisi || r.kelas) + badgeBerkala(b.overall) + '<span class="panah">›</span></div>' +
              '</div>';
          }).join('');
      }).join('');

    if (!daftar) daftar = '<div class="kosong"><span class="ikon">🔍</span>Tidak ada aset pada kategori ini.</div>';
  }

  /* ---- Perlu tindakan ---- */
  var perluTindakan = [];
  daftarSkema().forEach(function (sc) {
    STATE.data[sc.key].forEach(function (r) {
      var b = cekBerkala(r, sc.key);
      var masalah = [];
      if (b.overall.state === 'terlambat') masalah.push(b.overall.keterangan);
      if (r.kondisi === 'Rusak Berat' || r.kondisi === 'Rusak Total') masalah.push('Kondisi ' + r.kondisi);
      if (r.status !== 'Aktif') masalah.push('Status ' + r.status);
      if (masalah.length) perluTindakan.push({ sc: sc, r: r, b: b, masalah: masalah.join(' · ') });
    });
  });
  perluTindakan.sort(function (a, b) {
    var skor = { 'Rusak Total': 0, 'Rusak Berat': 1 };
    var sa = (skor[a.r.kondisi] !== undefined ? skor[a.r.kondisi] : 3) + (a.b.overall.state === 'terlambat' ? 0 : 4);
    var sb = (skor[b.r.kondisi] !== undefined ? skor[b.r.kondisi] : 3) + (b.b.overall.state === 'terlambat' ? 0 : 4);
    return sa - sb;
  });

  var barisTindakan = perluTindakan.slice(0, 12).map(function (x) {
    return '<tr class="klik" data-act="detail" data-tab="' + x.sc.key + '" data-id="' + x.r.id + '" title="Klik untuk membuka detail">' +
      '<td><span class="badge netral">' + x.sc.ikon + ' ' + x.sc.judul + '</span></td>' +
      '<td><span class="kode">' + escapeHtml(nilaiTampil(x.r, 'kode') || '-') + '</span><span class="sub-kolom nm">' + escapeHtml(nilaiTampil(x.r, 'nama') || '-') + '</span></td>' +
      '<td>' + escapeHtml(x.r.lintas || x.r.kelas || '-') + '<span class="sub-kolom">' + escapeHtml(x.r.km || x.r.kmAwal || '') + '</span></td>' +
      '<td>' + badgeKondisi(x.r.kondisi) + '</td>' +
      '<td>' + badgeBerkala(x.b.overall) + '<span class="sub-kolom">' + escapeHtml(x.masalah) + '</span></td>' +
      '</tr>';
  }).join('');

  var isiTindakan = perluTindakan.length
    ? '<div class="tabel-bungkus" style="max-height:445px"><table style="min-width:640px"><thead><tr>' +
      '<th>Jenis</th><th>Aset</th><th>Lintas / KM</th><th>Kondisi</th><th>Masalah</th>' +
      '</tr></thead><tbody>' + barisTindakan + '</tbody></table></div>' +
      (perluTindakan.length > 12 ? '<div class="info-jumlah" style="margin-top:8px">Menampilkan 12 dari ' + perluTindakan.length + ' aset yang perlu tindakan.</div>' : '')
    : '<div class="kosong" style="padding:26px 16px">✅ Tidak ada aset yang bermasalah.<br>Semua aset sesuai berkala.</div>';

  /* ---- Panel: Aset per Lintas ---- */
  var perLintas = {};
  daftarSkema().forEach(function (sc) {
    STATE.data[sc.key].forEach(function (r) {
      var l = r.lintas || '(tanpa lintas)';
      perLintas[l] = (perLintas[l] || 0) + 1;
    });
  });
  var daftarLintas = Object.keys(perLintas).sort(function (a, b) { return perLintas[b] - perLintas[a]; }).slice(0, 8);
  var maksLintas = daftarLintas.length ? perLintas[daftarLintas[0]] : 1;

  var batangLintas = daftarLintas.length ? daftarLintas.map(function (l) {
    var n = perLintas[l];
    return '<div class="bar-baris">' +
      '<span class="bar-label" style="width:132px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="' + escapeHtml(l) + '">' + escapeHtml(l) + '</span>' +
      '<div class="bar-track"><div class="bar-isi" style="width:' + Math.round(n / maksLintas * 100) + '%;background:linear-gradient(90deg,var(--biru-700),var(--emas))"></div></div>' +
      '<span class="bar-angka">' + n + '</span></div>';
  }).join('') : '<div class="kosong" style="padding:18px">Belum ada data lintas.</div>';

  /* ---- Panel: Jadwal Pemeriksaan Terdekat ---- */
  function kelasSisa(s) { return s === null ? 'kosong' : s < 0 ? 'lewat' : s <= 14 ? 'dekat' : 'siapat'; }
  function teksSisa(s) { return s === null ? 'belum diatur' : s < 0 ? 'terlambat ' + Math.abs(s) + ' hr' : 'sisa ' + s + ' hr'; }

  var jadwal = [];
  daftarSkema().forEach(function (sc) {
    STATE.data[sc.key].forEach(function (r) {
      if (r.periksa === undefined && r.pPeriksa === undefined) return; /* tanpa jadwal berkala */
      var hari = hariSejak(r.periksa);
      var periode = Number(r.pPeriksa) || 0;
      var sisa = (hari === null || !periode) ? null : Math.round(periode * 30.44 - hari);
      jadwal.push({ sc: sc, r: r, sisa: sisa });
    });
  });
  jadwal.sort(function (a, b) {
    return (a.sisa === null ? 99999 : a.sisa) - (b.sisa === null ? 99999 : b.sisa);
  });
  jadwal = jadwal.slice(0, 6);

  var isiJadwal = jadwal.length ? jadwal.map(function (x) {
    return '<div class="jadwal-baris" data-act="detail" data-tab="' + x.sc.key + '" data-id="' + x.r.id + '">' +
      '<div class="aset-ikon">' + x.sc.ikon + '</div>' +
      '<div class="jb-isi"><span class="jb-nm">' + escapeHtml(nilaiTampil(x.r, 'nama') || nilaiTampil(x.r, 'kode') || '-') + '</span>' +
      '<span class="jb-meta">' + escapeHtml(nilaiTampil(x.r, 'kode') || '-') + ' · ' + escapeHtml(x.r.lintas || '-') + ' · diperiksa ' + fmtTanggal(x.r.periksa) + '</span></div>' +
      '<span class="sisa ' + kelasSisa(x.sisa) + '">' + teksSisa(x.sisa) + '</span></div>';
  }).join('') : '<div class="kosong" style="padding:18px">Belum ada data pemeriksaan.</div>';

  /* ---- Panel: Pemeriksaan Terbaru ---- */
  var terbaru = [];
  daftarSkema().forEach(function (sc) {
    STATE.data[sc.key].forEach(function (r) { if (parseDate(r.periksa)) terbaru.push({ sc: sc, r: r }); });
  });
  terbaru.sort(function (a, b) { return parseDate(b.r.periksa).getTime() - parseDate(a.r.periksa).getTime(); });
  terbaru = terbaru.slice(0, 6);

  var isiTerbaru = terbaru.length ? terbaru.map(function (x) {
    var lama = hariSejak(x.r.periksa);
    return '<div class="jadwal-baris" data-act="detail" data-tab="' + x.sc.key + '" data-id="' + x.r.id + '">' +
      '<div class="aset-ikon">' + x.sc.ikon + '</div>' +
      '<div class="jb-isi"><span class="jb-nm">' + escapeHtml(nilaiTampil(x.r, 'nama') || nilaiTampil(x.r, 'kode') || '-') + '</span>' +
      '<span class="jb-meta">' + escapeHtml(x.r.lintas || '-') + ' · ' + escapeHtml(x.r.km || x.r.kmAwal || '') + ' · ' + fmtTanggal(x.r.periksa) + '</span></div>' +
      '<span class="sisa ' + (lama !== null && lama <= 30 ? 'siapat' : 'kosong') + '">' + (lama === null ? '-' : lama + ' hr lalu') + '</span></div>';
  }).join('') : '<div class="kosong" style="padding:18px">Belum ada riwayat pemeriksaan.</div>';

  /* ---- Susun halaman ---- */
  return hero +
    '<div class="rel-dekor" aria-hidden="true"></div>' +
    '<div class="stat-grid">' + kartu + '</div>' +

    '<div class="grid-2">' +
      '<div class="card">' +
        '<div class="panel-judul"><h3 class="sub-judul" style="margin:0">🩺 Kondisi Seluruh Aset</h3>' +
        '<span class="info-jumlah" style="margin:0">' + total + ' aset terdata</span></div>' +
        batang +
      '</div>' +
      '<div class="card">' +
        '<div class="panel-judul"><h3 class="sub-judul" style="margin:0">📅 Kepatuhan Berkala</h3></div>' +
        donut +
        '<ul class="ceklist" style="margin-top:12px;border-top:1px dashed var(--garis);padding-top:6px">' + berkasJenis + '</ul>' +
      '</div>' +
    '</div>' +

    '<div class="grid-3">' +
      '<div class="card">' +
        '<div class="panel-judul"><h3 class="sub-judul" style="margin:0">📈 Aset per Lintas</h3></div>' +
        batangLintas +
      '</div>' +
      '<div class="card">' +
        '<div class="panel-judul"><h3 class="sub-judul" style="margin:0">⏰ Jadwal Pemeriksaan Terdekat</h3></div>' +
        isiJadwal +
      '</div>' +
      '<div class="card">' +
        '<div class="panel-judul"><h3 class="sub-judul" style="margin:0">🕘 Pemeriksaan Terbaru</h3></div>' +
        isiTerbaru +
      '</div>' +
    '</div>' +

    '<div class="grid-2">' +
      '<div class="card" id="daftarAset">' +
        '<div class="panel-judul"><h3 class="sub-judul" style="margin:0">🗂 Daftar Aset — klik untuk buka detail</h3>' +
        '<button class="btn btn-ghost btn-kecil" data-act="tambah" data-tab="stasiun">＋ Tambah</button></div>' +
        '<div class="chips">' + chips + '</div>' +
        '<div class="daftar-bungkus">' + daftar + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="panel-judul"><h3 class="sub-judul" style="margin:0">⚠️ Perlu Tindakan</h3></div>' +
        isiTindakan +
      '</div>' +
    '</div>' +

    '<div class="catatan-bantuan" style="margin-top:2px">' +
      '<b>⚠️ Catatan:</b> Angka kondisi, siklus berkala, dan prioritas pada dashboard ini ' +
      '<i>dihitung otomatis</i> dari data yang diisi pada Buku Induk dan bersifat ilustratif ' +
      'untuk kebutuhan tampilan dashboard — data resmi dapat diminta melalui PPID BTP Kelas I Medan.' +
    '</div>';
}

/* =========================== BERANDA — PROFIL KANTOR =========================== */

function petaSumateraSVG() {
  return '<svg viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peta wilayah kerja Sumatera">' +
    '<path d="M78 14 C60 28 48 46 44 68 C40 90 46 108 42 128 C38 148 44 168 56 188 C68 208 84 228 104 250 C120 268 138 284 156 294 C168 300 177 293 175 281 C171 263 161 245 153 225 C143 199 137 177 133 153 C129 127 127 101 119 77 C111 53 99 31 89 19 C85 13 82 10 78 14 Z" ' +
    'fill="#dff0f5" stroke="#7fb3c4" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<g fill="#0e2f3d">' +
      '<circle cx="70" cy="48" r="4"/><circle cx="116" cy="118" r="4"/>' +
      '<circle cx="122" cy="136" r="4"/><circle cx="104" cy="180" r="4"/>' +
    '</g>' +
    '<circle cx="110" cy="152" r="6.5" fill="#d99a2b" stroke="#fff" stroke-width="2.5"/>' +
    '<g font-family="Segoe UI, Arial, sans-serif" font-size="9" fill="#45596f">' +
      '<text x="78" y="51">Lhokseumawe</text>' +
      '<text x="124" y="121">Pematangsiantar</text>' +
      '<text x="130" y="139">Tebing Tinggi</text>' +
      '<text x="118" y="157" font-weight="bold" fill="#c98a00" font-size="11">MEDAN</text>' +
      '<text x="112" y="184">Rantau Prapat</text>' +
    '</g>' +
  '</svg>';
}

function ringkasSemua() {
  var r = { total: 0, aktif: 0, baik: 0, rusak: 0, terlambat: 0, sesuai: 0, belum: 0, netral: 0,
            kondisi: {}, perTab: {}, lintas: {} };
  KONDISI.forEach(function (k) { r.kondisi[k] = 0; });
  URUT_TAB.forEach(function (t) { r.perTab[t] = { n: 0, aktif: 0, terlambat: 0 }; });
  URUT_TAB.forEach(function (t) {
    STATE.data[t].forEach(function (a) {
      var b = cekBerkala(a, t);
      r.total++;
      r.perTab[t].n++;
      if (a.status === 'Aktif') { r.aktif++; r.perTab[t].aktif++; }
      if (r.kondisi[a.kondisi] !== undefined) r.kondisi[a.kondisi]++;
      if (a.kondisi === 'Rusak Berat' || a.kondisi === 'Rusak Total') r.rusak++;
      if (b.overall.state === 'terlambat') { r.terlambat++; r.perTab[t].terlambat++; }
      else if (b.overall.state === 'sesuai') r.sesuai++;
      else if (b.overall.state === 'belum') r.belum++;
      else r.netral++;
      if (a.lintas) r.lintas[a.lintas] = 1;
    });
  });
  r.jumlahLintas = Object.keys(r.lintas).length;
  return r;
}

function kartuStat(ikon, label, angka, kaki, warna, tab) {
  return '<div class="stat' + (warna ? ' ' + warna : '') + '"' +
    (tab ? ' data-act="tab" data-tab="' + tab + '" title="Buka ' + escapeHtml(label) + '"' : '') + '>' +
    '<div class="stat-atas"><span class="stat-ikon">' + ikon + '</span>' +
    '<span class="stat-label">' + escapeHtml(label) + '</span></div>' +
    '<div class="stat-angka">' + angka + '</div>' +
    '<div class="stat-kaki">' + escapeHtml(kaki) + '</div></div>';
}

function kotakAngka(ikon, label, nilai) {
  return '<div class="kotak-angka"><div class="ka-angka">' + nilai + '</div>' +
    '<div class="ka-label">' + ikon + ' ' + escapeHtml(label) + '</div></div>';
}

function kotakKontak(ikon, label, isi) {
  return '<div class="kontak-kotak"><h4>' + ikon + ' ' + escapeHtml(label) + '</h4>' +
    '<p class="kontak-isi">' + (isi ? escapeHtml(isi) :
      '<span class="kontak-kosong">belum diisi — klik Ubah Profil</span>') + '</p></div>';
}

/* =========================== PROFIL (halaman berisi banyak tulisan) =========================== */
function htmlProfil() {
  var p = STATE.profil;
  var r = ringkasSemua();

  /* ---- Kartu kanan: logo resmi (ukuran sedang) + peta wilayah ---- */
  var alamatLengkap = p.alamat || '';
  var mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Balai Teknik Perkeretaapian Kelas I Medan');
  var kota = ['Lhokseumawe', 'Pematangsiantar', 'Tebing Tinggi', 'Medan', 'Rantau Prapat'];
  var kartuKanan =
    '<div class="wilayah-kartu hero-kanan">' +
      '<div class="hero-logo-blok">' +
        '<img class="logo-hero" src="aset/logo/logo-btp-medan.png" alt="Logo Balai Teknik Perkeretaapian Kelas I Medan" ' +
        'onerror="this.onerror=function(){this.onerror=null;this.src=\'aset/logo/logo-btp-medan.svg\';};this.src=\'aset/logo/logo-btp-medan.jpg\';">' +
        '<div class="hl-nama">BALAI TEKNIK PERKERETAAPIAN<span>KELAS I MEDAN</span></div>' +
      '</div>' +
      '<div class="wilayah-kepala"><h3>🗺️ Peta Wilayah Kerja</h3><span class="pil-btp">Sumut, Aceh &amp; Riau</span></div>' +
      '<div class="peta-bungkus">' + petaSumateraSVG() + '</div>' +
      '<div class="hero-wilayah-teks">' + escapeHtml(p.wilayah || '') + '</div>' +
      '<div class="chips chips-kecil">' + kota.map(function (k) {
        return '<span class="chip">📍 ' + k + '</span>';
      }).join('') + '</div>' +
      '<a class="hero-maps" target="_blank" rel="noopener" href="' + mapsUrl + '" title="' + escapeHtml(alamatLengkap) + '">🗺️ Buka lokasi balai di Google Maps →</a>' +
    '</div>';

  /* ---- Profil singkat (teks utama hero) ---- */
  var profilSingkat =
    'Balai Teknik Perkeretaapian Kelas I Medan adalah Unit Pelaksana Teknis di lingkungan Kementerian Perhubungan ' +
    'di bawah Direktorat Jenderal Perkeretaapian (PM 36 Tahun 2022). Dari jalur rel, stasiun, perlintasan sebidang, ' +
    'hingga bangunan hikmat sepanjang lintas — setiap aset kami data, rencanakan, awasi, dan rawat agar transportasi ' +
    'kereta api di wilayah ' + escapeHtml(p.wilayah || 'Sumatera Utara, Aceh & Riau') +
    ' tetap selamat, aman, andal, terintegrasi, dan berkelanjutan.';

  /* ---- Hero ---- */
  var hero =
    '<div class="hero">' +
      '<div class="hero-kiri">' +
        '<span class="hero-pill">' + escapeHtml(p.unit || '') + '</span>' +
        '<h2 class="hero-judul">Balai Teknik Perkeretaapian <span class="teks-terang">Kelas I Medan</span></h2>' +
        '<div class="hero-en">Railway Engineering Office · Class I Medan · North Sumatra, Indonesia</div>' +
        '<p class="hero-tugas"><b>Profil singkat —</b> ' + profilSingkat + '</p>' +
        '<div class="hero-kontak">' +
          kontakBaris('📍', 'Alamat', p.alamat, mapsUrl) +
          kontakBaris('☎️', 'Telepon', p.telepon) +
          kontakBaris('✉️', 'Email', p.email) +
        '</div>' +
        '<div class="hero-aksi">' +
          '<button class="btn-navy" data-act="tab" data-tab="stasiun">🛤️ Lihat Seksi Prasarana</button>' +
          '<button class="btn-putih" data-act="tab" data-tab="buku">📖 Buka Buku Induk</button>' +
          '<button class="btn-putih" data-act="editprofil">✏️ Profil &amp; Ubah Data</button>' +
        '</div>' +
      '</div>' +
      kartuKanan +
    '</div>' +
    '<div class="rel-dekor"></div>';

  /* ---- Seksi Prasarana (4 kategori sesuai menu) ---- */
  var kartuPrasarana = daftarSkema().map(function (sc, i) {
    var x = r.perTab[sc.key];
    return '<button class="kartu-prasarana" data-act="tab" data-tab="' + sc.key + '">' +
      '<span class="kp-no">' + (i + 1) + '</span>' +
      '<span class="kp-ikon">' + sc.ikon + '</span>' +
      '<span class="kp-judul">' + escapeHtml(sc.judul) + '</span>' +
      '<span class="kp-desk">' + escapeHtml(sc.deskripsi) + '</span>' +
      '<span class="kp-fakta"><b>' + x.n + '</b> data · <b>' + x.aktif + '</b> aktif' +
        (x.terlambat ? ' · <b class="telat">' + x.terlambat + '</b> terlambat' : '') + '</span>' +
      '<span class="kp-aksi">Buka daftar →</span>' +
      '</button>';
  }).join('');
  var seksiPrasarana =
    '<div class="seksi"><div class="seksi-kepala"><h2>🛤️ Seksi Prasarana</h2>' +
    '<div class="garis-emas"></div>' +
    '<p>Empat kategori data yang dikelola balai — klik kartu untuk membuka daftarnya. ' +
    'Total <b>' + r.total + ' aset</b> tercatat · <b>' + r.aktif + '</b> aktif · <b>' + r.jumlahLintas + '</b> lintas.</p></div>' +
    '<div class="grid-prasarana">' + kartuPrasarana + '</div>' +
    '<div class="prasarana-aksi">' +
      '<button class="btn btn-ghost btn-kecil" data-act="tab" data-tab="dashboard">📊 Statistik lengkap di Dashboard</button>' +
      '<button class="btn btn-ghost btn-kecil" data-act="tab" data-tab="buku">📖 Buku Induk — 7 bab</button>' +
    '</div></div>';

  /* ---- Tentang & profil singkat ---- */
  var profilBaris = [
    ['Nama Balai', p.nama],
    ['Kelas', 'Kelas I'],
    ['Unit Induk', p.unit],
    ['Alamat', p.alamat],
    ['Telepon', p.telepon],
    ['Email', p.email],
    ['Wilayah Kerja', p.wilayah],
    ['Kepala Balai', p.kepala]
  ];
  var tentang =
    '<div class="seksi"><div class="grid-2">' +
      '<div class="card"><div class="panel-judul"><h3>🏢 Tentang Balai</h3></div>' +
        '<p class="paragraf">Balai Teknik Perkeretaapian Kelas I Medan adalah unit pelaksana teknis pada ' +
        'Direktorat Jenderal Perkeretaapian, Kementerian Perhubungan, yang bertugas menangani aspek teknis ' +
        'prasarana perkeretaapian di wilayah Sumatera Bagian Utara — mulai dari penyiapan data, perencanaan, ' +
        'pengawasan, hingga pemeliharaan.</p>' +
        '<div class="label-kecil">Tugas Pokok</div>' +
        '<p class="paragraf">' + escapeHtml(p.tugas || '-') + '</p>' +
        '<button class="btn btn-ghost btn-kecil" data-act="editprofil">✏️ Ubah Profil Balai</button>' +
      '</div>' +
      '<div class="card"><div class="panel-judul"><h3>📋 Profil Singkat</h3>' +
        '<span class="pil-btp">Company Profile</span></div>' +
        '<dl class="profil-dl">' + profilBaris.map(function (x) {
          return '<dt>' + escapeHtml(x[0]) + '</dt><dd>' + escapeHtml(x[1] || '—') + '</dd>';
        }).join('') + '</dl>' +
      '</div>' +
    '</div></div>';

  /* ---- Visi & Misi ---- */
  var butirMisi = (p.misi || '').split('\n').filter(function (s) { return s.trim(); });
  var visiMisi =
    '<div class="seksi"><div class="grid-2">' +
      '<div class="card card-visi"><div class="panel-judul"><h3>🌟 Visi</h3></div>' +
        '<p class="visi-teks">“' + escapeHtml(p.visi || 'Belum diisi — klik Ubah Profil Balai.') + '”</p></div>' +
      '<div class="card"><div class="panel-judul"><h3>🚀 Misi</h3></div>' +
        '<ol class="daftar-poin">' + butirMisi.map(function (m) {
          return '<li>' + escapeHtml(m) + '</li>';
        }).join('') + '</ol></div>' +
    '</div></div>';

  /* ---- Layanan ---- */
  var layanan = [
    ['📐', 'Perencanaan &amp; Pengkajian Teknis', 'Penyusunan rencana teknis, kajian kelayakan, dan analisis teknis prasarana perkeretaapian.'],
    ['👷', 'Pengawasan Pelaksanaan', 'Pengawasan pekerjaan konstruksi dan pemeliharaan agar sesuai spesifikasi teknis yang ditetapkan.'],
    ['🔧', 'Pemeliharaan Prasarana', 'Perencanaan dan pelaksanaan pemeliharaan jalur, stasiun, perlintasan, dan bangunan sepanjang lintas.'],
    ['🧪', 'Pemeriksaan &amp; Uji Berkala', 'Pemeriksaan kelaikan secara berkala sesuai jadwal untuk menjamin keselamatan operasi.'],
    ['💬', 'Konsultasi Teknis', 'Layanan konsultasi dan bantuan teknis bagi satker, operator, dan pemangku kepentingan perkeretaapian.'],
    ['🗄️', 'Data &amp; Informasi', 'Pengelolaan data prasarana — termasuk Buku Induk Aset Prasarana ini — yang akurat dan terkini.']
  ];
  var seksiLayanan =
    '<div class="seksi"><div class="seksi-kepala"><h2>🛠️ Layanan Kami</h2><div class="garis-emas"></div>' +
    '<p>Layanan teknis yang diberikan Balai Teknik Perkeretaapian Kelas I Medan.</p></div>' +
    '<div class="grid-layanan">' + layanan.map(function (x) {
      return '<div class="layanan"><div class="ly-ikon">' + x[0] + '</div>' +
        '<h4>' + x[1] + '</h4><p>' + x[2] + '</p></div>';
    }).join('') + '</div></div>';

  /* ---- Struktur organisasi ---- */
  var struktur = [
    ['👤', p.kepala || 'Belum diisi', 'Kepala Balai', true],
    ['📐', 'Kepala Seksi Perencanaan &amp; Pengawasan', 'Perencanaan &amp; Pengawasan', false],
    ['👷', 'Kepala Seksi Pelaksanaan', 'Pelaksanaan', false],
    ['🔧', 'Kepala Seksi Pemeliharaan', 'Pemeliharaan', false],
    ['📝', 'Kepala Seksi Tata Usaha', 'Tata Usaha', false]
  ];
  var seksiStruktur =
    '<div class="seksi"><div class="seksi-kepala"><h2>🏛️ Struktur Organisasi</h2>' +
    '<div class="garis-emas"></div><p>Susunan pimpinan dan kepala seksi — menyesuaikan data organisasi terkini.</p></div>' +
    '<div class="struktur">' + struktur.map(function (s) {
      return '<div class="struk' + (s[3] ? ' pimpinan' : '') + '"><div class="st-ikon">' + s[0] + '</div>' +
        '<h4>' + s[1] + '</h4><small>' + s[2] + '</small></div>';
    }).join('') + '</div></div>';

  /* ---- Kontak & CTA ---- */
  var seksiKontak =
    '<div class="seksi"><div class="seksi-kepala"><h2>📬 Hubungi Kami</h2><div class="garis-emas"></div>' +
    '<p>Kantor Balai Teknik Perkeretaapian Kelas I Medan — siap melayani kebutuhan data dan teknis prasarana.</p></div>' +
    '<div class="kontak-grid">' +
      kotakKontak('📍', 'Alamat Kantor', p.alamat) +
      kotakKontak('☎️', 'Telepon', p.telepon) +
      kotakKontak('✉️', 'Email', p.email) +
      kotakKontak('🌐', 'Wilayah Kerja', p.wilayah) +
    '</div>' +
    '<div class="prasarana-aksi">' +
      '<a class="btn btn-ghost btn-kecil" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(alamatLengkap) + '">🗺️ Buka di Google Maps</a>' +
      '<button class="btn btn-ghost btn-kecil" data-act="editprofil">✏️ Ubah Profil Balai</button>' +
    '</div></div>';

  var cta =
    '<div class="cta-pita">' +
      '<div class="cta-teks"><h3>📖 Telusuri Buku Induk Data Prasarana</h3>' +
      '<p>Seluruh aset tercatat lengkap dengan posisi kilometer, kondisi, serta jadwal pemeriksaan, ' +
      'pemeliharaan, dan uji kelayakan — tersusun dalam tujuh bab.</p></div>' +
      '<div class="cta-aksi">' +
        '<button class="btn btn-emas" data-act="tab" data-tab="buku">📖 Buka Buku Induk</button>' +
        '<button class="btn btn-light" data-act="tab" data-tab="dashboard">📊 Dashboard</button>' +
      '</div>' +
    '</div>';

  return hero + seksiPrasarana + tentang + visiMisi + seksiLayanan +
         seksiStruktur + seksiKontak + cta;
}

/* =========================== BERANDA — PORTAL (hero gelap + menu ikon) =========================== */
function htmlBeranda() {
  var tiles = [
    ['stasiun', 'Stasiun', '<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M2 20h20"/>'],
    ['jalur', 'Data Jalan Rel', '<path d="M9 3v18M15 3v18"/><path d="M5 7h14M5 12h14M5 17h14"/>'],
    ['perlintasan', 'Perlintasan', '<path d="M4 8l16 8M20 8L4 16"/><path d="M12 3.5v3.5M12 17v3.5"/>'],
    ['bangunan', 'Bangunan Hikmat', '<path d="M2 17h20"/><path d="M5 17V9M19 17V9"/><path d="M5 12c4-4.5 10-4.5 14 0"/><path d="M12 17v-3.6"/>'],
    ['rawan', 'Daerah Rawan', '<path d="M12 4L2.5 20h19L12 4z"/><path d="M12 10.5v4.4"/><path d="M12 17.5v.4"/>'],
    ['berita', 'Berita & Informasi', '<path d="M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5z"/><path d="M19 9h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-1"/><path d="M8 9h7M8 13h7M8 17h4"/>']
  ];

  var t = STATE.teks;

  return '' +
    '<div class="portal">' +
      '<div class="portal-hero">' +
        '<div class="ph-kiri">' +
          '<h1 class="ph-judul">' + escapeHtml(t.judul1) + '<br>' + escapeHtml(t.judul2) + '</h1>' +
          '<p class="ph-desk">' + escapeHtml(t.uraian) + '</p>' +
          '<p class="ph-en">' + escapeHtml(t.inggris) + '</p>' +
        '</div>' +
        '<div class="ph-kanan">' +
          '<img class="ph-logo" src="aset/logo/logo-btp-medan.png" alt="Logo Balai Teknik Perkeretaapian Kelas I Medan" ' +
          'onerror="(function(el){var u=[\'aset/logo/logo-btp-medan.svg\',\'aset/logo/logo-btp-medan.jpg\'];var n=+(el.dataset.n||0);' +
          'if(n<u.length){el.dataset.n=n+1;el.src=u[n];}else{el.style.display=\'none\';}})(this)">' +
          '<button class="ph-tombol" data-act="tab" data-tab="buku">' + escapeHtml(t.tombol) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="portal-garis"></div>' +
      '<div class="portal-tiles">' +
        tiles.map(function (x) {
          /* Berita bukan menu terpisah — tile ini menggulir ke bagian berita di bawah */
          var aksi = x[0] === 'berita'
            ? 'data-act="scrollke" data-ke="berandaBerita"'
            : 'data-act="tab" data-tab="' + x[0] + '"';
          return '<button class="tile" ' + aksi + '>' +
            '<span class="tile-ikon"><svg viewBox="0 0 24 24" aria-hidden="true">' + x[2] + '</svg></span>' +
            '<span class="tile-teks">' + x[1] + '</span></button>';
        }).join('') +
      '</div>' +
    '</div>' +
    htmlPoster() +
    petaUndang() +
    /* Berita adalah isi halaman Beranda — bukan menu terpisah */
    '<section class="berita-seksi" id="berandaBerita">' + htmlBerita() + '</section>';
}

/* ---- Poster beranda: galeri sliding otomatis ---- */
function htmlPoster() {
  var daftar = (STATE.teks.poster || []).filter(function (p) { return p && p.src; });
  if (!daftar.length) return '';
  var slide = daftar.map(function (p, i) {
    return '<figure class="poster-slide' + (i === 0 ? ' aktif' : '') + '">' +
      '<img src="' + escapeHtml(p.src) + '" alt="' + escapeHtml(p.teks || 'Poster BTP Kelas I Medan') + '" ' +
      'onerror="this.parentElement.classList.add(\'gagal\')">' +
      (p.teks ? '<figcaption>' + escapeHtml(p.teks) + '</figcaption>' : '') +
      '</figure>';
  }).join('');
  var dots = daftar.map(function (p, i) {
    return '<button class="poster-dot' + (i === 0 ? ' aktif' : '') + '" data-act="poster-ke" data-i="' + i + '" ' +
      'aria-label="Poster ke-' + (i + 1) + '"></button>';
  }).join('');
  return '<section class="poster-seksi">' +
    '<div class="poster-kepala">' +
      '<h2>📎 Poster &amp; Peta Jaringan</h2>' +
      '<span class="poster-hint">sliding otomatis — arahkan kursor untuk menjeda</span>' +
    '</div>' +
    '<div class="poster-bungkus" id="posterBungkus">' +
      slide +
      '<button class="poster-nav poster-kiri" data-act="poster" data-arah="-1" aria-label="Poster sebelumnya">‹</button>' +
      '<button class="poster-nav poster-kanan" data-act="poster" data-arah="1" aria-label="Poster berikutnya">›</button>' +
      '<div class="poster-dots">' + dots + '</div>' +
    '</div>' +
  '</section>';
}

var posPoster = { i: 0, slides: null, timer: null, w: null };

function tampilkanPoster(i) {
  var w = posPoster.w;
  if (!w || !posPoster.slides || !posPoster.slides.length) return;
  var n = posPoster.slides.length;
  posPoster.i = ((i % n) + n) % n;
  for (var k = 0; k < n; k++) {
    var s = posPoster.slides[k];
    if (s.classList.contains('gagal')) continue;
    if (k === posPoster.i) s.classList.add('aktif'); else s.classList.remove('aktif');
  }
  var dots = w.querySelectorAll ? w.querySelectorAll('.poster-dot') : [];
  for (var j = 0; j < dots.length; j++) {
    if (j === posPoster.i) dots[j].classList.add('aktif'); else dots[j].classList.remove('aktif');
  }
}

function geserPoster(arah) { tampilkanPoster(posPoster.i + (arah || 0)); }
function kePoster(i) { tampilkanPoster(i || 0); }

function jadwalPoster() {
  if (posPoster.timer) clearInterval(posPoster.timer);
  posPoster.timer = setInterval(function () { geserPoster(1); }, 5500);
}

function setelanPoster() {
  if (posPoster.timer) { clearInterval(posPoster.timer); posPoster.timer = null; }
  var w = document.getElementById('posterBungkus');
  if (!w || !w.querySelectorAll) return;
  var semua = w.querySelectorAll('.poster-slide');
  if (!semua.length) return;
  var sehat = [];
  for (var i = 0; i < semua.length; i++) { if (!semua[i].classList.contains('gagal')) sehat.push(semua[i]); }
  if (!sehat.length) {
    var sek = w.closest ? w.closest('.poster-seksi') : null;
    if (sek && sek.style) sek.style.display = 'none';
    return;
  }
  posPoster.w = w;
  posPoster.slides = sehat;
  tampilkanPoster(0);
  var hemat = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!hemat) jadwalPoster();
  if (w.addEventListener) {
    w.addEventListener('mouseenter', function () {
      if (posPoster.timer) { clearInterval(posPoster.timer); posPoster.timer = null; }
    });
    w.addEventListener('mouseleave', function () {
      if (!posPoster.timer && posPoster.slides) jadwalPoster();
    });
  }
}

/* =========================== BUKU INDUK (daftar isi & bab) =========================== */

var BAB = [
  { id: 'pendahuluan', no: 'I', judul: 'Pendahuluan' },
  { id: 'jalanrel', no: 'II', judul: 'Data Jalan Rel', tab: 'jalur',
    pengantar: 'Bab ini memuat ruas jalur / lintasan kereta api yang ditangani balai, meliputi posisi awal–akhir, ' +
      'panjang ruas, jenis jalur, elektrifikasi, batas kecepatan, kondisi, serta jadwal pemeriksaan, ' +
      'pemeliharaan, dan uji kelayakannya.' },
  { id: 'bangunan', no: 'III', judul: 'Bangunan Hikmat', tab: 'bangunan',
    pengantar: 'Bab ini memuat bangunan sepanjang lintas (bangunan hikmat) sesuai formulir resmi Ditjen ' +
      'Perkeretaapian: wilayah BTP/DADP/DIVRE, lintas/kilometer, nomor jembatan KA (BH), jenis jembatan, ' +
      'bentang, bangunan atas dan bawah, RM, bantalan, serta keterangan — dilengkapi jenis bangunan, ukuran, ' +
      'material, tahun pembangunan, kondisi, dan jadwal pemeriksaannya.' },
  { id: 'stasiun', no: 'IV', judul: 'Stasiun', tab: 'stasiun',
    pengantar: 'Bab ini memuat profil stasiun sepanjang lintas: nama stasiun, letak (kilometer), kode, status, ' +
      'kelas, jumlah jalur, jenis persinyalan, jenis pelayanan, peraga sinyal, wesel, pendeteksi sarana, ' +
      'dan catu daya.' },
  { id: 'fasilitas', no: 'V', judul: 'Fasilitas Operasi (Perlintasan)', tab: 'perlintasan',
    pengantar: 'Bab ini memuat perlintasan sebidang dan tidak sebidang sepanjang lintas sesuai formulir resmi ' +
      'Ditjen Perkeretaapian: resor, lintas, petak jalur, stasiun antara, KM/M, nomor JPL lama dan baru, BTP, ' +
      'DAOP, titik koordinat, status/jaminan, jenis dan kondisi pintu, jumlah trek, nama jalan, klasifikasi ' +
      'serta lebar jalan, perkerasan, lalu lintas, LHR, dan kecelakaan — dilengkapi kondisi serta jadwal ' +
      'pemeriksaan dan pemeliharaannya.' },
  { id: 'kelaikan', no: 'VI', judul: 'Kelaikan Prasarana' },
  { id: 'lampiran', no: 'VII', judul: 'Lampiran' }
];

function htmlBuku() {
  var p = STATE.profil;
  var r = ringkasSemua();
  var d = new Date();
  var diperbarui = d.getDate() + ' ' + NAMA_BULAN[d.getMonth()] + ' ' + d.getFullYear();

  return '<div class="book-layout">' +
    '<aside class="sidebar">' +
      '<div class="sidebar__title">📖 Daftar Isi</div>' +
      '<nav class="nav-buku" id="navBuku"></nav>' +
      '<div class="sidebar__garis"></div>' +
      '<div class="sidebar__aksi">' +
        '<button class="btn btn-ghost btn-kecil" data-act="csv">⬇ Ekspor CSV</button>' +
        '<button class="btn btn-ghost btn-kecil" data-act="cetak">🖨 Cetak</button>' +
        '<button class="btn btn-ghost btn-kecil" data-act="tab" data-tab="dashboard">📊 Dashboard</button>' +
      '</div>' +
    '</aside>' +

    '<div class="book-main">' +
      '<header class="cover">' +
        '<img class="cover__logo" src="aset/logo/logo-btp-medan.png" alt="BTP Medan" ' +
        'onerror="this.onerror=function(){this.onerror=null;this.src=\'aset/logo/logo-btp-medan.svg\';};this.src=\'aset/logo/logo-btp-medan.jpg\';">' +
        '<div class="cover__isi">' +
          '<div class="cover__eyebrow">Buku Induk · Ditjen Perkeretaapian · Kementerian Perhubungan</div>' +
          '<h1 class="cover__judul">Buku Induk Data Prasarana Perkeretaapian</h1>' +
          '<div class="cover__sub">' + escapeHtml(p.nama || 'Balai Teknik Perkeretaapian Kelas I Medan') + '</div>' +
          '<div class="cover__meta">' +
            '<span>📦 ' + r.total + ' aset tercatat</span>' +
            '<span>🗂️ ' + URUT_TAB.length + ' kategori</span>' +
            '<span>🛤️ ' + r.jumlahLintas + ' lintas</span>' +
            '<span>⏰ ' + r.terlambat + ' berkala terlambat</span>' +
            '<span>📅 Diperbarui ' + diperbarui + '</span>' +
          '</div>' +
          '<div class="notice">ℹ️ <span>Seluruh data pada buku ini bersumber dari pengisian pada menu kategori ' +
          '(Stasiun, Perlintasan, Jalur Lintas, Bangunan Hikmat) dan tersimpan di browser / Google Sheets. ' +
          '<b>Klik baris tabel</b> untuk melihat detail lengkap satu per satu aset.</span></div>' +
        '</div>' +
      '</header>' +

      '<div class="cari-buku">' +
        '<input type="search" id="bookSearch" autocomplete="off" ' +
        'placeholder="Cari di bab ini: kode, nama, lintas, KM, jenis…">' +
      '</div>' +
      '<div class="search-status" id="searchStatus" hidden></div>' +

      '<div id="bookContent"></div>' +

      '<footer class="footer-book">' +
        '<div><b>' + escapeHtml(p.nama || 'BALAI TEKNIK PERKERETAAPIAN KELAS I MEDAN') + '</b><br>' +
        escapeHtml(p.alamat || '') + '</div>' +
        '<div>☎️ ' + escapeHtml(p.telepon || '—') + '<br>✉️ ' + escapeHtml(p.email || '—') + '</div>' +
        '<div>Dokumen internal — Buku Induk Aset Prasarana<br>Dapat dicetak &amp; diekspor CSV/Excel</div>' +
      '</footer>' +
    '</div>' +
  '</div>';
}

function isiBuku() {
  var nav = document.getElementById('navBuku');
  var isi = document.getElementById('bookContent');
  if (!nav || !isi) return;

  nav.innerHTML = BAB.map(function (b) {
    var n = b.tab ? STATE.data[b.tab].length : 0;
    return '<button class="nav-bab' + (STATE.bab === b.id ? ' aktif' : '') + '" ' +
      'data-act="bab" data-bab="' + b.id + '">' +
      '<span class="bab-no">' + b.no + '</span>' +
      '<span class="bab-teks">' + b.judul + '</span>' +
      (b.tab ? '<span class="bab-hitung">' + n + '</span>' : '') +
      '</button>';
  }).join('');

  isi.innerHTML = isiBab(STATE.bab);

  var cari = document.getElementById('bookSearch');
  if (cari) cari.value = '';
  var st = document.getElementById('searchStatus');
  if (st) { st.hidden = true; st.innerHTML = ''; }
}

function isiBab(id) {
  if (id === 'kelaikan') return babKelaikan();
  if (id === 'lampiran') return babLampiran();
  var b = BAB.find(function (x) { return x.id === id; });
  if (b && b.tab) return babData(b.tab);
  return babPendahuluan();
}

function tabelBuku(tab) {
  var sc = SCHEMA[tab];
  var arr = STATE.data[tab].slice().sort(function (a, b) {
    return String(a.kode || '').localeCompare(String(b.kode || ''), 'id');
  });

  if (!arr.length) {
    return '<div class="kosong"><span class="ikon">📭</span>' +
      'Belum ada data pada kategori <b>' + escapeHtml(sc.judul) + '</b>. ' +
      'Tambahkan lewat menu <b>' + sc.ikon + ' ' + sc.judul + '</b> atau impor file Excel.</div>';
  }

  var kol = kolomTabel(tab);
  return '<table><thead><tr>' + kol.map(function (k) {
    return '<th>' + escapeHtml(judulKolom(tab, k)) + '</th>';
  }).join('') + '</tr></thead><tbody>' +
  arr.map(function (r) {
    var bk = cekBerkala(r, tab);
    return '<tr class="klik" data-act="detail" data-tab="' + tab + '" data-id="' + r.id + '">' +
      kol.map(function (k) {
        var nilai = nilaiKolom(r, k, bk);
        var cls = (k === 'berkala' && bk.overall.state === 'terlambat') ? ' class="telat"' : '';
        return '<td' + cls + '>' + selHtml(tab, k, nilai) + '</td>';
      }).join('') + '</tr>';
  }).join('') + '</tbody></table>';
}

function babData(tab) {
  var b = BAB.find(function (x) { return x.tab === tab; });
  var sc = SCHEMA[tab];
  var r = ringkasSemua();
  var x = r.perTab[tab];
  var baikTab = STATE.data[tab].filter(function (a) { return a.kondisi === 'Baik'; }).length;

  return '<h2 class="bab-judul">Bab ' + b.no + ' — ' + escapeHtml(b.judul) + '</h2>' +
    '<div class="kar"><p class="paragraf">' + escapeHtml(b.pengantar) + '</p>' +
      '<div class="chips">' +
        '<span class="chip">📦 ' + x.n + ' data</span>' +
        '<span class="chip">✅ ' + x.aktif + ' aktif</span>' +
        (fieldOf(tab, 'kondisi') ? '<span class="chip">🔧 ' + baikTab + ' kondisi baik</span>' : '') +
        (fieldOf(tab, 'periksa') ? '<span class="chip">⏰ ' + x.terlambat + ' berkala terlambat</span>' : '') +
      '</div>' +
      '<p class="catatan-bab">Klik salah satu baris tabel untuk membuka detail lengkap aset ' +
      '(termasuk riwayat pemeriksaan, pemeliharaan, dan uji berkala).</p>' +
    '</div>' +
    '<div class="tabel-bungkus" style="max-height:none">' + tabelBuku(tab) + '</div>' +
    '<p class="catatan-bab">Sumber: pengisian pada menu ' + sc.ikon + ' ' + esc(sc.judul) +
    ' · Kode awal ' + esc(sc.prefix) + '-xxx · diperbarui otomatis setiap kali data diubah.</p>';
}

function esc(v) { return escapeHtml(v); }

function posisiKM(tab, r) {
  if (tab === 'jalur') {
    var s = [r.kmAwal, r.kmAkhir].filter(Boolean).join(' – ');
    return s || '-';
  }
  return r.km || '-';
}

function babKelaikan() {
  var r = ringkasSemua();
  var daftar = [];
  URUT_TAB.forEach(function (t) {
    STATE.data[t].forEach(function (a) { daftar.push({ tab: t, a: a }); });
  });
  daftar.sort(function (x, y) {
    var ix = URUT_TAB.indexOf(x.tab) - URUT_TAB.indexOf(y.tab);
    if (ix) return ix;
    return String(x.a.kode || '').localeCompare(String(y.a.kode || ''), 'id');
  });

  var baris = daftar.length ? daftar.map(function (o) {
    var a = o.a;
    var bk = cekBerkala(a, o.tab);
    var sc = SCHEMA[o.tab];
    return '<tr class="klik" data-act="detail" data-tab="' + o.tab + '" data-id="' + a.id + '">' +
      '<td>' + sc.ikon + ' ' + esc(sc.judul) + '</td>' +
      '<td><span class="kode">' + esc(a.kode || '-') + '</span></td>' +
      '<td><span class="nm">' + esc(a.nama || '-') + '</span></td>' +
      '<td>' + esc(a.lintas || '-') + '</td>' +
      '<td>' + esc(posisiKM(o.tab, a)) + '</td>' +
      '<td>' + badgeKondisi(a.kondisi) + '</td>' +
      '<td>' + esc(fmtTanggal(a.periksa)) + '</td>' +
      '<td>' + esc(fmtTanggal(a.rawat)) + '</td>' +
      '<td>' + esc(fmtTanggal(a.uji)) + '</td>' +
      '<td' + (bk.overall.state === 'terlambat' ? ' class="telat"' : '') + '>' + badgeBerkala(bk.overall) + '</td>' +
      '<td>' + badgeStatus(a.status) + '</td>' +
      '</tr>';
  }).join('') :
    '<tr><td colspan="11"><div class="kosong"><span class="ikon">📭</span>Belum ada data aset untuk dinilai kelaakannya.</div></td></tr>';

  return '<h2 class="bab-judul">Bab VI — Kelaikan Prasarana</h2>' +
    '<div class="kar"><p class="paragraf">Bab ini menyajikan penilaian kelaikan seluruh aset secara ' +
    '<b>tepat waktu</b>: apakah pemeriksaan, pemeliharaan, dan uji kelayakan terakhir masih sesuai dengan ' +
    'periode yang ditentukan, terlambat, atau belum lengkap. Status dihitung otomatis oleh sistem berdasarkan ' +
    'tanggal terakhir masing-masing kegiatan.</p>' +
    '<div class="kotak-angka-grid"' + (r.netral ? ' style="grid-template-columns:repeat(5,1fr)"' : '') + '>' +
      kotakAngka('✅', 'Sesuai Jadwal', r.sesuai) +
      kotakAngka('⏰', 'Terlambat', r.terlambat) +
      kotakAngka('⏸️', 'Belum / Belum Lengkap', r.belum) +
      (r.netral ? kotakAngka('➖', 'Tidak Berlaku', r.netral) : '') +
      kotakAngka('📦', 'Total Aset', r.total) +
    '</div></div>' +
    '<div class="tabel-bungkus" style="max-height:none"><table><thead><tr>' +
      '<th>Kategori</th><th>Kode</th><th>Nama</th><th>Lintas</th><th>Posisi KM</th><th>Kondisi</th>' +
      '<th>Pemeriksaan</th><th>Pemeliharaan</th><th>Uji</th><th>Kesesuaian Berkala</th><th>Status</th>' +
      '</tr></thead><tbody>' + baris + '</tbody></table></div>' +
    '<p class="catatan-bab">Baris dengan kesesuaian <b>Terlambat</b> ditandai merah — segera lakukan ' +
    'pemeriksaan/pemeliharaan terkait. Klik baris untuk detail lengkap aset.</p>';
}

function babLampiran() {
  var p = STATE.profil;
  var r = ringkasSemua();

  /* Lampiran A — rekap per kategori */
  var rekA = '<div class="kar"><h4>Lampiran A — Rekapitulasi Aset per Kategori</h4>' +
    '<div class="tabel-bungkus" style="max-height:none"><table><thead><tr>' +
    '<th>Kategori</th><th>Jumlah</th><th>Aktif</th><th>Terlambat Berkala</th></tr></thead><tbody>' +
    daftarSkema().map(function (sc) {
      var x = r.perTab[sc.key];
      return '<tr><td>' + sc.ikon + ' ' + esc(sc.judul) + '</td><td><b>' + x.n + '</b></td>' +
        '<td>' + x.aktif + '</td><td>' + x.terlambat + '</td></tr>';
    }).join('') +
    '<tr style="background:var(--emas-bg)"><td><b>TOTAL</b></td><td><b>' + r.total + '</b></td>' +
    '<td><b>' + r.aktif + '</b></td><td><b>' + r.terlambat + '</b></td></tr>' +
    '</tbody></table></div></div>';

  /* Lampiran B — rekap per kondisi */
  var rekB = '<div class="kar"><h4>Lampiran B — Rekapitulasi Aset per Kondisi</h4>' +
    '<div class="tabel-bungkus" style="max-height:none"><table><thead><tr>' +
    '<th>Kondisi</th><th>Jumlah</th><th>Persentase</th></tr></thead><tbody>' +
    KONDISI.map(function (k) {
      var n = r.kondisi[k];
      var pct = r.total ? Math.round(n / r.total * 100) : 0;
      return '<tr><td>' + badgeKondisi(k) + '</td><td>' + n + '</td><td>' + pct + '%</td></tr>';
    }).join('') +
    '<tr style="background:var(--emas-bg)"><td><b>TOTAL</b></td><td><b>' + r.total + '</b></td><td><b>100%</b></td></tr>' +
    '</tbody></table></div></div>';

  /* Lampiran C — daftar lintas */
  var perLintas = {};
  URUT_TAB.forEach(function (t) {
    STATE.data[t].forEach(function (a) {
      var L = a.lintas || '(belum ditentukan)';
      if (!perLintas[L]) perLintas[L] = { n: 0, kat: {} };
      perLintas[L].n++;
      perLintas[L].kat[SCHEMA[t].judul] = 1;
    });
  });
  var namaLintas = Object.keys(perLintas).sort(function (x, y) { return x.localeCompare(y, 'id'); });
  var rekC = '<div class="kar"><h4>Lampiran C — Daftar Lintas &amp; Sebaran Aset</h4>' +
    (namaLintas.length ?
    '<div class="tabel-bungkus" style="max-height:none"><table><thead><tr>' +
    '<th>No.</th><th>Nama Lintas</th><th>Jumlah Aset</th><th>Kategori Tercatat</th></tr></thead><tbody>' +
    namaLintas.map(function (L, i) {
      var kat = Object.keys(perLintas[L].kat).join(', ');
      return '<tr><td>' + (i + 1) + '</td><td><span class="nm">' + esc(L) + '</span></td>' +
        '<td>' + perLintas[L].n + '</td><td>' + esc(kat) + '</td></tr>';
    }).join('') + '</tbody></table></div>' :
    '<p class="paragraf">Belum ada data lintas.</p>') + '</div>';

  /* Lampiran D — informasi balai */
  var barisProfil = [
    ['Nama Balai', p.nama], ['Unit Induk', p.unit], ['Alamat', p.alamat],
    ['Telepon', p.telepon], ['Email', p.email], ['Wilayah Kerja', p.wilayah],
    ['Kepala Balai', p.kepala], ['Tugas Pokok', p.tugas]
  ];
  var rekD = '<div class="kar"><h4>Lampiran D — Informasi Balai</h4><dl class="istilah">' +
    barisProfil.map(function (x) {
      return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1] || '—') + '</dd>';
    }).join('') + '</dl></div>';

  /* Lampiran E — keterangan status */
  var rekE = '<div class="kar"><h4>Lampiran E — Keterangan &amp; Legenda Status</h4>' +
    '<div class="grid-kutip">' +
      '<div class="kutip"><b>✅ Sesuai</b><br>Pemeriksaan/pemeliharaan/uji terakhir masih dalam periode yang ditentukan.</div>' +
      '<div class="kutip"><b>⏰ Terlambat</b><br>Satu atau lebih kegiatan berkala sudah melewati batas waktu — perlu tindakan.</div>' +
      '<div class="kutip"><b>⏸️ Belum / Belum Lengkap</b><br>Tanggal kegiatan belum diisi atau data belum lengkap.</div>' +
      '<div class="kutip"><b>🗂️ Kondisi</b><br>Baik · Sedang · Rusak Ringan · Rusak Berat · Rusak Total.</div>' +
    '</div></div>';

  return '<h2 class="bab-judul">Bab VII — Lampiran</h2>' +
    '<div class="kar"><p class="paragraf">Lampiran berisi rekapitulasi pendukung Buku Induk: ' +
    'rekap per kategori, rekap per kondisi, sebaran per lintas, informasi balai, dan keterangan status.</p></div>' +
    rekA + rekB + rekC + rekD + rekE;
}

function babPendahuluan() {
  var p = STATE.profil;
  var r = ringkasSemua();

  var ruangLingkup = daftarSkema().map(function (sc) {
    return '<li><b>' + sc.ikon + ' ' + esc(sc.judul) + '</b> — ' + esc(sc.deskripsi) +
      ' <span class="badge netral">' + STATE.data[sc.key].length + ' data</span></li>';
  }).join('');

  var dasar = [
    ['UU No. 23 Tahun 2007', 'Undang-Undang tentang Perkeretaapian — dasar penyelenggaraan prasarana dan sarana perkeretaapian nasional.'],
    ['PP No. 56 Tahun 2009 jo. PP No. 6 Tahun 2017', 'Penyelenggaraan Prasarana dan Sarana Perkeretaapian beserta perubahannya.'],
    ['Permenhub No. 60 Tahun 2012', 'Peraturan Menteri Perhubungan tentang Penyelenggaraan Prasarana Perkeretaapian.'],
    ['Permenhub No. 36 Tahun 2022', 'Peraturan Menteri Perhubungan terkait penyelenggaraan perkeretaapian (salah satunya aspek teknis prasarana).'],
    ['Permenhub No. 27 Tahun 2024', 'Peraturan Menteri Perhubungan terbaru yang mengatur penyelenggaraan perkeretaapian.'],
    ['SPM & Spesifikasi Teknis DJKA', 'Standar pelayanan minimal, standar, spesifikasi, dan prosedur teknis pemeriksaan, pemeliharaan, dan uji kelaikan Ditjen Perkeretaapian.']
  ];
  var kotakDasar = dasar.map(function (d) {
    return '<div class="kutip"><b>' + esc(d[0]) + '</b><br>' + esc(d[1]) + '</div>';
  }).join('');

  var istilah = [
    ['Lintas', 'Jalur perkeretaapian tertentu yang menghubungkan dua daerah atau kota (misalnya Lintas Medan–Belawan).'],
    ['Ruas', 'Bagian jalur dengan batas kilometer awal dan akhir yang menjadi satuan pengelolaan.'],
    ['Kilometer (KM)', 'Posisi sepanjang jalur, ditulis dalam format KM xx+xxx (contoh: KM 12+400).'],
    ['Perlintasan Sebidang', 'Perlintasan antara jalur kereta api dengan jalan yang berada pada permukaan yang sama.'],
    ['Bangunan Hikmat', 'Bangunan di sepanjang lintas seperti jembatan, terowongan, gorong-gorong, dan dinding penahan.'],
    ['Pemeriksaan Berkala', 'Kegiatan memeriksa kondisi prasarana sesuai jadwal untuk memastikan kelaikan.'],
    ['Kelaikan', 'Syarat terpenuhinya prasarana untuk dioperasikan secara aman dan layak.'],
    ['Kesesuaian Berkala', 'Status perbandingan tanggal kegiatan terakhir dengan periode yang ditentukan: Sesuai / Terlambat / Belum.']
  ];

  return '<h2 class="bab-judul">Bab I — Pendahuluan</h2>' +

    '<div class="kar"><h4>1.1 Latar Belakang</h4>' +
    '<p class="paragraf">Prasarana perkeretaapian merupakan aset strategis negara yang menuntut pengelolaan ' +
    'secara tertib, akuntabel, dan berkelanjutan. Kegiatan operasi yang aman dan andal sangat bergantung pada ' +
    'kondisi jalur, stasiun, perlintasan, dan bangunan sepanjang lintas yang senantiasa terpelihara.</p>' +
    '<p class="paragraf"><b>Buku Induk Data Prasarana Perkeretaapian</b> ini disusun sebagai dokumen resmi ' +
    'pencatatan aset prasarana yang ditangani ' + esc(p.nama || 'Balai Teknik Perkeretaapian Kelas I Medan') +
    ' di wilayah ' + esc(p.wilayah || 'Sumatera Bagian Utara') + '. Setiap aset tercatat lengkap dengan ' +
    'identitas, posisi kilometer, kondisi, serta jadwal pemeriksaan, pemeliharaan, dan uji kelayakannya, ' +
    'sehingga dapat digunakan sebagai acuan pengambilan keputusan teknis.</p></div>' +

    '<div class="kar"><h4>1.2 Maksud dan Tujuan</h4><ol class="daftar-poin">' +
    '<li>Menyediakan data induk aset prasarana perkeretaapian yang lengkap, terpadu, dan mudah diperbarui.</li>' +
    '<li>Mendukung perencanaan pemeliharaan dan penanganan prasarana secara tepat waktu.</li>' +
    '<li>Memantau kondisi dan kelaikan seluruh aset secara berkala melalui status otomatis.</li>' +
    '<li>Menjadi rujukan pelaporan teknis balai kepada Ditjen Perkeretaapian dan pemangku kepentingan.</li>' +
    '<li>Mendukung pengambilan keputusan berbasis data untuk keselamatan dan keandalan operasi.</li>' +
    '</ol></div>' +

    '<div class="kar"><h4>1.3 Ruang Lingkup</h4>' +
    '<p class="paragraf">Ruang lingkup buku ini mencakup empat kategori utama dengan total ' +
    '<b>' + r.total + ' aset</b> tercatat:</p>' +
    '<ol class="daftar-poin">' + ruangLingkup + '</ol></div>' +

    '<div class="kar"><h4>1.4 Dasar Penyusunan</h4><div class="grid-kutip">' + kotakDasar + '</div></div>' +

    '<div class="kar"><h4>1.5 Istilah</h4><dl class="istilah">' +
    istilah.map(function (i) { return '<dt>' + esc(i[0]) + '</dt><dd>' + esc(i[1]) + '</dd>'; }).join('') +
    '</dl></div>' +

    '<div class="kar"><h4>1.6 Cara Menggunakan Buku Ini</h4><ol class="daftar-poin">' +
    '<li>Pilih bab pada <b>Daftar Isi</b> di sebelah kiri — bab data memuat tabel aset per kategori.</li>' +
    '<li>Gunakan <b>kotak pencarian</b> di atas konten untuk mencari kode, nama, lintas, atau KM dalam bab aktif.</li>' +
    '<li><b>Klik baris tabel</b> untuk membuka detail satu per satu aset beserta panel pemeriksaan berkala.</li>' +
    '<li>Tambah, ubah, atau hapus data lewat menu kategori (Stasiun, Perlintasan, Jalur Lintas, Bangunan Hikmat).</li>' +
    '<li>Gunakan <b>Ekspor/Impor Excel</b> untuk berbagi data, dan <b>Ekspor CSV</b> / <b>Cetak</b> untuk bab aktif.</li>' +
    '<li>Sambungkan ke <b>Google Sheets</b> pada menu ⚙ Pengaturan agar data tersimpan bersama tim.</li>' +
    '</ol></div>';
}

function cariBuku(teks) {
  var isi = document.getElementById('bookContent');
  var st = document.getElementById('searchStatus');
  if (!isi) return;
  var q = String(teks || '').trim().toLowerCase();
  var baris = isi.querySelectorAll('tr[data-act="detail"]');
  var cocok = 0;
  Array.prototype.forEach.call(baris, function (tr) {
    var ok = !q || tr.textContent.toLowerCase().indexOf(q) >= 0;
    tr.hidden = !ok;
    if (q && ok) cocok++;
  });
  if (!st) return;
  if (!q) { st.hidden = true; st.innerHTML = ''; return; }
  st.hidden = false;
  st.innerHTML = '🔍 Kata kunci <b>' + escapeHtml(teks) + '</b> — <b>' + cocok + '</b> baris cocok' +
    (cocok === 0 ? ' di bab ini. Coba pindah bab pada Daftar Isi.' : ' · klik baris untuk membuka detail');
}

function eksporCSV() {
  var tabel = document.querySelector('#bookContent table');
  if (!tabel) { toast('Bab ini tidak memiliki tabel untuk diekspor', 'gagal'); return; }
  var baris = Array.prototype.filter.call(tabel.querySelectorAll('tr'), function (tr) { return !tr.hidden; });
  var csv = baris.map(function (tr) {
    return Array.prototype.map.call(tr.children, function (td) {
      return '"' + td.textContent.replace(/\s+/g, ' ').trim().replace(/"/g, '""') + '"';
    }).join(';');
  }).join('\r\n');
  var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'buku-induk-' + STATE.bab + '.csv';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('CSV bab ini terunduh ✓', 'sukses');
}

/* =========================== PROFIL BALAI (modal) =========================== */

function bukaProfil() {
  var p = STATE.profil;
  function f(k, label) {
    return '<div class="field"><label>' + label + '</label>' +
      '<input type="text" name="' + k + '" value="' + escapeHtml(p[k] || '') + '"></div>';
  }
  bukaModal(
    '<div class="modal-kepalan"><div>' +
    '<h3>👤 Profil &amp; Ubah Data Balai</h3>' +
    '<div class="sub">Data ditampilkan pada halaman Beranda, Dashboard, dan Buku Induk — tersimpan di browser ini</div>' +
    '</div><button class="tutup" data-act="tutup">✕</button></div>' +

    '<div class="modal-badan"><div class="form-grup dua">' +
      f('nama', 'Nama Balai') +
      f('unit', 'Unit / Induk Organisasi') +
      '<div class="field lebar"><label>Alamat</label>' +
        '<input type="text" name="alamat" value="' + escapeHtml(p.alamat || '') + '"></div>' +
      f('telepon', 'Telepon') +
      f('email', 'Email') +
      f('wilayah', 'Wilayah Kerja') +
      f('kepala', 'Kepala Balai') +
      '<div class="field lebar"><label>Tugas Pokok</label>' +
        '<textarea name="tugas" rows="3">' + escapeHtml(p.tugas || '') + '</textarea></div>' +
      '<div class="field lebar"><label>Visi</label>' +
        '<textarea name="visi" rows="3">' + escapeHtml(p.visi || '') + '</textarea></div>' +
      '<div class="field lebar"><label>Misi <span style="font-weight:400;color:#5d6b7a">(satu butir per baris)</span></label>' +
        '<textarea name="misi" rows="5">' + escapeHtml(p.misi || '') + '</textarea></div>' +
    '</div></div>' +

    '<div class="modal-kaki">' +
      '<button class="btn btn-ghost" data-act="tutup">Batal</button>' +
      '<button class="btn" data-act="simpanprofil">💾 Simpan Profil</button>' +
    '</div>'
  );
}

function simpanProfil() {
  var isi = document.getElementById('modalIsi');
  if (!isi) return;
  ['nama', 'unit', 'alamat', 'telepon', 'email', 'wilayah', 'kepala', 'tugas', 'visi', 'misi'].forEach(function (k) {
    var el = isi.querySelector('[name="' + k + '"]');
    if (el) STATE.profil[k] = el.value.trim();
  });
  simpanLokal();
  tutupModal();
  render();
  toast('Profil balai disimpan ✓', 'sukses');
}

/* =========================== HALAMAN TAB =========================== */

function fieldOf(tab, k) {
  var f = SCHEMA[tab].fields.find(function (x) { return x.k === k; });
  return f || null;
}

/* ---------- Dasbor ringkas tiap menu (dipasang di atas tabel) ---------- */

function angkaRingkas(n) {
  var x = Number(n) || 0;
  return String(Math.round(x * 100) / 100).replace('.', ',');
}

function hitungDasborTab(tab) {
  var data = STATE.data[tab] || [];
  var h = {
    total: data.length,
    status: {}, kondisi: {},
    statusKosong: 0, kondisiKosong: 0,
    adaBerkala: !!fieldOf(tab, 'periksa'),
    berkala: { sesuai: 0, terlambat: 0, belum: 0, netral: 0 },
    aktif: 0, nonaktif: 0, baik: 0, perhatian: 0
  };
  STATUS_UMUM.forEach(function (s) { h.status[s] = 0; });
  KONDISI.forEach(function (k) { h.kondisi[k] = 0; });
  data.forEach(function (r) {
    var s = String(nilaiTampil(r, 'status') === undefined || nilaiTampil(r, 'status') === null ? '' : nilaiTampil(r, 'status')).trim();
    if (h.status[s] !== undefined) h.status[s]++; else h.statusKosong++;
    var k = String(nilaiTampil(r, 'kondisi') === undefined || nilaiTampil(r, 'kondisi') === null ? '' : nilaiTampil(r, 'kondisi')).trim();
    if (h.kondisi[k] !== undefined) h.kondisi[k]++; else h.kondisiKosong++;
    if (h.adaBerkala) {
      var bs = cekBerkala(r, tab).overall.state;
      if (h.berkala[bs] === undefined) bs = 'netral';
      h.berkala[bs]++;
    }
  });
  h.aktif = h.status['Aktif'];
  h.nonaktif = h.total - h.aktif - h.statusKosong;
  h.baik = h.kondisi['Baik'];
  h.perhatian = h.total - h.baik - h.kondisiKosong;
  return h;
}

function hitungJumlahField(tab, k) {
  var n = 0;
  (STATE.data[tab] || []).forEach(function (r) {
    var v = nilaiTampil(r, k);
    v = parseFloat(String(v === undefined || v === null ? '' : v).replace(',', '.'));
    if (!isNaN(v)) n += v;
  });
  return n;
}

function hitungNilaiUnik(tab, k) {
  var ada = {};
  (STATE.data[tab] || []).forEach(function (r) {
    var v = String(nilaiTampil(r, k) === undefined || nilaiTampil(r, k) === null ? '' : nilaiTampil(r, k)).trim();
    if (v) ada[v] = 1;
  });
  return Object.keys(ada).length;
}

function hitungKategoriField(tab, k) {
  var hit = {};
  (STATE.data[tab] || []).forEach(function (r) {
    var v = String(nilaiTampil(r, k) === undefined || nilaiTampil(r, k) === null ? '' : nilaiTampil(r, k)).trim();
    if (!v) return;
    hit[v] = (hit[v] || 0) + 1;
  });
  return Object.keys(hit).map(function (v) { return { nama: v, nilai: hit[v] }; })
    .sort(function (a, b) { return b.nilai - a.nilai || a.nama.localeCompare(b.nama, 'id'); });
}

function ringkasKategori(tab, k, maks) {
  var arr = hitungKategoriField(tab, k);
  if (!arr.length) return '';
  var tampil = arr.slice(0, maks).map(function (x) { return x.nama + ' ' + x.nilai; });
  if (arr.length > maks) tampil.push('+' + (arr.length - maks) + ' lain');
  return tampil.join(' · ');
}

function infoDasborTab(tab) {
  var info = [];
  if (tab === 'stasiun') {
    info.push(['Total jalur', angkaRingkas(hitungJumlahField(tab, 'jumlahJalur'))]);
    info.push(['Total peron', angkaRingkas(hitungJumlahField(tab, 'peron'))]);
    var kelas = ringkasKategori(tab, 'kelas', 2); if (kelas) info.push(['Kelas', kelas]);
    var layan = ringkasKategori(tab, 'pelayanan', 2); if (layan) info.push(['Pelayanan', layan]);
  } else if (tab === 'jalur') {
    info.push(['Panjang total', angkaRingkas(hitungJumlahField(tab, 'panjang')) + ' km']);
    var jns = ringkasKategori(tab, 'jenis', 2); if (jns) info.push(['Jenis jalur', jns]);
    var elek = ringkasKategori(tab, 'elektrifikasi', 1); if (elek) info.push(['Elektrifikasi', elek]);
    var lnt = hitungNilaiUnik(tab, 'lintas'); if (lnt) info.push(['Lintas', lnt]);
  } else if (tab === 'perlintasan') {
    var pj = ringkasKategori(tab, 'jenis', 2); if (pj) info.push(['Jenis', pj]);
    var ps = ringkasKategori(tab, 'sifat', 2); if (ps) info.push(['Status JPL', ps]);
    info.push(['Total kecelakaan', angkaRingkas(hitungJumlahField(tab, 'jumlahKecelakaan'))]);
    var pl = hitungNilaiUnik(tab, 'lintas'); if (pl) info.push(['Lintas', pl]);
  } else if (tab === 'bangunan') {
    var bj = ringkasKategori(tab, 'jenis', 3); if (bj) info.push(['Jenis bangunan', bj]);
    info.push(['Total bentang', angkaRingkas(hitungJumlahField(tab, 'bentangKe'))]);
    var bl = hitungNilaiUnik(tab, 'lintas'); if (bl) info.push(['Lintas', bl]);
  } else if (tab === 'rawan') {
    var rt = ringkasKategori(tab, 'tingkat', 3); if (rt) info.push(['Tingkat', rt]);
    var rj = ringkasKategori(tab, 'jenis', 3); if (rj) info.push(['Jenis', rj]);
    var rl = hitungNilaiUnik(tab, 'lintas'); if (rl) info.push(['Lintas', rl]);
  }
  return info;
}

function barisSebar(judul, total, entri) {
  var terisi = entri.filter(function (x) { return x[1] > 0; });
  var segs = terisi.map(function (x) {
    return '<span class="dsebar-seg" style="width:' + (total ? (x[1] / total * 100).toFixed(2) : 0) +
      '%;background:' + x[2] + '" title="' + escapeHtml(x[0] + ': ' + x[1]) + '"></span>';
  }).join('');
  var leg = entri.map(function (x) {
    return '<span><i style="background:' + x[2] + '"></i>' + escapeHtml(x[0]) + ' <b>' + x[1] + '</b></span>';
  }).join('');
  return '<div class="dsebar"><div class="dsebar-judul"><span>' + escapeHtml(judul) + '</span><span>' + total + ' aset</span></div>' +
    '<div class="dsebar-track">' + (segs || '<span class="dsebar-seg" style="width:100%;background:#e8eef5"></span>') + '</div>' +
    '<div class="dsebar-legenda">' + leg + '</div></div>';
}

function dasborTab(tab) {
  var sc = SCHEMA[tab];
  var h = hitungDasborTab(tab);
  var f = STATE.filter[tab] || {};
  var adaFilter = !!(f.status || f.kondisi || f.berkala || f.jenis || f.lintas || f.stasiun || f.km);

  function persen(n) { return h.total ? Math.round(n / h.total * 100) + '%' : '0%'; }
  function kartu(akt, cls, ikon, label, angka, kaki, attr) {
    return '<button type="button" class="dstat ' + cls + (akt ? ' aktif' : '') + '" ' + attr + '>' +
      '<span class="dstat-label">' + ikon + ' ' + escapeHtml(label) + '</span>' +
      '<span class="dstat-angka">' + angka + '</span>' +
      '<span class="dstat-kaki">' + escapeHtml(kaki) + '</span></button>';
  }

  var kpi = '';
  kpi += kartu(!adaFilter, 'biru', '📦', 'Total Aset', h.total, 'semua data', 'data-act="dasbor-reset"');
  kpi += kartu(f.status === 'Aktif', 'hijau', '✅', 'Aktif', h.aktif, persen(h.aktif) + ' dari total', 'data-act="dasbor-filter" data-f="status" data-v="Aktif"');
  kpi += kartu(f.status === '~nonaktif', 'merah', '⛔', 'Tidak Aktif', h.nonaktif, persen(h.nonaktif) + ' dari total', 'data-act="dasbor-filter" data-f="status" data-v="~nonaktif"');
  kpi += kartu(f.kondisi === 'Baik', 'hijau', '🔧', 'Kondisi Baik', h.baik, persen(h.baik) + ' dari total', 'data-act="dasbor-filter" data-f="kondisi" data-v="Baik"');
  kpi += kartu(f.kondisi === '~perhatian', 'kuning', '⚠️', 'Perlu Perhatian', h.perhatian, 'sedang / rusak', 'data-act="dasbor-filter" data-f="kondisi" data-v="~perhatian"');
  if (h.adaBerkala) {
    kpi += kartu(f.berkala === 'Sesuai Berkala', 'hijau', '📅', 'Sesuai Berkala', h.berkala.sesuai, persen(h.berkala.sesuai) + ' dari total', 'data-act="dasbor-filter" data-f="berkala" data-v="Sesuai Berkala"');
    kpi += kartu(f.berkala === 'Terlambat', 'merah', '⏰', 'Terlambat Berkala', h.berkala.terlambat, persen(h.berkala.terlambat) + ' dari total', 'data-act="dasbor-filter" data-f="berkala" data-v="Terlambat"');
  }

  var sebar = '';
  sebar += barisSebar('Status Penggunaan', h.total, [
    ['Aktif', h.aktif, '#16a34a'],
    ['Tidak Aktif', h.status['Tidak Aktif'], '#dc2626'],
    ['Cadangan', h.status['Cadangan'], '#f59e0b'],
    ['Dinonaktifkan', h.status['Dinonaktifkan'], '#64748b'],
    ['Tanpa status', h.statusKosong, '#cbd5e1']
  ]);
  sebar += barisSebar('Kondisi', h.total, [
    ['Baik', h.kondisi['Baik'], '#16a34a'],
    ['Sedang', h.kondisi['Sedang'], '#f59e0b'],
    ['Rusak Ringan', h.kondisi['Rusak Ringan'], '#fb923c'],
    ['Rusak Berat', h.kondisi['Rusak Berat'], '#dc2626'],
    ['Rusak Total', h.kondisi['Rusak Total'], '#7f1d1d'],
    ['Tanpa data', h.kondisiKosong, '#cbd5e1']
  ]);
  if (h.adaBerkala) {
    sebar += barisSebar('Kepatuhan Berkala', h.total, [
      ['Sesuai', h.berkala.sesuai, '#16a34a'],
      ['Terlambat', h.berkala.terlambat, '#dc2626'],
      ['Belum / Lengkapi', h.berkala.belum, '#f59e0b'],
      ['Netral', h.berkala.netral, '#94a3b8']
    ]);
  }

  var info = infoDasborTab(tab).map(function (x) {
    return '<span class="dinfo">' + escapeHtml(x[0]) + ': <b>' + escapeHtml(String(x[1])) + '</b></span>';
  }).join('');

  return '<section class="dasbor-tab" aria-label="Dasbor ' + escapeHtml(sc.judul) + '">' +
    '<div class="dasbor-atas">' +
      '<div><div class="dasbor-eyebrow">📊 Dasbor ' + escapeHtml(sc.judul) + '</div>' +
      '<div class="dasbor-sub">Ringkasan status &amp; kondisi aset — klik kartu untuk menyaring tabel di bawah.</div></div>' +
      (adaFilter ? '<button type="button" class="dasbor-reset" data-act="dasbor-reset">↺ Hapus filter</button>' : '') +
    '</div>' +
    '<div class="dasbor-kpi">' + kpi + '</div>' +
    '<div class="dasbor-sebar">' + sebar + '</div>' +
    (info ? '<div class="dasbor-info">' + info + '</div>' : '') +
  '</section>';
}

function htmlTab(tab) {
  var sc = SCHEMA[tab];
  var f = STATE.filter[tab];

  return '' +
    '<div class="judul-halaman"><h2>' + sc.ikon + ' ' + sc.judul + '</h2></div>' +
    dasborTab(tab) +

    '<div class="toolbar">' +
    '<div class="cari"><input type="search" id="cariInput" placeholder="Cari aset…" value="' + escapeHtml(f.q) + '"></div>' +
    '<div class="spacer"></div>' +
    '<button class="btn" data-act="tambah" data-tab="' + tab + '">＋ Tambah</button>' +
    '</div>' +

    '<div class="info-jumlah" id="infoJumlah"></div>' +

    '<div class="tabel-bungkus"><table><thead><tr>' +
    kolomTabel(tab).map(function (k) {
      var judul = judulKolom(tab, k);
      var sort = STATE.sort[tab];
      var panah = sort.k === k ? (sort.dir === 1 ? ' ▲' : ' ▼') : '';
      return '<th data-act="sort" data-k="' + k + '" style="cursor:pointer" title="Urutkan">' + escapeHtml(judul) + panah + '</th>';
    }).join('') +
    '<th style="text-align:right">Aksi</th>' +
    '</tr></thead><tbody id="tbodyAset"></tbody></table></div>';
}

function uniq(a) {
  return Array.from(new Set(a)).sort(function (x, y) { return String(x).localeCompare(String(y), 'id'); });
}

function dataTerfilter(tab) {
  var f = STATE.filter[tab];
  var arr = STATE.data[tab].slice();
  if (f.q) {
    var q = f.q.toLowerCase();
    arr = arr.filter(function (r) {
      return Object.keys(r).some(function (k) {
        if (k === '_x') {   /* kolom tambahan Spreadsheet — ikut dicari */
          return !!(r._x && Object.keys(r._x).some(function (x) {
            return String(r._x[x] === undefined ? '' : r._x[x]).toLowerCase().indexOf(q) >= 0;
          }));
        }
        if (k === '_auto' || (r._auto && r._auto[k])) return false; /* nilai turunan web bukan isi sheet */
        return String(r[k] === undefined ? '' : r[k]).toLowerCase().indexOf(q) >= 0;
      });
    });
  }
  if (f.lintas && fieldOf(tab, 'lintas')) arr = arr.filter(function (r) { return nilaiTampil(r, 'lintas') === f.lintas; });
  if (f.jenis) arr = arr.filter(function (r) { return nilaiTampil(r, 'jenis') === f.jenis; });
  if (f.kondisi && fieldOf(tab, 'kondisi')) {
    if (f.kondisi === '~perhatian') arr = arr.filter(function (r) { var k = nilaiTampil(r, 'kondisi'); return !!k && k !== 'Baik'; });
    else arr = arr.filter(function (r) { return nilaiTampil(r, 'kondisi') === f.kondisi; });
  }
  if (f.status) {
    if (f.status === '~nonaktif') arr = arr.filter(function (r) { var s = nilaiTampil(r, 'status'); return !!s && s !== 'Aktif'; });
    else if (f.status === '~kosong') arr = arr.filter(function (r) { return !nilaiTampil(r, 'status'); });
    else arr = arr.filter(function (r) { return nilaiTampil(r, 'status') === f.status; });
  }
  if (f.berkala && fieldOf(tab, 'periksa')) {
    var cari = f.berkala.indexOf('Sesuai') === 0 ? 'sesuai' : f.berkala.indexOf('Terlambat') === 0 ? 'terlambat' : 'belum';
    arr = arr.filter(function (r) { return cekBerkala(r, tab).overall.state === cari; });
  }

  var sort = STATE.sort[tab];
  if (sort && sort.k) {
    arr.sort(function (a, b) { return bandingkan(a, b, sort.k, tab) * sort.dir; });
  }
  return arr;
}

function bandingkan(a, b, k, tab) {
  var f = fieldOf(tab, k);
  var va = (a._auto && a._auto[k]) ? '' : a[k], vb = (b._auto && b._auto[k]) ? '' : b[k];
  if (kolomEkstra(k)) {   /* kolom tambahan Spreadsheet — urutkan sebagai teks */
    va = String(nilaiKolom(a, k) || '').toLowerCase();
    vb = String(nilaiKolom(b, k) || '').toLowerCase();
    return va < vb ? -1 : va > vb ? 1 : 0;
  }
  if (!f) return 0;
  if (f.t === 'date') {
    var da = parseDate(va), db = parseDate(vb);
    va = da ? da.getTime() : -Infinity;
    vb = db ? db.getTime() : -Infinity;
  } else if (f.t === 'number') {
    va = Number(va) || 0; vb = Number(vb) || 0;
  } else {
    va = String(va || '').toLowerCase(); vb = String(vb || '').toLowerCase();
  }
  return va < vb ? -1 : va > vb ? 1 : 0;
}

function selHtml(tab, k, nilai, opts) {
  opts = opts || {};
  if (k === 'kondisi') return badgeKondisi(nilai);
  if (k === 'status') return badgeStatus(nilai);
  if (k === 'berkala') return badgeBerkala(nilai);
  if (k === 'tingkat') {
    var cls = nilai === 'Tinggi' ? 'terlambat' : nilai === 'Sedang' ? 'sedang' : 'baik';
    return '<span class="badge ' + cls + '">' + escapeHtml(nilai || '-') + '</span>';
  }
  var f = fieldOf(tab, k);
  if (!f) return escapeHtml(nilai || '-');
  if (f.t === 'date') return escapeHtml(fmtTanggal(nilai));
  if (f.t === 'textarea') {
    var s = String(nilai === undefined || nilai === null ? '' : nilai).replace(/\s+/g, ' ').trim();
    if (!s) return '<span style="color:#9aa7b5">-</span>';
    /* teks panjang (Catatan dsb) dipotong supaya baris tabel tetap satu baris */
    return '<span class="potong" title="' + escapeHtml(s) + '">' +
      escapeHtml(s.length > 80 ? s.slice(0, 80) + '…' : s) + '</span>';
  }
  if (k === 'kode') return '<span class="kode">' + escapeHtml(nilai || '-') + '</span>';
  if (k === 'nama') return '<span class="nm">' + escapeHtml(nilai || '-') + '</span>';
  if (nilai === '' || nilai === null || nilai === undefined) return '<span style="color:#9aa7b5">-</span>';
  return escapeHtml(nilai);
}

function renderTabel(tab) {
  var sc = SCHEMA[tab];
  var arr = dataTerfilter(tab);
  var kol = kolomTabel(tab);
  var tbody = document.getElementById('tbodyAset');
  var info = document.getElementById('infoJumlah');
  if (!tbody) return;

  if (arr.length === 0) {
    tbody.innerHTML = '<tr><td colspan="' + (kol.length + 1) + '"><div class="kosong">' +
      '<span class="ikon">📭</span>' +
      (STATE.data[tab].length === 0 ?
        'Belum ada data — klik <b>＋ Tambah</b> atau impor Excel.' :
        'Tidak ada data yang cocok dengan filter.') +
      '</div></td></tr>';
  } else {
    tbody.innerHTML = arr.map(function (r) {
      var b = cekBerkala(r, tab);
      return '<tr class="klik" data-act="detail" data-id="' + r.id + '">' +
        kol.map(function (k) {
          var nilai = nilaiKolom(r, k, b);
          var cls = '';
          if (k === 'berkala' && b.overall.state === 'terlambat') cls = ' class="telat"';
          return '<td' + cls + '>' + selHtml(tab, k, nilai) + '</td>';
        }).join('') +
        '<td class="kolom-aksi">' +
        '<button class="btn btn-ghost btn-kecil" data-act="edit" data-id="' + r.id + '">✏️ Ubah</button>' +
        '<button class="btn btn-ghost btn-kecil" data-act="hapus" data-id="' + r.id + '">🗑</button>' +
        '</td></tr>';
    }).join('');
  }

  if (info) {
    info.textContent = 'Menampilkan ' + arr.length + ' dari ' + STATE.data[tab].length + ' data' +
      (arr.length !== STATE.data[tab].length ? ' (terfilter)' : '') +
      ' · klik baris untuk melihat detail lengkap';
  }
}

function isiDatalist() {
  var semua = [];
  URUT_TAB.forEach(function (t) {
    STATE.data[t].forEach(function (r) {
      ['lintas', 'stasiun', 'km'].forEach(function (k) { if (r[k]) semua.push(r[k]); });
    });
  });
  var nilai = uniq(semua);
  var dl = document.getElementById('dlUmum');
  if (dl) dl.innerHTML = nilai.map(function (v) { return '<option value="' + escapeHtml(v) + '"></option>'; }).join('');
}

/* =========================== MODAL DASAR =========================== */

function bukaModal(html) {
  document.getElementById('modalIsi').innerHTML = html;
  document.getElementById('modalLatar').classList.add('buka');
  document.body.style.overflow = 'hidden';
}

function tutupModal() {
  document.getElementById('modalLatar').classList.remove('buka');
  document.getElementById('modalIsi').innerHTML = '';
  document.body.style.overflow = '';
}

/* =========================== FORMULIR ASET =========================== */

function kodeBaru(tab) {
  var sc = SCHEMA[tab];
  var n = STATE.data[tab].length + 1;
  var kode;
  do {
    kode = sc.prefix + '-' + String(n).padStart(3, '0');
    n++;
  } while (STATE.data[tab].some(function (r) { return r.kode === kode; }));
  return kode;
}

function htmlField(tab, f, rec) {
  var nilai = rec[f.k];
  if (nilai === undefined || nilai === null) nilai = '';
  var wajib = f.wajib ? ' required' : '';
  var bintang = f.wajib ? ' <span class="wajib">*</span>' : '';
  var bantuan = f.bantuan ? '<span class="bantuan">' + escapeHtml(f.bantuan) + '</span>' : '';
  var lebar = f.t === 'textarea' ? ' lebar' : '';
  var isi = '';

  if (f.t === 'select') {
    var opsi = '<option value="">— pilih —</option>' + (f.o || []).map(function (o) {
      return '<option value="' + escapeHtml(o) + '"' + (nilai === o ? ' selected' : '') + '>' + escapeHtml(o) + '</option>';
    }).join('');
    isi = '<select name="' + f.k + '"' + wajib + '>' + opsi + '</select>';
  } else if (f.t === 'textarea') {
    isi = '<textarea name="' + f.k + '" rows="3" placeholder="' + escapeHtml(f.ph || '') + '">' + escapeHtml(nilai) + '</textarea>';
  } else if (f.t === 'date') {
    isi = '<input type="date" name="' + f.k + '" value="' + escapeHtml(toISO(nilai)) + '">';
  } else if (f.t === 'number') {
    isi = '<input type="number" step="any" min="0" name="' + f.k + '" value="' + escapeHtml(nilai) + '" placeholder="' + escapeHtml(f.ph || '') + '">';
  } else {
    var list = f.dl ? ' list="dlUmum"' : '';
    isi = '<input type="text" name="' + f.k + '" value="' + escapeHtml(nilai) + '" placeholder="' + escapeHtml(f.ph || '') + '"' + list + wajib + '>';
  }

  return '<div class="field' + lebar + '"><label>' + escapeHtml(lbl(tab, f.k)) + bintang + '</label>' + isi + bantuan + '</div>';
}

function bukaForm(tab, id) {
  var sc = SCHEMA[tab];
  var rec = {};
  var modeEdit = false;
  if (id) {
    var ada = STATE.data[tab].find(function (r) { return r.id === id; });
    if (ada) {
      rec = Object.assign({}, ada);
      if (rec._auto) Object.keys(rec._auto).forEach(function (k) { if (rec._auto[k]) rec[k] = ''; });
      modeEdit = true;
    }
  } else {
    rec = { kode: kodeBaru(tab), status: 'Aktif', pPeriksa: 3, pRawat: 6, pUji: 12 };
    var f0 = sc.fields.find(function (f) { return f.k === 'jenis'; });
    if (f0 && f0.o && f0.o.length) rec.jenis = f0.o[0];
    var fk = sc.fields.find(function (f) { return f.k === 'kondisi'; });
    if (fk) rec.kondisi = 'Baik';
  }

  var isiField = sc.fields.map(function (f, i) {
    var awal = '';
    if (i === 0 && (f.k === 'resor' || f.k === 'wilayah')) {
      awal = '<div class="pisah-bagian">Formulir Resmi — ' + escapeHtml(sc.judul) + '</div>';
    } else if (f.k === 'kode' && i > 0) {
      awal = '<div class="pisah-bagian">Data Tambahan (di luar formulir resmi)</div>';
    } else if (f.k === 'pPeriksa') {
      awal = '<div class="pisah-bagian">Jadwal Berkala &amp; Pemeriksaan</div>';
    }
    return awal + htmlField(tab, f, rec);
  }).join('');

  bukaModal(
    '<div class="modal-kepalan"><div>' +
    '<h3>' + (modeEdit ? '✏️ Ubah' : '＋ Tambah') + ' Data — ' + sc.judul + '</h3>' +
    '<div class="sub">Isi data aset. Tanda <span style="color:#ffb3b3">*</span> wajib diisi.</div>' +
    '</div><button class="tutup" data-act="tutup">✕</button></div>' +
    '<form id="formAset" novalidate><div class="modal-badan"><div class="form-grup">' + isiField + '</div></div>' +
    '<div class="modal-kaki">' +
    '<button type="button" class="btn btn-ghost" data-act="tutup">Batal</button>' +
    '<button type="submit" class="btn btn-hijau">💾 Simpan Data</button>' +
    '</div></form>'
  );

  document.getElementById('formAset').addEventListener('submit', function (ev) {
    ev.preventDefault();
    simpanForm(tab, id);
  });
}

function simpanForm(tab, id) {
  var form = document.getElementById('formAset');
  var sc = SCHEMA[tab];
  var pertamaSalah = null;
  var lama = id ? STATE.data[tab].find(function (r) { return r.id === id; }) : null;
  var autoBaru = {};
  if (lama && lama._auto) Object.keys(lama._auto).forEach(function (k) { if (lama._auto[k]) autoBaru[k] = 1; });

  var rec = {};
  sc.fields.forEach(function (f) {
    var el = form.elements[f.k];
    if (!el) return;
    var v = el.value;
    if (typeof v === 'string') v = v.trim();
    if (f.t === 'number') v = v === '' ? '' : Number(v);
    if (f.t === 'date') v = v ? toISO(v) : '';
    var kosong = (v === '' || v === null || v === undefined);
    el.classList.remove('salah');
    if (kosong && autoBaru[f.k]) {
      /* dibiarkan kosong seperti di Spreadsheet: nilai turunan web hanya internal */
      rec[f.k] = lama[f.k];
      return;
    }
    if (!kosong) delete autoBaru[f.k];
    rec[f.k] = v;
    if (f.wajib && kosong) {
      el.classList.add('salah');
      if (!pertamaSalah) pertamaSalah = el;
    }
  });

  if (pertamaSalah) {
    pertamaSalah.focus();
    toast('Mohon lengkapi kolom yang ditandai merah', 'gagal');
    return;
  }

  if (id) {
    var idx = STATE.data[tab].findIndex(function (r) { return r.id === id; });
    if (idx >= 0) {
      var diganti = Object.assign({}, STATE.data[tab][idx], rec, { id: id, diubah: new Date().toISOString() });
      if (Object.keys(autoBaru).length) diganti._auto = autoBaru;
      else delete diganti._auto;
      STATE.data[tab][idx] = diganti;
    }
  } else {
    if (Object.keys(autoBaru).length) rec._auto = autoBaru;
    rec.id = uid();
    rec.dibuat = new Date().toISOString();
    STATE.data[tab].push(rec);
  }

  simpanLokal();
  tutupModal();
  render();
  toast('Data tersimpan ✓', 'sukses');
  autoPush();
}

function hapusData(tab, id) {
  var rec = STATE.data[tab].find(function (r) { return r.id === id; });
  if (!rec) return;
  if (!confirm('Hapus data "' + (rec.kode || '') + ' ' + (rec.nama || '') + '"?\n\nTindakan ini tidak bisa dibatalkan.')) return;
  STATE.data[tab] = STATE.data[tab].filter(function (r) { return r.id !== id; });
  simpanLokal();
  tutupModal();
  render();
  toast('Data dihapus');
  autoPush();
}

/* =========================== DETAIL ASET =========================== */

function bukaDetail(tab, id) {
  var sc = SCHEMA[tab];
  var rec = STATE.data[tab].find(function (r) { return r.id === id; });
  if (!rec) return;
  var b = cekBerkala(rec, tab);

  var isi = sc.fields.filter(function (f) {
    if (f.t === 'textarea') return false;
    return true;
  }).map(function (f) {
    var v = (rec._auto && rec._auto[f.k]) ? '' : rec[f.k];
    if (v === '' || v === null || v === undefined) v = null;
    var tampil;
    if (v === null) tampil = '<span style="color:#9aa7b5;font-weight:400">—</span>';
    else if (f.t === 'date') tampil = escapeHtml(fmtTanggal(v));
    else if (f.k === 'kondisi') tampil = badgeKondisi(v);
    else if (f.k === 'status') tampil = badgeStatus(v);
    else tampil = escapeHtml(v);
    return '<div class="detail-item"><div class="dl-label">' + escapeHtml(lbl(tab, f.k)) + '</div><div class="dl-value">' + tampil + '</div></div>';
  }).join('');

  var kotakBerkala = b.items.map(function (x) {
    return '<div class="berkala-kotak">' +
      '<div class="bk-judul">' + x.j.nama + '</div>' +
      '<div class="bk-tgl">Terakhir: <b>' + fmtTanggal(rec[x.j.tgl]) + '</b></div>' +
      '<div class="bk-tgl">Periode: <b>' + (Number(rec[x.j.per]) || 0) + ' bulan</b></div>' +
      '<div class="bk-status"><span class="badge ' + (x.r.state === 'netral' ? 'netral' : x.r.state) + '">' + escapeHtml(x.r.label) + '</span></div>' +
      '</div>';
  }).join('');

  var panelBerkala = b.items.length
    ? '<div class="berkala-panel">' + kotakBerkala + '</div>'
    : '<div class="berkala-panel"><div class="berkala-kotak" style="text-align:left">' +
      '<div class="bk-judul">ℹ️ Tidak Berlaku</div>' +
      '<div class="bk-tgl">Kategori <b>' + escapeHtml(sc.judul) + '</b> tidak menggunakan ' +
      'jadwal pemeriksaan, pemeliharaan, maupun uji berkala.</div></div></div>';

  var catatan = rec.catatan ?
    '<div class="catatan-bantuan" style="margin-top:14px"><b>Catatan:</b> ' + escapeHtml(rec.catatan) + '</div>' : '';

  var judulDetail = (rec._auto && rec._auto.nama) ? '' : rec.nama;
  var kodeDetail = (rec._auto && rec._auto.kode) ? '' : rec.kode;
  var statusDetail = (rec._auto && rec._auto.status) ? '' : rec.status;
  bukaModal(
    '<div class="modal-kepalan"><div>' +
    '<h3>' + sc.ikon + ' ' + escapeHtml(judulDetail || 'Detail Aset') + '</h3>' +
    '<div class="sub"><span class="kode" style="color:#cfe4ff">' + escapeHtml(kodeDetail || '-') + '</span> · ' + sc.judul +
    ' · ' + escapeHtml(rec.lintas || rec.kelas || '-') + ' · ' + escapeHtml(rec.km || rec.kmAwal || '') + '</div>' +
    '</div><button class="tutup" data-act="tutup">✕</button></div>' +

    '<div class="modal-badan">' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
    badgeKondisi(rec.kondisi || rec.kelas) + badgeStatus(statusDetail) + badgeBerkala(b.overall) +
    '</div>' +

    '<h4 class="sub-judul">📅 Kepatuhan Berkala (otomatis)</h4>' +
    panelBerkala +

    '<h4 class="sub-judul" style="margin-top:18px">📋 Data Aset</h4>' +
    '<div class="detail-grid">' + isi + '</div>' +
    catatan +
    '</div>' +

    '<div class="modal-kaki">' +
    '<button class="btn btn-merah" data-act="hapus" data-tab="' + tab + '" data-id="' + id + '">🗑 Hapus</button>' +
    '<div class="spacer"></div>' +
    '<button class="btn btn-ghost" data-act="tutup">Tutup</button>' +
    '<button class="btn" data-act="edit" data-tab="' + tab + '" data-id="' + id + '">✏️ Ubah Data</button>' +
    '</div>'
  );
}

/* =========================== EKSPOR / IMPOR EXCEL =========================== */

function eksporExcel() {
  if (typeof XLSX === 'undefined') { toast('Pustaka Excel belum termuat (butuh internet)', 'gagal'); return; }
  var wb = XLSX.utils.book_new();

  daftarSkema().forEach(function (sc) {
    /* Urutan kolom Excel juga mengikuti baris 1 Spreadsheet */
    var fs = urutanEkspor(sc.key);
    var headers = ['NO'].concat(fs.map(function (f) { return f.x ? f.l : lbl(sc.key, f.k); }));
    var baris = STATE.data[sc.key].map(function (r, i) {
      return [i + 1].concat(fs.map(function (f) {
        var v = f.x ? ((r._x || {})[f.k]) : ((r._auto && r._auto[f.k]) ? '' : r[f.k]);
        if (v === undefined || v === null) return '';
        if (!f.x && f.t === 'date') return toISO(v);
        return v;
      }));
    });
    var ws = XLSX.utils.aoa_to_sheet([headers].concat(baris));
    ws['!cols'] = headers.map(function (h) { return { wch: Math.max(14, Math.min(42, h.length + 6)) }; });
    XLSX.utils.book_append_sheet(wb, ws, sc.sheet);
  });

  var panduan = [
    ['BUKU INDUK ASET PRASARANA — BALAI TEKNIK PERKERETAAPIAN'],
    ['Ditjen Perkeretaapian — Kementerian Perhubungan'], [''],
    ['CARA PAKAI FILE INI'],
    ['1. Ubah data langsung di lembar kerja (Aset Stasiun, Perlintasan, Jalur Lintas, Bangunan Hikmat).'],
    ['2. Nama kolom pada baris pertama BOLEH diganti — nama baru otomatis dipakai di web (Sinkron/Impor).'],
    ['3. Simpan file, lalu buka web → tombol "⬆ Impor Excel" untuk memperbarui web.'],
    ['4. Tanggal ditulis dengan format YYYY-MM-DD (contoh: 2026-12-31) atau DD/MM/YYYY.'],
    ['5. Kolom "Periode ... (bulan)" diisi angka berapa bulan sekali pemeriksaan/rawat/uji dilakukan.'],
    ['6. Kosongkan tanggal jika memang belum pernah dilakukan.'],
    ['7. Kolom "NO" paling kiri dihasilkan otomatis (nomor urut) — jangan diubah atau dihapus.'], [''],
    ['KOLOM OTOMATIS (hasil hitungan web, boleh dikosongkan):'],
    ['Kesesuaian Berkala dihitung otomatis dari tanggal terakhir + periode.']
  ];
  var wsP = XLSX.utils.aoa_to_sheet(panduan);
  wsP['!cols'] = [{ wch: 100 }];
  XLSX.utils.book_append_sheet(wb, wsP, 'Panduan');

  var t = new Date();
  var nama = 'Buku-Induk-Aset-Prasarana-BTP_' + t.getFullYear() + '-' +
    String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0') + '.xlsx';
  XLSX.writeFile(wb, nama);
  toast('File Excel berhasil diunduh ✓', 'sukses');
}

function cocokSheet(sc, namaSheet) {
  var a = String(namaSheet).trim().toLowerCase();
  var b = sc.sheet.toLowerCase();
  return a === b || a.indexOf(b) >= 0 || b.indexOf(a) >= 0;
}

function nilaiDariExcel(f, v) {
  if (v === undefined || v === null) return '';
  if (f.t === 'date') {
    if (v instanceof Date) return toISO(v);
    if (typeof v === 'number' && v > 20000 && v < 80000) {
      return toISO(new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 86400000));
    }
    return toISO(v);
  }
  if (f.t === 'number') {
    var n = Number(String(v).replace(',', '.'));
    return isNaN(n) ? '' : n;
  }
  return String(v).trim();
}

function imporExcel(file) {
  if (typeof XLSX === 'undefined') { toast('Pustaka Excel belum termuat (butuh internet)', 'gagal'); return; }
  var fr = new FileReader();
  fr.onload = function (ev) {
    var wb;
    try {
      wb = XLSX.read(new Uint8Array(ev.target.result), { type: 'array', cellDates: true });
    } catch (e) {
      toast('File tidak bisa dibaca: ' + e.message, 'gagal');
      return;
    }

    var rencana = []; // {sc, tambah:[], ubah:[]}
    wb.SheetNames.forEach(function (namaSheet) {
      var sc = daftarSkema().find(function (s) { return cocokSheet(s, namaSheet); });
      if (!sc) return;
      var aoa = XLSX.utils.sheet_to_json(wb.Sheets[namaSheet], { header: 1, blankrows: false, defval: '' });
      if (!aoa.length) return;
      var kepala = aoa[0].map(function (h) { return String(h === undefined || h === null ? '' : h).trim(); });
      var petaKepala = petakanHeader(sc, kepala);
      var idxKolom = {};
      petaKepala.forEach(function (kunci, i) {
        if (kunci && idxKolom[kunci] === undefined) idxKolom[kunci] = i;
      });

      var tambah = [], ubah = [];
      for (var i = 1; i < aoa.length; i++) {
        var baris = aoa[i];
        if (!baris || baris.every(function (c) { return String(c === undefined ? '' : c).trim() === ''; })) continue;

        var rec = {};
        sc.fields.forEach(function (f) {
          var idx = idxKolom[f.k];
          var v = idx === undefined ? '' : nilaiDariExcel(f, baris[idx]);
          if ((v === '' || v === undefined) && f.d !== undefined && f.t !== 'date') v = f.d;
          rec[f.k] = v;
        });

        /* kolom tambahan pada file Excel ikut disimpan agar tidak hilang */
        var ekstra = null;
        petaKepala.forEach(function (kunci, i) {
          if (!kunci || !kolomEkstra(kunci)) return;
          var teks = String(baris[i] === undefined || baris[i] === null ? '' : baris[i]);
          if (!teks.trim()) return;
          if (!ekstra) ekstra = {};
          ekstra[kunci] = teks;
        });
        if (ekstra) rec._x = ekstra;

        if (!rec.nama && !rec.kode) continue;
        var lama = rec.kode ? STATE.data[sc.key].find(function (r) { return r.kode === rec.kode; }) : null;
        if (lama) ubah.push({ id: lama.id, rec: rec });
        else {
          rec._auto = {};
          if (!rec.kode) { rec.kode = kodeBaru(sc.key); rec._auto.kode = 1; }
          if (!rec.status) { rec.status = 'Aktif'; rec._auto.status = 1; }
          tambah.push(rec);
        }
      }
      if (tambah.length || ubah.length) rencana.push({ sc: sc, tambah: tambah, ubah: ubah, kepala: kepala, peta: petaKepala });
    });

    if (!rencana.length) {
      toast('Tidak ada data yang bisa diimpor — pastikan nama lembar: Aset Stasiun / Perlintasan / Jalur Lintas / Bangunan Hikmat', 'gagal');
      return;
    }

    var ringkas = rencana.map(function (x) {
      return x.sc.judul + ': +' + x.tambah.length + ' baru, ~' + x.ubah.length + ' diperbarui';
    }).join('\n');
    if (!confirm('Impor file "' + file.name + '"?\n\n' + ringkas + '\n\nData yang sudah ada (berdasarkan Kode Aset) akan diperbarui.')) return;

    rencana.forEach(function (x) {
      simpanLabelDariHeader(x.sc, x.kepala || [], x.peta || []);
      if ((x.peta || []).filter(Boolean).length) STATE.urutan[x.sc.key] = urutanDariPeta(x.peta);
      x.ubah.forEach(function (u) {
        var idx = STATE.data[x.sc.key].findIndex(function (r) { return r.id === u.id; });
        if (idx >= 0) STATE.data[x.sc.key][idx] = Object.assign({}, STATE.data[x.sc.key][idx], u.rec, { diubah: new Date().toISOString() });
      });
      x.tambah.forEach(function (t) {
        t.id = uid(); t.dibuat = new Date().toISOString();
        STATE.data[x.sc.key].push(t);
      });
    });

    simpanLokal();
    render();
    var total = rencana.reduce(function (s, x) { return s + x.tambah.length + x.ubah.length; }, 0);
    toast('Berhasil impor ' + total + ' baris ✓', 'sukses');
    autoPush();
  };
  fr.readAsArrayBuffer(file);
}

/* =========================== GOOGLE SHEETS =========================== */

function setSync(status, teks) {
  var pill = document.getElementById('syncPill');
  if (!pill) return;
  pill.innerHTML = '<span class="dot ' + status + '"></span>' + escapeHtml(teks);
}

function urlSheet() { return (STATE.url || '').trim(); }

function buatPayload() {
  var sheets = {};
  daftarSkema().forEach(function (sc) {
    var fs = urutanEkspor(sc.key); /* urut = urutan baris 1 Spreadsheet */
    sheets[sc.sheet] = {
      /* Kolom "NO" = nomor urut otomatis, diisi 1..n */
      headers: ['NO'].concat(fs.map(function (f) { return f.x ? f.l : lbl(sc.key, f.k); })),
      rows: STATE.data[sc.key].map(function (r, i) {
        return [i + 1].concat(fs.map(function (f) {
          var v = f.x ? ((r._x || {})[f.k]) : ((r._auto && r._auto[f.k]) ? '' : r[f.k]);
          if (v === undefined || v === null) return '';
          if (!f.x && f.t === 'date') return toISO(v);
          return v;
        }));
      })
    };
  });
  return { sheets: sheets };
}

async function dorongData(diam) {
  var url = urlSheet();
  if (!url) return false;
  if (!diam) setSync('warn', 'Mengirim data…');
  try {
    var res = await fetch(url, { method: 'POST', body: JSON.stringify(buatPayload()) });
    var j = await res.json();
    if (!j.ok) throw new Error(j.error || 'unknown');
    setSync('ok', 'Tersambung Google Sheets ✓');
    if (!diam) toast('Data terkirim ke Google Sheets ✓', 'sukses');
    return true;
  } catch (e) {
    setSync('err', 'Gagal kirim ke Sheets');
    if (!diam) toast('Gagal mengirim: ' + e.message, 'gagal');
    return false;
  }
}

/* Kode aset dibuat otomatis bila Spreadsheet tidak punya kolom "Kode Aset"
   (formulir resmi memang tidak memuatnya). Kode lama TIDAK dihindari supaya
   identitas baris tetap stabil di setiap Sinkron — baris pertama selalu memakai
   kode pertama, sehingga data tidak "pindah" atau kode berganti tiap tarik. */
function kodeBaruUntuk(sc, dipakai) {
  var n = 1, kode;
  do {
    kode = sc.prefix + '-' + String(n).padStart(3, '0');
    n++;
  } while (dipakai[kode]);
  return kode;
}

/* Nama tampilan otomatis bila Spreadsheet tidak punya kolom nama */
function namaOtomatis(sc, rec) {
  function gabung(arr) {
    return arr.filter(function (x) { return x !== undefined && x !== null && String(x).trim() !== ''; })
      .map(function (x) { return String(x).trim(); }).join(' ');
  }
  var s = '';
  if (sc.key === 'perlintasan') {
    s = gabung([rec.lintas, rec.km]);
    if (s && (rec.noJplBaru || rec.noJplLama)) s += ' · JPL ' + (rec.noJplBaru || rec.noJplLama);
    if (!s) s = gabung([rec.jalan, rec.petakJalur]);
  } else if (sc.key === 'jalur') {
    s = gabung([rec.lintas, rec.kmAwal, rec.kmAkhir]);
  } else if (sc.key === 'rawan') {
    s = gabung([rec.lintas, rec.km]);
  } else if (sc.key === 'bangunan') {
    s = gabung([rec.nama, rec.lintas, rec.km]);
  } else if (sc.key === 'stasiun') {
    s = gabung([rec.nama]);
  }
  return s || rec.kode;
}

async function tarikData(denganKonfirmasi, diam) {
  var url = urlSheet();
  if (!url) { if (!diam) bukaPengaturan(); return false; }
  if (tarikJalan) return false; /* jangan tarik dua kali sekaligus */
  var adaIsi = URUT_TAB.some(function (t) { return STATE.data[t].length > 0; });
  if (denganKonfirmasi && adaIsi) {
    if (!confirm('Tarik data dari Google Sheets?\n\nData lokal saat ini akan DIGANTI dengan isi Google Sheets.')) return false;
  }
  tarikJalan = true;
  tarikTerakhir = Date.now();
  var urutSebelum = JSON.stringify(STATE.urutan);
  setSync('warn', 'Menarik data…');
  try {
    var res = await fetch(url + (url.indexOf('?') >= 0 ? '&' : '?') + 'action=get&t=' + Date.now());
    var j = await res.json();
    if (!j.ok) throw new Error(j.error || 'unknown');

    var diganti = 0;
    var catatan = [];
    daftarSkema().forEach(function (sc) {
      var isi = j.sheets && j.sheets[sc.sheet];
      if (!isi) { catatan.push('lembar "' + sc.sheet + '" tidak ada'); return; }

      var kepala = (isi.headers || []).map(function (h) {
        return String(h === undefined || h === null ? '' : h).trim();
      });
      var barisData = (isi.rows || []).slice();

      /* Baris 1 kemungkinan judul besar (bukan judul kolom): bila isinya jarang
         sedangkan baris pertama data penuh judul — pakai baris itu sebagai judul. */
      var terisi = kepala.filter(Boolean).length;
      if (kepala.length >= 5 && terisi / kepala.length < 0.35 && barisData.length > 1) {
        var kandidat = barisData[0].map(function (c) { return String(c === undefined ? '' : c).trim(); });
        if (kandidat.filter(Boolean).length / Math.max(kandidat.length, 1) >= 0.6) {
          kepala = kandidat;
          barisData = barisData.slice(1);
        }
      }

      var peta = petakanHeader(sc, kepala);
      simpanLabelDariHeader(sc, kepala, peta);
      /* Urutan kolom tabel web = urutan baris 1 Spreadsheet */
      if (peta.filter(Boolean).length) STATE.urutan[sc.key] = urutanDariPeta(peta);

      /* Sheet lama: kolom/judul-merge KECELAKAAN dijumlahkan jadi satu nilai */
      var kolomKec = [];
      var terakhirKec = -1;
      kepala.forEach(function (h, i) {
        if (h && /^kecelakaan(\s*\d+)?$/.test(normKolom(h))) { kolomKec.push(i); terakhirKec = i; }
        else if (!h && terakhirKec >= 0 && i === terakhirKec + 1) { kolomKec.push(i); terakhirKec = i; }
        else if (h) terakhirKec = -1;
      });

      var baru = [];
      var kodeDipakai = {};
      barisData.forEach(function (baris) {
        if (!baris || baris.every(function (c) { return String(c === undefined ? '' : c).trim() === ''; })) return;
        var rec = {};
        var adaIsi = false;
        peta.forEach(function (kunci, i) {
          if (!kunci) return;
          var v = baris[i] === undefined ? '' : baris[i];
          if (kolomEkstra(kunci)) (rec._x = rec._x || {})[kunci] = v;   /* kolom tambahan Spreadsheet */
          else rec[kunci] = v;
          if (String(v).trim() !== '') adaIsi = true;
        });
        if (!adaIsi) return;

        /* Formulir resmi tidak memuat Kode & Nama — nilai turunan hanya untuk
           identitas internal baris. Sel yang kosong di Spreadsheet tetap kosong
           di web (tidak ditampilkan) dan tidak ikut dikirim balik. */
        rec._auto = {};
        var kode = String(rec.kode === undefined || rec.kode === null ? '' : rec.kode).trim();
        if (!kode || kodeDipakai[kode]) {
          kode = kodeBaruUntuk(sc, kodeDipakai);
          rec._auto.kode = 1;
        }
        rec.kode = kode;
        kodeDipakai[kode] = 1;
        if (!String(rec.nama === undefined || rec.nama === null ? '' : rec.nama).trim()) {
          rec.nama = namaOtomatis(sc, rec);
          rec._auto.nama = 1;
        }

        if (kolomKec.length > 1) {
          var isiKec = [];
          kolomKec.forEach(function (ki) {
            var kv = String(baris[ki] === undefined ? '' : baris[ki]).trim();
            if (kv) isiKec.push(kv);
          });
          if (isiKec.length) {
            var semuaAngka = isiKec.every(function (v) { return /^-?\d+([.,]\d+)?$/.test(v); });
            rec.jumlahKecelakaan = semuaAngka
              ? String(isiKec.reduce(function (a, v) { return a + parseFloat(v.replace(',', '.')); }, 0))
              : String(isiKec.length);
          }
        }

        var lama = STATE.data[sc.key].find(function (r) { return r.kode === rec.kode; });
        if (lama) { rec.id = lama.id; }
        else {
          rec.id = uid();
          if (!rec.status) { rec.status = 'Aktif'; rec._auto.status = 1; }
        }
        baru.push(rec);
      });

      if ((isi.rows || []).length && !baru.length) {
        catatan.push(sc.judul + ': ' + (isi.rows || []).length + ' baris terbaca, 0 masuk');
      } else if (kepala.length && terisi && peta.filter(Boolean).length === 0) {
        catatan.push(sc.judul + ': judul kolom tidak dikenali');
      }

      STATE.data[sc.key] = baru;
      diganti += baru.length;
    });

    /* Simpan nama kolom hasil baca baris pertama Spreadsheet */
    simpanLokal();

    /* Sheet masih kosong saat koneksi pertama: jangan hapus data lokal */
    if (diganti === 0 && adaIsi && !denganKonfirmasi) {
      setSync('warn', 'Spreadsheet masih kosong…');
      toast('Spreadsheet masih kosong — data lokal dikirim ke Sheets', 'sukses');
      return dorongData(true);
    }

    simpanLokal();
    render();
    setSync('ok', 'Tersambung Google Sheets ✓');
    var urutBerubah = JSON.stringify(STATE.urutan) !== urutSebelum;
    if (diam) {
      /* penarikan diam-diam (saat kembali ke tab) — hanya memberi tahu bila urutan berubah */
      if (urutBerubah) toast('Urutan kolom ikut baris 1 Spreadsheet ✓', 'sukses');
    } else if (catatan.length) {
      toast('⚠ ' + diganti + ' baris masuk — ' + catatan.join(' · '), diganti ? 'sukses' : 'gagal');
    } else {
      toast('Berhasil menarik ' + diganti + ' baris dari Google Sheets ✓', 'sukses');
    }
    return true;
  } catch (e) {
    setSync('err', 'Gagal menarik data');
    if (!diam) toast('Gagal menarik: ' + e.message + '\nPastikan URL Web App benar dan akses "Anyone".', 'gagal');
    return false;
  } finally {
    tarikJalan = false;
  }
}

var pushTimer = null;
var tarikJalan = false;    /* sedang menarik data — cegah tarik ganda */
var tarikTerakhir = 0;     /* waktu tarik terakhir — jeda tarik otomatis */
function autoPush() {
  if (!urlSheet()) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(function () { dorongData(true); }, 1500);
}

/* =========================== PENGATURAN & BANTUAN =========================== */

var KODE_APPS_SCRIPT = [
  '/**',
  ' * BUKU INDUK ASET PRASARANA — BALAI TEKNIK PERKERETAAPIAN',
  ' * Ditjen Perkeretaapian — Kementerian Perhubungan',
  ' * Tempel kode ini pada Google Spreadsheet: Ekstensi > Apps Script',
  ' */',
  "var SHEET_NAMES = ['Aset Stasiun', 'Perlintasan', 'Jalur Lintas', 'Bangunan Hikmat', 'Daerah Rawan'];",
  '',
  'function getSheet_(nama) {',
  '  var ss = SpreadsheetApp.getActiveSpreadsheet();',
  '  var sh = ss.getSheetByName(nama);',
  '  if (!sh) { sh = ss.insertSheet(nama); }',
  '  return sh;',
  '}',
  '',
  'function json_(obj) {',
  '  return ContentService.createTextOutput(JSON.stringify(obj))',
  '    .setMimeType(ContentService.MimeType.JSON);',
  '}',
  '',
  'function formatCell_(v) {',
  "  if (v instanceof Date) { return Utilities.formatDate(v, 'Asia/Jakarta', 'yyyy-MM-dd'); }",
  "  if (v === null || v === undefined) { return ''; }",
  '  return v;',
  '}',
  '',
  'function doGet() {',
  "  var out = { ok: true, sheets: {}, updated: PropertiesService.getScriptProperties().getProperty('updated') || '' };",
  '  SHEET_NAMES.forEach(function (nama) {',
  '    var sh = getSheet_(nama);',
  '    var values = sh.getDataRange().getValues();',
  "    if (values.length === 0) { out.sheets[nama] = { headers: [], rows: [] }; return; }",
  '    var headers = values[0].map(function (h) { return String(h).trim(); });',
  '    var rows = [];',
  '    for (var i = 1; i < values.length; i++) {',
  '      var r = values[i];',
  "      var kosong = r.every(function (c) { return String(c).trim() === ''; });",
  '      if (kosong) { continue; }',
  '      rows.push(r.map(formatCell_));',
  '    }',
  '    out.sheets[nama] = { headers: headers, rows: rows };',
  '  });',
  '  return json_(out);',
  '}',
  '',
  'function doPost(e) {',
  '  try {',
  '    var body = JSON.parse(e.postData.contents);',
  '    var sheets = body.sheets || {};',
  '    var saved = [];',
  '    Object.keys(sheets).forEach(function (nama) {',
  '      var data = sheets[nama];',
  '      if (!data || !data.headers || !data.headers.length) { return; }',
  '      var sh = getSheet_(nama);',
  '      sh.clearContents();',
  '      var out = [data.headers].concat(data.rows || []);',
  '      sh.getRange(1, 1, out.length, out[0].length).setValues(out);',
  '      sh.getRange(1, 1, 1, out[0].length)',
  "        .setFontWeight('bold').setBackground('#12455a').setFontColor('#ffffff');",
  '      sh.setFrozenRows(1);',
  '      saved.push(nama);',
  '    });',
  "    PropertiesService.getScriptProperties().setProperty('updated', new Date().toISOString());",
  "    return json_({ ok: true, saved: saved });",
  '  } catch (err) {',
  '    return json_({ ok: false, error: String(err) });',
  '  }',
  '}'
].join('\n');

function bukaPengaturan() {
  var url = urlSheet();
  bukaModal(
    '<div class="modal-kepalan"><div>' +
    '<h3>⚙️ Pengaturan &amp; Bantuan</h3>' +
    '<div class="sub">Sinkronisasi Google Sheets, impor/ekspor Excel, data contoh</div>' +
    '</div><button class="tutup" data-act="tutup">✕</button></div>' +

    '<div class="modal-badan">' +

    '<h4 class="sub-judul">🔗 Hubungkan ke Google Spreadsheet</h4>' +
    '<div class="field" style="margin-bottom:10px">' +
    '<label>URL Web App (Google Apps Script)</label>' +
    '<input type="text" id="inputUrl" placeholder="https://script.google.com/macros/s/AKfyc.../exec" value="' + escapeHtml(url) + '">' +
    '<span class="bantuan">Data akan otomatis tersimpan ke Spreadsheet setiap kali Anda mengubah data di web.</span>' +
    '</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">' +
    '<button class="btn btn-hijau" data-act="hubungkan">🔗 Hubungkan &amp; Tarik Data</button>' +
    '<button class="btn btn-ghost" data-act="simpanurl">💾 Simpan URL Saja</button>' +
    '<button class="btn btn-ghost" data-act="push">⬆ Kirim Data ke Sheet</button>' +
    '</div>' +

    '<div class="catatan-bantuan" style="margin-bottom:16px">' +
    '<b>Cara membuat koneksi (sekali saja):</b>' +
    '<ol class="langkah" style="margin-top:8px">' +
    '<li>Buat <b>Google Spreadsheet</b> baru, beri nama <b>“Buku Induk Aset Prasarana BTP”</b>.</li>' +
    '<li>Di Spreadsheet: menu <b>Ekstensi → Apps Script</b>.</li>' +
    '<li>Hapus isi <b>Code.gs</b>, lalu <b>tempel kode di bawah</b> (tombol Salin), simpan dengan Ctrl+S.</li>' +
    '<li>Pilih <b>Deploy → New deployment</b>, klik ikon ⚙ → tipe <b>Web app</b>.</li>' +
    '<li><b>Execute as: Me</b>, <b>Who has access: Anyone</b> → <b>Deploy</b> → salin <b>URL Web App</b> yang muncul.</li>' +
    '<li>Tempel URL tersebut di kolom atas → klik <b>Hubungkan &amp; Tarik Data</b>.</li>' +
    '</ol>' +
    '</div>' +

    '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">' +
    '<h4 class="sub-judul" style="margin:0">📜 Kode Google Apps Script</h4>' +
    '<div class="spacer"></div>' +
    '<button class="btn btn-ghost btn-kecil" data-act="salinkode">📋 Salin Kode</button>' +
    '<button class="btn btn-ghost btn-kecil" data-act="unduhgs">⬇ Unduh apps-script.gs</button>' +
    '</div>' +
    '<pre class="kode-box" id="kodeBox"></pre>' +

    '<h4 class="sub-judul" style="margin-top:18px">🗂️ Data &amp; Cadangan</h4>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
    '<button class="btn btn-ghost" data-act="ekspor">⬇ Ekspor Excel</button>' +
    '<button class="btn btn-ghost" data-act="impor">⬆ Impor Excel</button>' +
    '<button class="btn btn-ghost" data-act="contoh">🧪 Muat Data Contoh</button>' +
    '<button class="btn btn-merah" data-act="hapussemua">🗑 Hapus Semua Data</button>' +
    '</div>' +

    '<h4 class="sub-judul" style="margin-top:18px">🏷️ Nama Kolom</h4>' +
    '<div class="catatan-bantuan" style="margin-bottom:10px">' +
    '<b>Nama kolom di web mengikuti Spreadsheet/Excel.</b> Ubah judul pada <b>baris pertama</b> ' +
    'di Google Spreadsheet (atau saat Ekspor Excel), lalu tekan <b>⟳ Sinkron</b> / <b>⬆ Impor Excel</b> — ' +
    'judul baru langsung dipakai pada tabel, formulir, detail aset, dan ekspor berikutnya. ' +
    'Bisa juga nama kolomnya dibuat berbeda urutan; sistem mencocokkan otomatis (nama persis → nama mirip → urutan). ' +
    'Nama tersimpan di browser ini.' +
    '</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
    '<button class="btn btn-ghost" data-act="resetlabel">↩ Kembalikan Nama Kolom Bawaan</button>' +
    '<span class="bantuan" style="align-self:center">Mengembalikan seluruh judul kolom ke bawaan kode.</span>' +
    '</div>' +

    '<h4 class="sub-judul" style="margin-top:18px">✏️ Tampilan &amp; Teks Beranda</h4>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
    '<button class="btn" data-act="edittoks">✏ Edit Teks Beranda</button>' +
    '<span class="bantuan" style="align-self:center">Ubah judul, uraian, tombol, berita berjalan, dan poster kapan saja.</span>' +
    '</div>' +

    '</div>' +
    '<div class="modal-kaki"><button class="btn" data-act="tutup">Selesai</button></div>'
  );
  document.getElementById('kodeBox').textContent = KODE_APPS_SCRIPT;
}

/* =========================== EDIT TEKS BERANDA =========================== */

function bukaEditTeks() {
  var t = STATE.teks;
  bukaModal(
    '<div class="modal-kepalan"><div>' +
    '<h3>✏️ Edit Teks Beranda</h3>' +
    '<div class="sub">Judul, uraian, tombol, berita berjalan, dan poster — tersimpan otomatis di browser ini</div>' +
    '</div><button class="tutup" data-act="tutup">✕</button></div>' +

    '<div class="modal-badan">' +
    '<div class="field"><label>Judul baris 1</label>' +
    '<input type="text" id="teksJudul1" value="' + escapeHtml(t.judul1) + '"></div>' +
    '<div class="field"><label>Judul baris 2</label>' +
    '<input type="text" id="teksJudul2" value="' + escapeHtml(t.judul2) + '"></div>' +
    '<div class="field"><label>Uraian (paragraf pada hero Beranda)</label>' +
    '<textarea id="teksUraian" rows="5">' + escapeHtml(t.uraian) + '</textarea></div>' +
    '<div class="field"><label>Teks Inggris (baris kecil, boleh dikosongkan)</label>' +
    '<input type="text" id="teksInggris" value="' + escapeHtml(t.inggris) + '"></div>' +
    '<div class="field"><label>Teks tombol</label>' +
    '<input type="text" id="teksTombol" value="' + escapeHtml(t.tombol) + '"></div>' +
    '<div class="field"><label>Berita berjalan — satu berita per baris</label>' +
    '<textarea id="teksBerita" rows="5">' + escapeHtml((t.berita || []).join('\n')) + '</textarea>' +
    '<span class="bantuan">Berita akan berjalan (scroll) pada strip biru di bawah menu atas.</span></div>' +
    '<div class="field"><label>Poster beranda — satu poster per baris (namafile | keterangan)</label>' +
    '<textarea id="teksPoster" rows="4">' + escapeHtml((t.poster || []).map(function (p) {
      return (p.src || '') + (p.teks ? ' | ' + p.teks : '');
    }).join('\n')) + '</textarea>' +
    '<span class="bantuan">Taruh file gambar di folder <b>aset/poster/</b>, lalu tulis satu baris: <code>aset/poster/namafile.jpg | Keterangan</code> (cukup tulis nama filenya saja juga bisa; boleh juga URL gambar <code>https://...</code>). Satu baris = satu slide, urutan baris = urutan slide. Kosongkan untuk memakai poster bawaan.</span></div>' +
    '</div>' +

    '<div class="modal-kaki">' +
    '<button class="btn" data-act="simpanTeks">💾 Simpan</button>' +
    '<button class="btn btn-ghost" data-act="tutup">Batal</button>' +
    '</div>'
  );
}

function simpanTeks() {
  var amb = function (id, awal) {
    var el = document.getElementById(id);
    var v = el && el.value ? String(el.value).trim() : '';
    return v || awal;
  };
  var bEl = document.getElementById('teksBerita');
  var baris = bEl && bEl.value
    ? String(bEl.value).split('\n').map(function (s) { return s.trim(); }).filter(Boolean)
    : [];

  var posterLama = (STATE.teks && STATE.teks.poster) || TEKS_AWAL.poster;
  STATE.teks = {
    judul1: amb('teksJudul1', TEKS_AWAL.judul1),
    judul2: amb('teksJudul2', TEKS_AWAL.judul2),
    uraian: amb('teksUraian', TEKS_AWAL.uraian),
    inggris: amb('teksInggris', TEKS_AWAL.inggris),
    tombol: amb('teksTombol', TEKS_AWAL.tombol),
    berita: baris.length ? baris : TEKS_AWAL.berita.slice()
  };
  var pEl = document.getElementById('teksPoster');
  var posterBaru = [];
  if (pEl && typeof pEl.value === 'string' && pEl.value.trim()) {
    posterBaru = pEl.value.split('\n').map(function (b) { return b.trim(); }).filter(Boolean).map(function (barisPoster) {
      var pisah = barisPoster.split('|');
      var srcPoster = (pisah[0] || '').trim();
      if (srcPoster && srcPoster.indexOf('/') < 0 && srcPoster.indexOf(':') < 0) srcPoster = 'aset/poster/' + srcPoster;
      return { src: srcPoster, teks: (pisah.slice(1).join('|') || '').trim() };
    }).filter(function (p) { return p.src; });
  }
  STATE.teks.poster = posterBaru.length ? posterBaru : posterLama;
  simpanLokal();
  tutupModal();
  render();
  toast('Teks beranda diperbarui ✓');
}

/* =========================== DATA CONTOH =========================== */

function dataContoh() {
  var t = function (d) { return d; };
  return {
    stasiun: [
      { kode: 'ST-001', nama: 'Stasiun Medan', km: 'KM 0+000', status: 'Aktif', kelas: 'Besar', jumlahJalur: 12, peron: 5, persinyalan: 'SIL-02 NEXT G', pelayanan: 'Orang', peraga: 'Lampu & Semboyan', jenisWesel: 'Elektrik', jmlWesel: 43, tiangSinyal: 30, detektor: 'Axle Counter', catudaya: 'PLN + Genset', kepemilikan: 'Medan atas (DJKA) dan Medan Bawah (PT KAI)', kondisi: 'Baik', periksa: t('2026-11-20'), rawat: t('2026-10-05'), uji: t('2026-08-10'), pPeriksa: 3, pRawat: 6, pUji: 12, petugas: 'Tim Sarana BTP', catatan: 'Stasiun utama wilayah Sumatera Bagian Utara.' },
      { kode: 'ST-002', nama: 'Stasiun Kualanamu', km: 'KM 45+200', status: 'Aktif', kelas: 'Kelas I', jumlahJalur: 4, peron: 4, persinyalan: 'Interlocking Elektrik', pelayanan: 'Penumpang', peraga: 'Lampu & Semboyan', jenisWesel: 'Elektrik', jmlWesel: 12, tiangSinyal: 16, detektor: 'Axle Counter', catudaya: 'PLN', kepemilikan: 'Medan atas (DJKA) dan Medan Bawah (PT KAI)', kondisi: 'Baik', periksa: t('2026-12-01'), rawat: t('2026-11-10'), uji: t('2026-09-20'), pPeriksa: 3, pRawat: 6, pUji: 12, petugas: 'Tim Sarana BTP', catatan: 'Melayani bandara internasional Kualanamu.' },
      { kode: 'ST-003', nama: 'Stasiun Belawan', km: 'KM 13+400', status: 'Aktif', kelas: 'Kelas II', jumlahJalur: 2, peron: 1, persinyalan: 'Semi Otomatis', pelayanan: 'Barang', peraga: 'Lampu', jenisWesel: 'Manual', jmlWesel: 6, tiangSinyal: 6, detektor: 'Track Circuit / Loop', catudaya: 'PLN', kepemilikan: 'Medan atas (DJKA) dan Medan Bawah (PT KAI)', kondisi: 'Sedang', periksa: t('2026-05-10'), rawat: t('2026-10-20'), uji: t('2026-01-15'), pPeriksa: 3, pRawat: 6, pUji: 12, petugas: 'Seksi Sarana Stasiun', catatan: 'Melayani kargo pelabuhan Belawan.' },
      { kode: 'ST-004', nama: 'Stasiun Pematangsiantar', km: 'KM 108+600', status: 'Aktif', kelas: 'Kelas II', jumlahJalur: 3, peron: 2, persinyalan: 'Manual', pelayanan: 'Penumpang', peraga: 'Lampu & Semboyan', jenisWesel: 'Manual', jmlWesel: 8, tiangSinyal: 8, detektor: 'Tidak Ada', catudaya: 'PLN + Genset', kepemilikan: 'Medan atas (DJKA) dan Medan Bawah (PT KAI)', kondisi: 'Baik', periksa: t('2026-11-05'), rawat: t('2026-09-15'), uji: t('2026-06-01'), pPeriksa: 3, pRawat: 6, pUji: 12, petugas: 'Seksi Sarana Stasiun', catatan: 'Persimpangan ke arah Kisaran dan Tanjungbalai.' }
    ],
    perlintasan: [
      { kode: 'PL-001', nama: 'Perlintasan Jl. Pemuda', lintas: 'Lintas Priok–Manggarai', km: 'KM 8+600', jenis: 'Sebidang', sifat: 'Resmi', penjagaan: 'Ada', jalan: 'Jl. Pemuda', statusJalan: 'Kota', lebarJalan: '7 m', konstruksi: 'Aspal', pintuJpl: 'Pintu Baja', kelengkapan: 'APLL, Portal, Sirine, Pagar', pengatur: 'PLPJ', jam: '06.00 – 22.00', jumlahKecelakaan: 3, kondisi: 'Baik', periksa: t('2026-12-01'), rawat: t('2026-11-05'), uji: t('2026-09-15'), pPeriksa: 1, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Signaling BTP', catatan: 'Uji fungsi sinyal rutin bulanan.' },
      { kode: 'PL-002', nama: 'Underpass Jl. Raya Bogor', lintas: 'Lintas Batavia–Buitenzorg', km: 'KM 21+350', jenis: 'Tidak Sebidang', sifat: 'Resmi', penjagaan: 'Tidak Ada', jalan: 'Jl. Raya Bogor', statusJalan: 'Kota', lebarJalan: '10 m', konstruksi: 'Beton', pintuJpl: 'Tidak Ada', kelengkapan: 'Terowongan bawah rel', pengatur: 'Tidak berlaku', jam: '24 jam', jumlahKecelakaan: 0, kondisi: 'Baik', periksa: t('2026-11-12'), rawat: t('2026-08-20'), uji: t('2026-03-05'), pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Struktur BTP', catatan: 'Drainase dalam kondisi baik.' },
      { kode: 'PL-003', nama: 'Perlintasan Pabrik Cikarang', lintas: 'Lintas Cikarang–Cibitung', km: 'KM 5+200', jenis: 'Sebidang', sifat: 'Resmi', penjagaan: 'Ada', jalan: 'Jl. Industri Selatan', statusJalan: 'Desa', lebarJalan: '5 m', konstruksi: 'Aspal', pintuJpl: 'Pintu Baja', kelengkapan: 'APLL, Portal, Sirine', pengatur: 'PLP', jam: '05.00 – 19.00', jumlahKecelakaan: 1, kondisi: 'Rusak Ringan', periksa: t('2026-06-20'), rawat: t('2026-05-11'), uji: t('2025-11-20'), pPeriksa: 1, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Signaling BTP', catatan: 'Portal otomatis sering macet, menunggu suku cadang.' },
      { kode: 'PL-004', nama: 'JPL KM 2+829', lintas: 'Lintas Medan–Belawan', km: 'KM 2+829', jenis: 'Sebidang', sifat: 'Liar', penjagaan: 'Tidak Ada', jalan: 'Jl. Alfalah', statusJalan: 'Kota', lebarJalan: '4 m', konstruksi: 'Aspal', pintuJpl: 'Tidak Ada', kelengkapan: 'Tanpa APJ', pengatur: 'Tanpa', jam: '24 jam', jumlahKecelakaan: 2, kondisi: 'Sedang', periksa: t('2026-11-25'), rawat: t('2026-10-01'), uji: '', pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Signaling BTP', catatan: 'Perlintasan tanpa pintu dan penjagaan — perlu pengawasan dan sosialisasi pengguna jalan.' }
    ],
    jalur: [
      { kode: 'JL-001', nama: 'Manggarai – Bekasi', lintas: 'Lintas Priok–Manggarai', jalurNama: 'Hilir', kmAwal: 'KM 12+400', kmAkhir: 'KM 30+800', panjang: 18.4, jenis: 'Ganda', elektrifikasi: 'Ya', kecepatan: 80, jenisRel: 'R54', kondisi: 'Baik', periksa: t('2026-11-28'), rawat: t('2026-10-15'), uji: t('2026-07-01'), pPeriksa: 1, pRawat: 3, pUji: 12, status: 'Aktif', petugas: 'Tim Lintas BTP', catatan: 'Inspeksi jalur dilakukan berkala tiap bulan.' },
      { kode: 'JL-002', nama: 'Citayam – Sukabumi', lintas: 'Lintas Batavia–Sukabumi', jalurNama: 'Hulu', kmAwal: 'KM 32+100', kmAkhir: 'KM 62+500', panjang: 30.4, jenis: 'Tunggal', elektrifikasi: 'Tidak', kecepatan: 60, jenisRel: 'R50', kondisi: 'Sedang', periksa: t('2026-09-10'), rawat: t('2026-07-25'), uji: t('2025-12-18'), pPeriksa: 2, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Lintas BTP', catatan: 'Kondisi balas perlu penambahan di beberapa titik.' },
      { kode: 'JL-003', nama: 'Duri – Tangerang', lintas: 'Lintas Duri–Tangerang', jalurNama: 'Hilir', kmAwal: 'KM 0+000', kmAkhir: 'KM 19+500', panjang: 19.5, jenis: 'Tunggal', elektrifikasi: 'Tidak', kecepatan: 55, jenisRel: 'R42', kondisi: 'Baik', periksa: t('2026-12-05'), rawat: t('2026-11-01'), uji: t('2026-08-12'), pPeriksa: 2, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Lintas BTP', catatan: '' },
      { kode: 'JL-004', nama: 'Lengkung No 14', lintas: 'Lintas Medan–Belawan', jalurNama: 'Hilir', kmAwal: 'KM 22+725', kmAkhir: 'KM 22+796', panjang: 0.094, jenis: 'Tunggal', elektrifikasi: 'Tidak', kecepatan: 40, jenisRel: 'R42', panjangLengkung: '73', panjangAlih: '23', panjangTotal: '94', radius: '100', anakPanah: '454', pertinggian: '66', kondisi: 'Baik', periksa: t('2026-11-15'), rawat: t('2026-10-10'), uji: t('2026-07-15'), pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Lintas BTP', catatan: 'Lengkung aktif — balas terpasang pada seluruh bentang.' }
    ],
    bangunan: [
      { kode: 'BG-001', nama: 'Jembatan Ciliwung', lintas: 'Lintas Batavia–Buitenzorg', km: 'KM 3+800', jenis: 'Jembatan', jenisJembatan: 'Beton', bentang: '45 m', bentangKe: '3', bangunanAtas: 'Pelbet', bangunanBawah: 'Beton', ukuran: '45 m × 10 m × 6 m', material: 'Beton', tahun: 1928, kondisi: 'Baik', periksa: t('2026-11-18'), rawat: t('2026-09-30'), uji: t('2026-05-20'), pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Struktur BTP', catatan: 'Pagar jembatan dicat ulang tahun ini.' },
      { kode: 'BG-002', nama: 'Terowongan KM 42+150', lintas: 'Lintas Batavia–Sukabumi', km: 'KM 42+150', jenis: 'Terowongan', jenisJembatan: '', bentang: '', bentangKe: '', bangunanAtas: 'Beton', bangunanBawah: 'Beton', ukuran: 'Panjang 120 m', material: 'Beton', tahun: 1945, kondisi: 'Sedang', periksa: t('2026-08-22'), rawat: t('2026-06-14'), uji: t('2025-11-30'), pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Struktur BTP', catatan: 'Dinding utara lembap, perlu perbaikan pelapisan.' },
      { kode: 'BG-003', nama: 'Gorong-gorong KM 15+200', lintas: 'Lintas Priok–Manggarai', km: 'KM 15+200', jenis: 'Gorong-gorong', jenisJembatan: '', bentang: '', bentangKe: '', bangunanAtas: 'Beton', bangunanBawah: 'Beton', ukuran: '2 unit Ø 150 cm', material: 'Beton', tahun: 2005, kondisi: 'Rusak Ringan', periksa: t('2026-07-05'), rawat: t('2026-05-20'), uji: t('2025-10-05'), pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Struktur BTP', catatan: 'Endapan lumpur menyempitkan aliran, perlu pengerukan.' },
      { kode: 'BG-004', nama: 'Dinding Penahan KM 48+700', lintas: 'Lintas Batavia–Sukabumi', km: 'KM 48+700', jenis: 'Dinding Penahan', jenisJembatan: '', bentang: '', bentangKe: '', bangunanAtas: 'Beton', bangunanBawah: 'Beton', ukuran: 'Panjang 60 m × Tinggi 4 m', material: 'Beton', tahun: 1998, kondisi: 'Rusak Berat', periksa: t('2026-04-10'), rawat: t('2026-02-15'), uji: t('2025-08-20'), pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Tidak Aktif', petugas: 'Tim Struktur BTP', catatan: 'Retak memanjang dan miring 3 cm — perlu penanganan segera.' },
      { kode: 'BG-005', nama: 'BH 02', lintas: 'Lintas Medan–Belawan', km: 'KM 1+822', jenis: 'Jembatan', jenisJembatan: 'Baja', bentang: '5 m', bentangKe: '1', bangunanAtas: 'Ras. dl', bangunanBawah: 'Beton', ukuran: '5 m × 4 m', material: 'Baja', tahun: 1995, kondisi: 'Baik', periksa: t('2026-11-28'), rawat: t('2026-10-05'), uji: t('2026-09-01'), pPeriksa: 3, pRawat: 6, pUji: 12, status: 'Aktif', petugas: 'Tim Struktur BTP', catatan: 'Struktur baja stabil — pengecatan anti-karat dijadwalkan.' }
    ],
    rawan: [
      { kode: 'RW-001', nama: 'Km 12+800 Sei Mencirim', lintas: 'Lintas Belawan–Tanjungbalai', km: 'KM 12+800', jenis: 'Banjir', tingkat: 'Tinggi', wilayah: 'Deli Serdang', keterangan: 'Genangan hingga 40 cm saat hujan deras — pemantauan harian pada musim hujan.', status: 'Aktif', kondisi: 'Sedang', periksa: t('2026-12-05'), rawat: t('2026-11-01'), uji: t('2026-10-01'), pPeriksa: 1, pRawat: 6, pUji: 12, petugas: 'Tim Lintas BTP', catatan: '' },
      { kode: 'RW-002', nama: 'Tebing Km 65+400', lintas: 'Lintas Medan–Tebing Tinggi', km: 'KM 65+400', jenis: 'Longsor', tingkat: 'Sedang', wilayah: 'Tebing Tinggi', keterangan: 'Rawan longsor tebing setelah hujan panjang — pasang rambu peringatan.', status: 'Aktif', kondisi: 'Baik', periksa: t('2026-11-20'), rawat: t('2026-09-15'), uji: t('2026-08-01'), pPeriksa: 3, pRawat: 6, pUji: 12, petugas: 'Tim Struktur BTP', catatan: '' },
      { kode: 'RW-003', nama: 'Km 96+100 Pematangsiantar', lintas: 'Lintas Medan–Kisaran', km: 'KM 96+100', jenis: 'Ambles', tingkat: 'Tinggi', wilayah: 'Simalungun', keterangan: 'Amblesan badan jalan rel — penanganan perkerasan bertahap.', status: 'Aktif', kondisi: 'Rusak Ringan', periksa: t('2026-08-15'), rawat: t('2026-10-25'), uji: t('2026-05-10'), pPeriksa: 3, pRawat: 6, pUji: 12, petugas: 'Tim Lintas BTP', catatan: '' },
      { kode: 'RW-004', nama: 'Perlintasan Km 22+500', lintas: 'Lintas Belawan–Tanjungbalai', km: 'KM 22+500', jenis: 'Kecelakaan Perlintasan', tingkat: 'Sedang', wilayah: 'Kota Medan', keterangan: 'Frekuensi kendaraan tinggi — pengawasan PLP pada jam sibuk.', status: 'Aktif', kondisi: 'Baik', periksa: t('2026-12-10'), rawat: t('2026-11-15'), uji: t('2026-11-01'), pPeriksa: 1, pRawat: 6, pUji: 12, petugas: 'Tim Signaling BTP', catatan: '' }
    ]
  };
}

function muatContoh() {
  if (!confirm('Muat data contoh?\n\nData yang sudah ada akan DIGANTI oleh data contoh. Lanjutkan?')) return;
  STATE.data = dataContoh();
  URUT_TAB.forEach(function (t) { STATE.urutan[t] = []; });
  simpanLokal();
  render();
  toast('Data contoh dimuat ✓', 'sukses');
  autoPush();
}

/* =========================== PENCARIAN GLOBAL (HEADER) =========================== */

function sembunyikanHasilCari() {
  var panel = document.getElementById('hasilCari');
  if (panel) panel.hidden = true;
}

function cariGlobal(teks) {
  var panel = document.getElementById('hasilCari');
  if (!panel) return;
  var q = String(teks || '').trim().toLowerCase();
  if (q.length < 2) { panel.hidden = true; panel.innerHTML = ''; return; }

  var hasil = [];
  daftarSkema().forEach(function (sc) {
    STATE.data[sc.key].forEach(function (r) {
      var korpus = Object.keys(r).map(function (k) {
        if (k === '_auto' || (r._auto && r._auto[k])) return '';
        return String(r[k] === undefined || r[k] === null ? '' : r[k]);
      }).join(' ').toLowerCase();
      if (korpus.indexOf(q) >= 0) hasil.push({ sc: sc, r: r });
    });
  });
  hasil = hasil.slice(0, 8);

  panel.innerHTML = hasil.length
    ? hasil.map(function (x) {
        var kodeCari = nilaiTampil(x.r, 'kode') || '';
        var namaCari = nilaiTampil(x.r, 'nama') || '';
        var meta = '<span class="kode">' + escapeHtml(kodeCari || '-') + '</span> · ' +
          escapeHtml(x.r.lintas || '-') +
          (x.r.km ? ' · ' + escapeHtml(x.r.km) : '') +
          (x.r.kmAwal ? ' · ' + escapeHtml(x.r.kmAwal) + ' – ' + escapeHtml(x.r.kmAkhir || '') : '');
        return '<div class="hasil-baris" data-act="detail" data-tab="' + x.sc.key + '" data-id="' + x.r.id + '">' +
          '<span class="aset-ikon" style="width:32px;height:32px;font-size:15px">' + x.sc.ikon + '</span>' +
          '<span class="aset-isi"><span class="nm">' + escapeHtml(namaCari || kodeCari || '(tanpa nama)') + '</span>' +
          '<span class="aset-meta">' + meta + '</span></span>' +
          '<span class="aset-kanan" style="max-width:none">' + badgeKondisi(x.r.kondisi) + '</span>' +
          '</div>';
      }).join('')
    : '<div class="hasil-kosong">Tidak ada aset yang cocok dengan “' + escapeHtml(q) + '”</div>';
  panel.hidden = false;
}

/* =========================== BERITA (DJKA & Perkeretaapian) =========================== */

/* Cache berita otomatis disimpan terpisah agar tidak membebani data aset */
var LS_BERITA = 'bukuIndukBerita_v1';

/* --- Sumber berita. Ubah/tambah URL di sini bila ingin sumber lain --- */
var URL_DJKA = 'https://djka.kemenhub.go.id/post';
var URL_ANTARA = 'https://www.antaranews.com/tag/kereta-api';
var URL_BERITA_KERETA = 'https://news.google.com/rss/search?hl=id&gl=ID&ceid=ID:id&q=' +
  encodeURIComponent('kereta api OR perkeretaapian OR KRL OR LRT');
var URL_VIDEO = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCCyE95akWVl7A_QHqO28poQ';

var SUMBER_BERITA = [
  { k: 'djka', nama: 'DJKA', ikon: '🏛️', tautan: 'https://djka.kemenhub.go.id/post' },
  { k: 'kereta', nama: 'Berita Kereta', ikon: '🚄', tautan: 'https://www.antaranews.com/tag/kereta-api' },
  { k: 'video', nama: 'Video & Podcast', ikon: '🎬', tautan: 'https://www.youtube.com/channel/UCCyE95akWVl7A_QHqO28poQ' },
  { k: 'tambahan', nama: 'Tambahan Manual', ikon: '✏️', tautan: '' }
];

var BULAN_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
var BULAN_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
var beritaCache = { dipambil: 0, items: [], gagal: [] };

/* 'Des' / 'Dec' / 'Desember' -> indeks 0..11, -1 bila tidak dikenal */
function indeksBulan(s) {
  var k = String(s || '').slice(0, 3).toLowerCase();
  for (var i = 0; i < 12; i++) if (BULAN_EN[i].toLowerCase() === k) return i;
  for (var j = 0; j < 12; j++) if (BULAN_ID[j].toLowerCase() === k) return j;
  return -1;
}

function infoSumber(k) {
  for (var i = 0; i < SUMBER_BERITA.length; i++) if (SUMBER_BERITA[i].k === k) return SUMBER_BERITA[i];
  return SUMBER_BERITA[3];
}

function bersihTeks(s) {
  s = String(s === null || s === undefined ? '' : s);
  if (!s) return '';
  var t = '';
  try {
    var d = document.createElement('div');
    d.innerHTML = s;
    t = d.textContent || '';
  } catch (e) { t = ''; }
  if (!t) t = s.replace(/<[^>]*>/g, ' ');
  return t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ').trim();
}

/* '14 Dec 2026' / '2026-10-07 08:00:23' / 'December 14, 2026' -> '2026-12-14' */
function tanggalISO(s) {
  s = String(s === null || s === undefined ? '' : s).trim();
  if (!s) return '';
  var m = s.match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})/);
  if (m) {
    var b = indeksBulan(m[2]);
    if (b >= 0) return m[3] + '-' + String(b + 1).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0');
  }
  m = s.match(/([A-Za-z]{3})[a-z]*\s+(\d{1,2}),?\s+(\d{4})/);
  if (m) {
    var b2 = indeksBulan(m[1]);
    if (b2 >= 0) return m[3] + '-' + String(b2 + 1).padStart(2, '0') + '-' + String(m[2]).padStart(2, '0');
  }
  return toISO(s);
}

/* Nanti render memakai format Indonesia: '14 DES 2026' */
function tampilTanggal(iso) {
  var d = parseDate(iso);
  if (!d) return '';
  return String(d.getDate()).padStart(2, '0') + ' ' + BULAN_EN[d.getMonth()].toUpperCase() + ' ' + d.getFullYear();
}

/* ---- Pengambilan data lintas sumber (CORS-friendly) ---- */

/* parse opsional dipakai untuk menolak kandungan yang tidak sesuai
   (mis. HTML mentah bila CORS tidak memblokir langsung) */
async function ambilTeks(url, parse) {
  var kandidat = [
    { u: url, j: 'teks' },
    { u: 'https://r.jina.ai/' + url, j: 'teks' },
    { u: 'https://www.whateverorigin.org/get?url=' + encodeURIComponent(url), j: 'isi' }
  ];
  var galat = 'sumber tidak terjangkau';
  for (var i = 0; i < kandidat.length; i++) {
    try {
      var res = await fetch(kandidat[i].u, { cache: 'no-store', redirect: 'follow' });
      if (!res.ok) { galat = 'HTTP ' + res.status; continue; }
      var t = await res.text();
      if (kandidat[i].j === 'isi') { var j = JSON.parse(t); t = j && j.contents; }
      if (!t || t.length < 300) { galat = 'respons kosong'; continue; }
      if (!parse) return t;
      var hasil = parse(t);
      if (hasil && hasil.length) return hasil;
      galat = 'tidak ada berita terbaca';
    } catch (e) { galat = (e && e.message) || String(e); }
  }
  throw new Error(galat);
}

async function ambilRSS(url) {
  var kandidat = [
    { u: 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(url), j: 'json' },
    { u: 'https://www.whateverorigin.org/get?url=' + encodeURIComponent(url), j: 'isi' }
  ];
  var galat = 'RSS tidak terjangkau';
  for (var i = 0; i < kandidat.length; i++) {
    try {
      var res = await fetch(kandidat[i].u, { cache: 'no-store', redirect: 'follow' });
      if (!res.ok) { galat = 'HTTP ' + res.status; continue; }
      var t = await res.text();
      var daftar;
      if (kandidat[i].j === 'json') daftar = dariJSONRSS(JSON.parse(t));
      else {
        if (kandidat[i].j === 'isi') { var j = JSON.parse(t); t = j && j.contents; }
        daftar = dariXMLRSS(t);
      }
      if (daftar && daftar.length) return daftar;
      galat = 'tidak ada isi';
    } catch (e) { galat = (e && e.message) || String(e); }
  }
  throw new Error(galat);
}

function dariJSONRSS(j) {
  if (!j || j.status !== 'ok' || !Array.isArray(j.items)) throw new Error((j && j.message) || 'bukan JSON RSS valid');
  return j.items.map(function (d) {
    return {
      judul: bersihTeks(d.title),
      tautan: d.link || d.guid || '',
      tanggal: tanggalISO(d.pubDate || d.published || d.updated || ''),
      gambar: d.thumbnail || (d.enclosure && d.enclosure.link) || '',
      cuplikan: bersihTeks(d.description || '')
    };
  }).filter(function (x) { return x.judul && x.tautan; });
}

function teksEl(node, nama) {
  var e = node.getElementsByTagName(nama)[0];
  return e ? String(e.textContent || '').trim() : '';
}

function dariXMLRSS(xml) {
  var doc = new DOMParser().parseFromString(String(xml || ''), 'text/xml');
  var its = doc.getElementsByTagName('item');
  if (!its.length) its = doc.getElementsByTagName('entry');
  var out = [];
  for (var i = 0; i < its.length; i++) {
    var el = its[i];
    var tautan = '';
    var links = el.getElementsByTagName('link');
    for (var k = 0; k < links.length; k++) {
      tautan = links[k].getAttribute('href') || String(links[k].textContent || '').trim();
      if (tautan) break;
    }
    var gambar = '';
    var semua = el.getElementsByTagName('*');
    for (var g = 0; g < semua.length; g++) {
      var nm = semua[g].localName || semua[g].nodeName || '';
      if (nm === 'content' || nm === 'thumbnail' || nm === 'enclosure') {
        var u = semua[g].getAttribute('url') || semua[g].getAttribute('href') || '';
        if (/^https?:/.test(u)) { gambar = u; break; }
      }
    }
    out.push({
      judul: bersihTeks(teksEl(el, 'title')),
      tautan: tautan,
      tanggal: tanggalISO(teksEl(el, 'pubDate') || teksEl(el, 'published') || teksEl(el, 'updated')),
      gambar: gambar,
      cuplikan: bersihTeks(teksEl(el, 'description') || teksEl(el, 'summary') || teksEl(el, 'content'))
    });
  }
  return out.filter(function (x) { return x.judul && x.tautan; });
}

/* URL gambar terakhir pada satu potongan markdown (paling dekat dengan berita) */
function gambarTerakhir(t) {
  var re = /!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g, m, terakhir = '';
  while ((m = re.exec(t))) terakhir = m[1];
  return terakhir;
}

/* '10 jam lalu' / 'kemarin' -> perkiraan tanggal */
function tanggalRelatif(s) {
  s = String(s === null || s === undefined ? '' : s).trim().toLowerCase();
  if (!s) return '';
  var m = s.match(/^(\d+)\s+(menit|jam|hari)\s+lalu$/);
  var d = new Date();
  if (m) {
    var n = parseInt(m[1], 10) || 0;
    if (m[2] === 'hari') d.setDate(d.getDate() - n);
    else if (m[2] === 'jam') d.setHours(d.getHours() - n);
    else d.setMinutes(d.getMinutes() - n);
    return toISO(d);
  }
  if (s === 'kemarin') { d.setDate(d.getDate() - 1); return toISO(d); }
  if (s === 'hari ini') return toISO(d);
  return '';
}

/* Halaman daftar berita (DJKA / ANTARA) dikirim sebagai markdown:
   '## [Judul](tautan)' diikuti tanggal + cuplikan + gambar */
function parseDjka(md) {
  var teks = String(md || '');
  var re = /##\s*\[([^\]]+)\]\((https?:\/\/[^)\s]+)[^)]*\)/g;
  var kepala = [], m;
  while ((m = re.exec(teks))) kepala.push({ i: m.index, judul: m[1], tautan: m[2], akhir: m.index + m[0].length });

  var out = [];
  for (var n = 0; n < kepala.length; n++) {
    var a = kepala[n];
    var batas = n + 1 < kepala.length ? kepala[n + 1].i : teks.length;
    var sebelum = teks.slice(n === 0 ? 0 : kepala[n - 1].akhir, a.i);
    var sesudah = teks.slice(a.akhir, batas);

    /* DJKA: gambar tepat sebelum judul — ANTARA: gambar setelah cuplikan.
       Ambil gambar terakhir (paling dekat dengan berita) agar logo situs tidak ikut. */
    var img = gambarTerakhir(sesudah) || gambarTerakhir(sebelum);

    var baris = sesudah.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    var tgl = '', relatif = '', cuplikan = '';
    for (var i = 0; i < baris.length; i++) {
      var b = baris[i].replace(/^[\*\-]\s+/, '');
      if (!tgl && /^\d{1,2}\s+[A-Za-z]{3}\s+\d{4}/.test(b)) { tgl = b; continue; }
      if (!relatif && (/^\d+\s+(menit|jam|hari)\s+lalu$/i.test(b) || /^(kemarin|hari ini)$/i.test(b))) {
        relatif = b; continue;
      }
      if (!cuplikan && b.length > 60 && !/^[\!\[\*#>]/.test(b) && !/^https?:\/\//.test(b)) cuplikan = b;
    }
    if (!cuplikan) {
      for (var i2 = 0; i2 < baris.length; i2++) {
        var c = baris[i2].replace(/^[\*\-]\s+/, '');
        if (c.length > 40 && !/^[\!\[\*#>]/.test(c)) { cuplikan = c; break; }
      }
    }
    out.push({
      judul: bersihTeks(a.judul),
      tautan: a.tautan,
      tanggal: tanggalISO(tgl) || tanggalRelatif(relatif),
      gambar: img || '',
      cuplikan: bersihTeks(cuplikan)
    });
  }
  /* sisakan berita sungguhan: punya tanggal atau cuplikan panjang
     (judul menu navigasi seperti "Video", "Terpopuler" ikut terbaca dari halaman) */
  return out.filter(function (x) {
    return x.judul && x.tautan && (x.tanggal || (x.cuplikan && x.cuplikan.length >= 40));
  });
}

/* Berita perkeretaapian umum: ANTARA lebih dulu, Google News cadangan */
async function ambilBeritaKereta() {
  try {
    var a = await ambilTeks(URL_ANTARA, parseDjka);
    if (a && a.length) return a;
  } catch (e) { /* lanjut ke cadangan */ }
  return ambilRSS(URL_BERITA_KERETA);
}

/* ---- Cache harian ---- */

function cacheBasi(c) {
  if (!c || !c.dipambil || !Array.isArray(c.items)) return true;
  var n = new Date(), d = new Date(c.dipambil);
  if (isNaN(d.getTime())) return true;
  if (d.toDateString() !== n.toDateString()) return true;   /* berganti hari -> ambil ulang */
  return (n - d) > 6 * 3600 * 1000;                        /* atau sudah lebih dari 6 jam */
}

function bacaCacheBerita() {
  try { return JSON.parse(localStorage.getItem(LS_BERITA)) || null; } catch (e) { return null; }
}
function tulisCacheBerita(c) {
  try { localStorage.setItem(LS_BERITA, JSON.stringify(c)); } catch (e) { /* penuh — abaikan */ }
}

function gabungUnik(daftar) {
  var lihat = {}, out = [];
  daftar.forEach(function (x) {
    var k = x.tautan || x.judul;
    if (!k || lihat[k]) return;
    lihat[k] = 1;
    out.push(x);
  });
  return out;
}

async function muatBerita(paksa) {
  var c = bacaCacheBerita();
  if (c && Array.isArray(c.items)) beritaCache = c;
  if (!paksa && !cacheBasi(c)) { isiDaftarBerita(); return; }

  var w = document.getElementById('daftarBerita');
  if (w && !beritaCache.items.length) w.innerHTML = '<p class="berita-muat">⏳ Mengambil berita terbaru…</p>';

  var hasil = await Promise.allSettled([
    ambilTeks(URL_DJKA, parseDjka),
    ambilBeritaKereta(),
    ambilRSS(URL_VIDEO)
  ]);
  var kunci = ['djka', 'kereta', 'video'];
  var gabung = [], gagal = [];
  hasil.forEach(function (h, i) {
    if (h.status === 'fulfilled' && Array.isArray(h.value)) {
      h.value.forEach(function (x) { x.sumber = kunci[i]; gabung.push(x); });
    } else gagal.push(kunci[i]);
  });

  if (gabung.length) {
    beritaCache = { dipambil: Date.now(), items: gabungUnik(gabung), gagal: gagal };
    tulisCacheBerita(beritaCache);
  } else if (!beritaCache.items.length) {
    beritaCache = { dipambil: Date.now(), items: [], gagal: gagal };
  }
  isiDaftarBerita(gabung.length ? '' : 'Semua sumber berita sedang tidak dapat diakses — coba ⟳ Muat Ulang beberapa saat lagi.');
}

/* ---- Gabungan berita otomatis + tambahan manual ---- */

function semuaBerita() {
  var manual = (STATE.berita || []).map(function (b) {
    return Object.assign({}, b, { manual: true, sumber: b.sumber || 'tambahan' });
  });
  var otomatis = (beritaCache && beritaCache.items) || [];
  return manual.concat(otomatis).sort(function (a, b) {
    return String(b.tanggal || '').localeCompare(String(a.tanggal || ''));
  });
}

function kartuBerita(b) {
  var s = infoSumber(b.sumber);
  var tautan = b.tautan || '#';
  var target = ' target="_blank" rel="noopener"';
  var tgl = b.tanggal ? '<span class="kb-tgl">📅 ' + tampilTanggal(b.tanggal) + '</span>' : '';
  var aksi = b.manual
    ? '<span class="kb-manual">✏️ manual</span><button class="kb-hapus" data-act="berita-hapus" data-id="' +
      escapeHtml(b.id) + '" title="Hapus berita ini">🗑</button>'
    : '';
  /* Gambar berita bila ada (RSS/DJKA menyertakan thumbnail) */
  var gambar = b.gambar
    ? '<a class="kb-gambar" href="' + escapeHtml(tautan) + '"' + target + ' aria-hidden="true" tabindex="-1">' +
      '<img src="' + escapeHtml(b.gambar) + '" alt="" loading="lazy" ' +
      'onerror="this.parentElement.style.display=\'none\'"></a>'
    : '';
  return '<article class="kartu-berita">' +
    gambar +
    '<div class="kb-atas"><span class="kb-sumber">' + s.ikon + ' ' + escapeHtml(s.nama) + '</span>' + tgl + '</div>' +
    '<h3 class="kb-judul"><a href="' + escapeHtml(tautan) + '"' + target + '>' + escapeHtml(b.judul) + '</a></h3>' +
    (b.cuplikan ? '<p class="kb-ring">' + escapeHtml(b.cuplikan) + '</p>' : '') +
    '<div class="kb-kaki">' +
      '<a class="kb-tombol" href="' + escapeHtml(tautan) + '"' + target + '>Baca Selengkapnya</a>' +
      aksi +
    '</div>' +
  '</article>';
}

function kartuVideo(b) {
  var tautan = b.tautan || '#';
  var thumb = b.gambar || '';
  var gambar = thumb
    ? '<img src="' + escapeHtml(thumb) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
    : '<span class="kv-kosong">🎬</span>';
  return '<article class="kartu-video">' +
    '<a class="kv-gambar" href="' + escapeHtml(tautan) + '" target="_blank" rel="noopener" aria-label="Putar video">' +
      gambar + '<span class="kv-play" aria-hidden="true">▶</span>' +
    '</a>' +
    '<div class="kv-isi">' +
      (b.tanggal ? '<span class="kb-tgl">📅 ' + tampilTanggal(b.tanggal) + '</span>' : '') +
      '<h3 class="kb-judul"><a href="' + escapeHtml(tautan) + '" target="_blank" rel="noopener">' +
        escapeHtml(b.judul) + '</a></h3>' +
      '<div class="kb-kaki"><a class="kb-tombol" href="' + escapeHtml(tautan) + '" target="_blank" rel="noopener">Tonton</a>' +
        (b.manual ? '<span class="kb-manual">✏️ manual</span>' +
          '<button class="kb-hapus" data-act="berita-hapus" data-id="' + escapeHtml(b.id) + '">🗑</button>' : '') +
      '</div>' +
    '</div>' +
  '</article>';
}

/* Berita hanya ditampilkan sebagian dulu (sisanya lewat tombol show more) */
var BERITA_TAMPIL = 6;

function isiDaftarBerita(pesan) {
  var w = document.getElementById('daftarBerita');
  if (!w) return;
  var hl = document.getElementById('beritaHighlight');
  var jl = document.getElementById('judulLain');
  var v = document.getElementById('daftarVideo');
  var s = document.getElementById('beritaStatus');
  var lb = document.getElementById('beritaLebih');
  var f = STATE.beritaFilter || 'semua';
  var semua = semuaBerita();
  var pilih = semua.filter(function (b) { return f === 'semua' || b.sumber === f; });
  var video = pilih.filter(function (b) { return b.sumber === 'video'; });
  var bukanVideo = pilih.filter(function (b) { return b.sumber !== 'video'; });

  /* ---- 1) HIGHLIGHT berita DJKA (terbaru, utamakan yang bergambar) ---- */
  var djka = bukanVideo.filter(function (b) { return b.sumber === 'djka'; });
  var unggulan = djka.filter(function (b) { return !!b.gambar; }).slice(0, 3);
  if (!unggulan.length) unggulan = djka.slice(0, 3);
  var lain = bukanVideo.filter(function (b) { return unggulan.indexOf(b) < 0; });

  if (hl) {
    hl.innerHTML = unggulan.length
      ? '<h2 class="berita-subjudul">⭐ Highlight Berita DJKA</h2>' +
        '<div class="kartu-berita-grid kartu-highlight">' + unggulan.map(kartuBerita).join('') + '</div>'
      : '';
  }

  /* ---- 2) VIDEO & PODCAST — tepat di bawah highlight DJKA ---- */
  if (v) {
    v.innerHTML = (f === 'semua' || f === 'video')
      ? (video.length
          ? '<h2 class="berita-subjudul">🎬 Berita Video &amp; Podcast</h2>' +
            '<div class="kartu-video-grid">' + video.map(kartuVideo).join('') + '</div>'
          : '')
      : '';
  }

  /* ---- 3) BERITA LAINNYA — hanya sebagian, sisanya lewat tombol show more ---- */
  var buka = !!STATE.beritaBuka;
  var tampil = buka ? lain : lain.slice(0, BERITA_TAMPIL);

  if (jl) {
    jl.innerHTML = '📰 Berita Lainnya';
    jl.style.display = lain.length ? '' : 'none';
  }
  w.innerHTML = lain.length
    ? tampil.map(kartuBerita).join('')
    : ((unggulan.length || f === 'video') ? '' :
        '<p class="berita-kosong">Belum ada berita' + (f === 'semua' ? '' : ' pada kategori ini') + '. ' +
        'Tekan <b>⟳ Muat Ulang</b> atau <b>➕ Tambah Berita</b>.</p>');

  if (lb) {
    lb.innerHTML = lain.length > BERITA_TAMPIL
      ? (buka
          ? '<button class="btn berita-lebih-btn" data-act="berita-lebih">▲ Tampilkan lebih sedikit</button>'
          : '<button class="btn berita-lebih-btn" data-act="berita-lebih">▼ Tampilkan lebih banyak' +
            ' (' + (lain.length - tampil.length) + ' lagi)</button>')
      : '';
  }

  if (v) {
    v.innerHTML = (f === 'semua' || f === 'video')
      ? (video.length
          ? '<h2 class="berita-subjudul">🎬 Berita Video &amp; Podcast</h2>' +
            '<div class="kartu-video-grid">' + video.map(kartuVideo).join('') + '</div>'
          : '')
      : '';
  }

  if (s) {
    var t = beritaCache && beritaCache.dipambil ? new Date(beritaCache.dipambil) : null;
    var jam = t ? String(t.getHours()).padStart(2, '0') + '.' + String(t.getMinutes()).padStart(2, '0') : '-';
    var kini = semua.length;
    s.innerHTML = (pesan ? '<span class="bs-gagal">⚠ ' + escapeHtml(pesan) + '</span> · ' : '') +
      'Terakhir diperbarui: <b>' + (t ? tampilTanggal(t.toISOString()) + ' ' + jam : 'belum pernah') +
      '</b> · ' + kini + ' berita · otomatis setiap hari' +
      (STATE.beritaFilter !== 'semua'
        ? ' · <button class="bs-reset" data-act="berita-filter" data-f="semua">tampilkan semua</button>'
        : '');
  }
}

/* ---- Tambah / ubah berita manual ---- */

function bukaFormBerita(id) {
  var b = null;
  if (id) {
    var arr = STATE.berita || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) b = arr[i];
  }
  var sumber = SUMBER_BERITA.map(function (x) {
    return '<option value="' + x.k + '"' + (b && b.sumber === x.k ? ' selected' : '') + '>' +
      x.ikon + ' ' + x.nama + '</option>';
  }).join('');

  bukaModal(
    '<div class="modal-kotak">' +
      '<h2>' + (b ? '✏️ Ubah Berita' : '➕ Tambah Berita') + '</h2>' +
      '<p class="modal-hint">Berita ini ditambahkan manual dan tampil di bagian <b>📰 Berita</b> ' +
        'paling bawah halaman Beranda. ' +
        'Sisanya (DJKA, Berita Kereta, Video) diambil otomatis setiap hari.</p>' +
      '<form id="formBerita" class="form-grid">' +
        '<label>Judul berita *<input name="judul" required maxlength="200" value="' +
          escapeHtml(b ? b.judul : '') + '" placeholder="Contoh: BTP Medan gelar pemeriksaan berkala lintas"></label>' +
        '<div class="dua">' +
          '<label>Tanggal<input name="tanggal" type="date" value="' + escapeHtml(b ? b.tanggal : toISO(new Date())) + '"></label>' +
          '<label>Kategori<select name="sumber">' + sumber + '</select></label>' +
        '</div>' +
        '<label>Tautan (URL berita)<input name="tautan" type="url" value="' +
          escapeHtml(b ? b.tautan : '') + '" placeholder="https://…"></label>' +
        '<label>URL gambar / thumbnail<input name="gambar" type="url" value="' +
          escapeHtml(b ? b.gambar : '') + '" placeholder="https://… (opsional — untuk kartu video)"></label>' +
        '<label>Cuplikan<textarea name="cuplikan" rows="3" maxlength="400" ' +
          'placeholder="Ringkasan singkat berita (opsional)">' + escapeHtml(b ? b.cuplikan : '') + '</textarea></label>' +
        '<div class="form-aksi">' +
          '<button type="button" class="btn" data-act="tutup">Batal</button>' +
          '<button type="submit" class="btn utama">Simpan Berita</button>' +
        '</div>' +
      '</form>' +
    '</div>'
  );

  document.getElementById('formBerita').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = ev.target;
    var judul = f.judul.value.trim();
    if (!judul) { toast('Judul berita wajib diisi', 'gagal'); return; }
    var rek = {
      id: (b && b.id) || uid(),
      judul: judul,
      tanggal: f.tanggal.value ? toISO(f.tanggal.value) : '',
      sumber: f.sumber.value,
      tautan: f.tautan.value.trim(),
      gambar: f.gambar.value.trim(),
      cuplikan: f.cuplikan.value.trim()
    };
    if (b) {
      for (var i = 0; i < STATE.berita.length; i++) if (STATE.berita[i].id === b.id) STATE.berita[i] = rek;
    } else STATE.berita.unshift(rek);
    simpanLokal();
    tutupModal();
    isiDaftarBerita();
    toast(b ? 'Berita diubah ✓' : 'Berita ditambahkan ✓', 'sukses');
  });
}

/* =========================== PETA LINTAS (Google My Maps) =========================== */

var PETA_MID = '1W_GJ9vG2QvQLArT9JX6siCOt6Cn9zmE';
var PETA_KML = 'https://www.google.com/maps/d/kml?mid=' + PETA_MID + '&forcekml=1';
var PETA_EMBED = 'https://www.google.com/maps/d/embed?mid=' + PETA_MID;
var PETA_TAUTAN = 'https://www.google.com/maps/d/viewer?mid=' + PETA_MID;
var petaState = { w: null, peta: null, memuat: false };
var petaKml = { teks: '', waktu: 0 };   /* KML disimpan 10 menit agar tak diunduh ulang tiap dibuka */

/* Peta tidak dipasang penuh di Beranda — hanya kartu pintu masuknya */
function petaUndang() {
  /* Garis rute + titik berhenti sebagai hiasan pojok */
  var dekor =
    '<svg class="peta-dekor" viewBox="0 0 640 230" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<path d="M-30 176 C 90 84, 200 206, 330 122 S 530 44, 670 116" fill="none" ' +
        'stroke="#8fd0ff" stroke-width="3.5" stroke-dasharray="13 9" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M-30 214 C 140 152, 260 240, 430 172 S 600 132, 670 164" fill="none" ' +
        'stroke="#ffffff" stroke-width="2" stroke-dasharray="6 11" opacity=".22"/>' +
      '<circle cx="126" cy="128" r="8.5" fill="#ffd54a"/>' +
      '<circle cx="330" cy="122" r="8.5" fill="#4ade80"/>' +
      '<circle cx="526" cy="74" r="8.5" fill="#ff8a65"/>' +
    '</svg>';

  return '<section class="peta-seksi">' +
    '<div class="peta-kartu">' +
      dekor +
      '<div class="peta-kartu-isi">' +
        '<span class="peta-kartu-ikon" aria-hidden="true">🗺️</span>' +
        '<div class="peta-kartu-teks">' +
          '<h2>Peta Lintas Jaringan</h2>' +
          '<p>Trase aktif &amp; nonaktif, stasiun, bangunan hikmat, dan titik aset perlintasan ' +
            '— tersinkron dengan Google My Maps <b>"peta lintas"</b>.</p>' +
        '</div>' +
        '<div class="peta-kartu-aksi">' +
          '<button class="peta-buka" data-act="peta-buka">🗺️ Buka Peta Lintas Jaringan</button>' +
          '<a class="peta-tautan peta-tautan-tipis" href="' + PETA_TAUTAN + '" target="_blank" rel="noopener">' +
            '↗ Google My Maps</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</section>';
}

function htmlPeta(tanpaKepala) {
  return '<section class="peta-seksi">' +
    (tanpaKepala ? '' :
    '<div class="poster-kepala">' +
      '<h2>🗺️ Peta Lintas Jaringan</h2>' +
      '<span class="poster-hint">disinkronkan dengan Google My Maps "peta lintas" — trase aktif, nonaktif, & titik aset perlintasan</span>' +
    '</div>') +
    '<div class="peta-bungkus" id="petaPeta"><p class="peta-muat">⏳ Memuat peta…</p></div>' +
    '<div class="peta-kaki">' +
      '<a class="peta-tautan" href="' + PETA_TAUTAN + '" target="_blank" rel="noopener">↗ Buka di Google My Maps</a>' +
      '<span class="peta-hint">Geser/zoom peta, buka lapisan di kanan atas, klik titik untuk detail perlintasan.</span>' +
    '</div>' +
  '</section>';
}

function muatLeaflet() {
  return new Promise(function (resolve, reject) {
    if (window.L) { resolve(window.L); return; }
    var selesai = false;
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);
    var s = document.createElement('script');
    s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    s.onload = function () { if (!selesai) { selesai = true; resolve(window.L); } };
    s.onerror = function () { if (!selesai) { selesai = true; reject(new Error('Leaflet gagal dimuat')); } };
    document.head.appendChild(s);
    setTimeout(function () { if (!selesai) { selesai = true; reject(new Error('Leaflet waktu habis')); } }, 20000);
  });
}

function kmlWarna(hex) {
  hex = String(hex || '').trim();
  if (hex.length !== 8) return '#17607a';
  var bb = parseInt(hex.substr(2, 2), 16), gg = parseInt(hex.substr(4, 2), 16), rr = parseInt(hex.substr(6, 2), 16);
  if (isNaN(rr) || isNaN(gg) || isNaN(bb)) return '#17607a';
  return '#' + [rr, gg, bb].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
}

function bacaKoordinat(geom) {
  var c = geom.getElementsByTagName('coordinates')[0];
  if (!c) return [];
  return String(c.textContent || '').trim().split(/\s+/).map(function (p) {
    var a = p.split(',');
    return [parseFloat(a[1]), parseFloat(a[0])];
  }).filter(function (x) { return !isNaN(x[0]) && !isNaN(x[1]) && Math.abs(x[0]) <= 90 && Math.abs(x[1]) <= 180; });
}

function namaFolder(pm) {
  var p = pm.parentElement;
  while (p) {
    if (p.nodeName === 'Folder') {
      var n = p.getElementsByTagName('name')[0];
      return n ? String(n.textContent || '').trim() : '';
    }
    p = p.parentElement;
  }
  return '';
}

/* Terima koordinat apa pun (x=lat atau x=lon) -> [lat, lon] */
function deteksiLatLon(a, b) {
  var x = parseFloat(String(a).replace(',', '.'));
  var y = parseFloat(String(b).replace(',', '.'));
  if (isNaN(x) || isNaN(y)) return null;
  if (Math.abs(x) <= 90 && Math.abs(y) <= 180 && Math.abs(y) > 90) return [x, y];
  if (Math.abs(y) <= 90 && Math.abs(x) <= 180 && Math.abs(x) > 90) return [y, x];
  if (Math.abs(x) <= 90 && Math.abs(y) <= 90) return [x, y];
  return null;
}

function parseKML(teks) {
  var doc = new DOMParser().parseFromString(String(teks || ''), 'text/xml');
  var warna = {};
  Array.prototype.forEach.call(doc.getElementsByTagName('Style'), function (st) {
    var id = st.getAttribute('id');
    if (!id) return;
    var ls = st.getElementsByTagName('LineStyle')[0];
    var c = ls && ls.getElementsByTagName('color')[0];
    var w = ls && ls.getElementsByTagName('width')[0];
    warna[id] = {
      warna: c ? kmlWarna(c.textContent) : '#17607a',
      tebal: w ? (parseFloat(w.textContent) || 2.5) : 2.5
    };
  });

  var grup = {};
  Array.prototype.forEach.call(doc.getElementsByTagName('Placemark'), function (pm) {
    var folder = namaFolder(pm) || 'Lainnya';
    var nm = pm.getElementsByTagName('name')[0];
    var ds = pm.getElementsByTagName('description')[0];
    var su = pm.getElementsByTagName('styleUrl')[0];
    var sid = su ? String(su.textContent || '').replace(/^#/, '') : '';
    var geoms = [];
    ['LineString', 'Point', 'Polygon', 'MultiGeometry'].forEach(function (tipe) {
      Array.prototype.forEach.call(pm.getElementsByTagName(tipe), function (g) { geoms.push({ tipe: tipe, g: g }); });
    });
    if (!geoms.length) return;
    if (!grup[folder]) grup[folder] = [];
    grup[folder].push({
      nama: nm ? String(nm.textContent || '').trim() : '',
      deskripsi: ds ? bersihTeks(ds.textContent) : '',
      gaya: warna[sid] || { warna: '#17607a', tebal: 2.5 },
      geoms: geoms
    });
  });
  return grup;
}

async function muatPeta() {
  var w = document.getElementById('petaPeta');
  if (!w || petaState.w === w) return;
  petaState.w = w;
  if (petaState.peta) { try { petaState.peta.remove(); } catch (e) { /* abaikan */ } petaState.peta = null; }

  var teksKml = '';
  if (petaKml.teks && Date.now() - petaKml.waktu < 600000) {
    teksKml = petaKml.teks;                    /* masih segar — pakai simpanan */
  } else {
    try {
      var res = await fetch(PETA_KML, { cache: 'no-store' });
      if (!res.ok) throw new Error('KML HTTP ' + res.status);
      teksKml = await res.text();
      if (teksKml) petaKml = { teks: teksKml, waktu: Date.now() };
    } catch (e) { teksKml = petaKml.teks || ''; }
  }

  var L = null;
  try { L = await muatLeaflet(); } catch (e) { L = null; }

  if (!L || !teksKml || document.getElementById('petaPeta') !== w) {
    w.innerHTML = '<iframe class="peta-frame" src="' + PETA_EMBED + '" loading="lazy" ' +
      'title="Peta Lintas Jaringan Kereta Api"></iframe>';
    return;
  }

  var grup = parseKML(teksKml);
  var daftarFolder = Object.keys(grup);
  if (!daftarFolder.length) {
    w.innerHTML = '<iframe class="peta-frame" src="' + PETA_EMBED + '" loading="lazy" ' +
      'title="Peta Lintas Jaringan Kereta Api"></iframe>';
    return;
  }

  var peta = L.map(w, { scrollWheelZoom: true, preferCanvas: true });
  petaState.peta = peta;
  /* Peta dasar: OpenStreetMap sering memblokir tile dari aplikasi lokal (403),
     jadi dipakai CARTO lebih dulu, lalu Esri, baru OSM sebagai cadangan. */
  var petaDasar = [
    {
      url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png',
      sub: 'abc',
      atr: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &middot; &copy; <a href="https://carto.com/attributions">CARTO</a>'
    },
    {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      sub: 'abc',
      atr: 'Esri, HERE, Garmin, OpenStreetMap contributors, Microso'
    },
    {
      url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      sub: 'abc',
      atr: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }
  ];
  function pasangDasar(i) {
    if (i >= petaDasar.length || document.getElementById('petaPeta') !== w) return;
    var d = petaDasar[i];
    var layer = L.tileLayer(d.url, { subdomains: d.sub, maxZoom: 18, attribution: d.atr, minZoom: 4 });
    var gagal = 0;
    layer.on('tileerror', function () {
      gagal++;
      if (gagal < 4) return;            /* beberapa tile gagal masih wajar */
      try { peta.removeLayer(layer); } catch (e) { /* abaikan */ }
      pasangDasar(i + 1);               /* ganti penyedia tile */
    });
    layer.addTo(peta);
  }
  pasangDasar(0);

  var overlay = {};
  var batas = [];
  daftarFolder.forEach(function (fn) {
    var lg = L.layerGroup();
    grup[fn].forEach(function (pl) {
      pl.geoms.forEach(function (geo) {
        var koordinat = bacaKoordinat(geo.g);
        if (!koordinat.length) return;
        if (geo.tipe === 'LineString') {
          L.polyline(koordinat, { color: pl.gaya.warna, weight: pl.gaya.tebal, opacity: 0.9 })
            .bindPopup('<b>' + escapeHtml(pl.nama || fn) + '</b>' + (pl.deskripsi ? '<br>' + escapeHtml(pl.deskripsi) : ''))
            .addTo(lg);
          koordinat.forEach(function (c) { batas.push(c); });
        } else if (geo.tipe === 'Point') {
          L.circleMarker(koordinat[0], { radius: 5, color: pl.gaya.warna, fillColor: pl.gaya.warna, fillOpacity: 0.85, weight: 1.5 })
            .bindPopup('<b>' + escapeHtml(pl.nama || fn) + '</b>' + (pl.deskripsi ? '<br>' + escapeHtml(pl.deskripsi) : ''))
            .addTo(lg);
          batas.push(koordinat[0]);
        } else if (geo.tipe === 'Polygon') {
          L.polygon(koordinat, { color: pl.gaya.warna, weight: 1.5, fillOpacity: 0.25 })
            .bindPopup('<b>' + escapeHtml(pl.nama || fn) + '</b>')
            .addTo(lg);
          koordinat.forEach(function (c) { batas.push(c); });
        }
      });
    });
    overlay[fn] = lg;
  });

  /* Titik aset perlintasan milik aplikasi */
  var aset = L.layerGroup();
  var jmlAset = 0;
  (STATE.data.perlintasan || []).forEach(function (r) {
    var ll = deteksiLatLon(r.coordX, r.coordY);
    if (!ll) return;
    jmlAset++;
    var isi = '<b>' + escapeHtml(nilaiTampil(r, 'nama') || nilaiTampil(r, 'kode') || 'Perlintasan') + '</b>';
    if (r.km) isi += '<br>KM ' + escapeHtml(r.km);
    if (r.lintas) isi += '<br>' + escapeHtml(r.lintas);
    if (r.status) isi += '<br>Status: ' + escapeHtml(r.status);
    L.circleMarker(ll, { radius: 6, color: '#b23a30', fillColor: '#e2564a', fillOpacity: 0.9, weight: 2 })
      .bindPopup(isi)
      .addTo(aset);
    batas.push(ll);
  });
  if (jmlAset) overlay['📍 Aset Perlintasan (' + jmlAset + ')'] = aset;

  Object.keys(overlay).forEach(function (k) { overlay[k].addTo(peta); });
  L.control.layers(null, overlay, { collapsed: false, position: 'topright' }).addTo(peta);

  if (batas.length) peta.fitBounds(L.latLngBounds(batas), { padding: [24, 24] });
  else peta.setView([-1.5, 110], 5);

  setTimeout(function () { peta.invalidateSize(); }, 250);
}

/* =========================== EVENT =========================== */

function init() {
  muatLokal();
  try {
    var q = new URLSearchParams(window.location.search).get('halaman');
    var diizinkan = ['beranda', 'profil', 'buku', 'dashboard', 'berita'].concat(URUT_TAB);
    if (q && diizinkan.indexOf(q) >= 0) STATE.tab = q;
  } catch (e) { /* file:// tanpa query — abaikan */ }
  render();
  if (urlSheet()) {
    setSync('warn', 'Memeriksa koneksi…');
    tarikData(false);
  } else {
    setSync('', 'Penyimpanan lokal (belum tersambung Sheets)');
  }

  /* Kembali ke tab/halaman ini -> baca ulang baris 1 Spreadsheet, sehingga
     bila kolom digeser di Google Sheets tabel web ikut bergeser sendiri. */
  function sinkronHalus() {
    if (!urlSheet() || tarikJalan || pushTimer) return;
    if (document.hidden) return;
    if (Date.now() - tarikTerakhir < 8000) return;
    var lat = document.getElementById('modalLatar');
    if (lat && lat.classList.contains('buka')) return;
    var a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
    tarikData(false, true);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) sinkronHalus(); });
  window.addEventListener('focus', sinkronHalus);

  document.addEventListener('click', function (ev) {
    if (!ev.target.closest('.cari-global')) sembunyikanHasilCari();
    var el = ev.target.closest('[data-act]');
    if (!el || el.tagName === 'TR') return;
    var act = el.getAttribute('data-act');
    var tab = el.getAttribute('data-tab') || STATE.tab;
    var id = el.getAttribute('data-id');

    if (act === 'tab') { STATE.tab = el.getAttribute('data-tab'); render(); window.scrollTo({ top: 0 }); }
    else if (act === 'bab') { STATE.bab = el.getAttribute('data-bab'); isiBuku(); }
    else if (act === 'csv') { eksporCSV(); }
    else if (act === 'editprofil') { bukaProfil(); }
    else if (act === 'simpanprofil') { simpanProfil(); }
    else if (act === 'scrollke') {
      var tujuan = document.getElementById(el.getAttribute('data-ke'));
      if (tujuan) tujuan.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    else if (act === 'peta-buka') {
      /* Peta dibuka sebagai modal — peta tidak dipasang penuh di Beranda */
      bukaModal(
        '<div class="modal-kepalan"><div>' +
          '<h3>🗺️ Peta Lintas Jaringan</h3>' +
          '<div class="sub">Disinkronkan dengan Google My Maps "peta lintas" — trase aktif, nonaktif, dan titik aset perlintasan</div>' +
        '</div><button class="tutup" data-act="tutup">✕</button></div>' +
        '<div class="modal-badan peta-modal-badan">' + htmlPeta(true) + '</div>' +
        '<div class="modal-kaki"><button class="btn btn-ghost" data-act="tutup">Tutup</button></div>'
      );
      muatPeta();
      /* Leaflet butuh ukuran kontainer yang sudah final (modal masih animasi) */
      setTimeout(function () {
        if (!petaState.peta) return;
        try { petaState.peta.invalidateSize(); } catch (e) { /* abaikan */ }
      }, 480);
    }
    else if (act === 'detail') { sembunyikanHasilCari(); bukaDetail(tab, id); }
    else if (act === 'tambah') { if (STATE.tab === 'dashboard') STATE.tab = el.getAttribute('data-tab') || 'stasiun'; bukaForm(el.getAttribute('data-tab') || STATE.tab, null); }
    else if (act === 'edit') { tutupModal(); bukaForm(tab, id); }
    else if (act === 'hapus') { hapusData(tab, id); }
    else if (act === 'ekspor') { eksporExcel(); }
    else if (act === 'impor') { document.getElementById('fileImpor').click(); }
    else if (act === 'cetak') { window.print(); }
    else if (act === 'sinkron') { tarikData(true); }
    else if (act === 'pengaturan') { bukaPengaturan(); }
    else if (act === 'edittoks') { bukaEditTeks(); }
    else if (act === 'resetlabel') {
      STATE.label = {};
      URUT_TAB.forEach(function (t) { STATE.label[t] = {}; STATE.urutan[t] = []; });
      simpanLokal();
      tutupModal();
      render();
      toast('Nama kolom dikembalikan ke bawaan ✓', 'sukses');
    }
    else if (act === 'simpanTeks') { simpanTeks(); }
    else if (act === 'poster') { geserPoster(parseInt(el.getAttribute('data-arah'), 10) || 0); }
    else if (act === 'poster-ke') { kePoster(parseInt(el.getAttribute('data-i'), 10) || 0); }
    else if (act === 'fokuscari') {
      if (document.body && document.body.classList && document.body.classList.contains('hal-beranda')) {
        document.body.classList.add('cari-buka');
      }
      var ci = document.getElementById('cariGlobal');
      if (ci) { ci.focus(); ci.scrollIntoView({ block: 'nearest' }); }
    }
    else if (act === 'tutup') { tutupModal(); }
    else if (act === 'contoh') { tutupModal(); muatContoh(); }
    else if (act === 'simpanurl') {
      STATE.url = document.getElementById('inputUrl').value.trim();
      simpanLokal();
      setSync(urlSheet() ? 'ok' : '', urlSheet() ? 'Tersambung Google Sheets ✓' : 'Penyimpanan lokal');
      toast('URL disimpan ✓', 'sukses');
    }
    else if (act === 'hubungkan') {
      STATE.url = document.getElementById('inputUrl').value.trim();
      simpanLokal();
      if (!urlSheet()) { toast('Isi dulu URL Web App', 'gagal'); return; }
      tarikData(false).then(function (ok) { if (ok) tutupModal(); });
    }
    else if (act === 'push') { dorongData(false); }
    else if (act === 'salinkode') {
      navigator.clipboard.writeText(KODE_APPS_SCRIPT).then(function () { toast('Kode Apps Script tersalin ✓', 'sukses'); });
    }
    else if (act === 'unduhgs') {
      var blob = new Blob([KODE_APPS_SCRIPT], { type: 'text/plain' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'apps-script.gs';
      a.click();
      URL.revokeObjectURL(a.href);
    }
    else if (act === 'hapussemua') {
      if (confirm('HAPUS SEMUA DATA di web ini?\n\nDisarankan Ekspor Excel terlebih dahulu sebagai cadangan.')) {
        URUT_TAB.forEach(function (t) { STATE.data[t] = []; STATE.urutan[t] = []; });
        simpanLokal();
        tutupModal();
        render();
        toast('Semua data dihapus');
      }
    }
    else if (act === 'berita-muat') {
      toast('Mengambil berita terbaru…');
      muatBerita(true);
    }
    else if (act === 'berita-lebih') {
      STATE.beritaBuka = !STATE.beritaBuka;
      isiDaftarBerita();
      if (!STATE.beritaBuka) {
        /* kembali mengecilkan -> gulir ke judul daftar agar tidak nyasar */
        var jl2 = document.getElementById('judulLain');
        if (jl2 && jl2.scrollIntoView) jl2.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    else if (act === 'berita-filter') {
      STATE.beritaFilter = el.getAttribute('data-f') || 'semua';
      STATE.beritaBuka = false;   /* ganti kategori -> kembali tampil ringkas */
      var semuaChip = document.querySelectorAll('.chip-berita');
      for (var ci2 = 0; ci2 < semuaChip.length; ci2++) {
        semuaChip[ci2].classList.toggle('aktif', semuaChip[ci2].getAttribute('data-f') === STATE.beritaFilter);
      }
      isiDaftarBerita();
    }
    else if (act === 'berita-tambah') { bukaFormBerita(null); }
    else if (act === 'berita-edit') { bukaFormBerita(id); }
    else if (act === 'berita-hapus') {
      if (confirm('Hapus berita tambahan ini?')) {
        STATE.berita = (STATE.berita || []).filter(function (b) { return b.id !== id; });
        simpanLokal();
        isiDaftarBerita();
        toast('Berita dihapus');
      }
    }
    else if (act === 'dasbor-filter') {
      var fk = el.getAttribute('data-f'), fv = el.getAttribute('data-v') || '';
      var flt = STATE.filter[tab];
      if (flt && fk) {
        flt[fk] = (flt[fk] === fv) ? '' : fv;   /* klik kartu yang sama = lepas filter */
        render();
      }
    }
    else if (act === 'dasbor-reset') {
      var frt = STATE.filter[tab];
      if (frt) {
        ['lintas', 'stasiun', 'km', 'kondisi', 'status', 'berkala', 'jenis'].forEach(function (k) { frt[k] = ''; });
        render();
      }
    }
    else if (act === 'sort') {
      var k = el.getAttribute('data-k');
      var s = STATE.sort[STATE.tab];
      if (s.k === k) s.dir = -s.dir; else { s.k = k; s.dir = 1; }
      render();
    }
  });

  /* Klik baris tabel -> detail (tombol aksi tidak memicu) */
  document.addEventListener('click', function (ev) {
    var tr = ev.target.closest('tr[data-act="detail"]');
    if (!tr || ev.target.closest('button')) return;
    bukaDetail(tr.getAttribute('data-tab') || STATE.tab, tr.getAttribute('data-id'));
  });

  /* Pencarian & filter */
  document.addEventListener('input', function (ev) {
    if (ev.target.id === 'cariInput') {
      STATE.filter[STATE.tab].q = ev.target.value;
      renderTabel(STATE.tab);
    }
    if (ev.target.id === 'cariGlobal') cariGlobal(ev.target.value);
    if (ev.target.id === 'bookSearch') cariBuku(ev.target.value);
  });

  document.addEventListener('change', function (ev) {
    var f = ev.target.getAttribute && ev.target.getAttribute('data-filter');
    if (f) {
      STATE.filter[STATE.tab][f] = ev.target.value;
      renderTabel(STATE.tab);
    }
    if (ev.target.id === 'fileImpor' && ev.target.files && ev.target.files[0]) {
      imporExcel(ev.target.files[0]);
      ev.target.value = '';
    }
  });

  /* Klik luar modal & tombol Esc */
  document.getElementById('modalLatar').addEventListener('click', function (ev) {
    if (ev.target.id === 'modalLatar') tutupModal();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') tutupModal();
  });
}

document.addEventListener('DOMContentLoaded', init);

