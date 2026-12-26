# 📒 BUKU INDUK ASET PRASARANA
### Balai Teknik Perkeretaapian — Ditjen Perkeretaapian — Kementerian Perhubungan

Web pengelolaan aset prasarana perkeretaapian yang **mudah diakses, mudah diperbarui, dan terhubung langsung dengan Google Spreadsheet maupun Microsoft Excel.**

---

## 📁 Isi Folder

### File utama (di folder ini)

| File | Fungsi |
|---|---|
| `index.html` | Halaman utama web — buka lewat localhost atau klik 2 kali |
| `app.js` | Logika web (tambah/ubah data, dasbor, hitung berkala, Excel, sinkron, teks beranda) |
| `style.css` | Tampilan / desain web |
| `server.js` | Server lokal sederhana (Node.js) agar web berjalan di **http://localhost:8080** |
| `jalankan-localhost.bat` | Klik 2 kali untuk menyalakan server lokal + membuka browser ke `http://localhost:8080` |
| `CARA_PAKAI.md` | Panduan ini |
| `template.html` | Pintu masuk lama → otomatis membuka halaman **Buku Induk** di `index.html` |

### Folder aset & kode

| Folder / File | Fungsi |
|---|---|
| `google-sheet/apps-script.gs` | Kode untuk Google Spreadsheet (ditempel sekali saja) |
| `aset/logo/logo-btp-medan.png` | **Logo resmi BTP Kelas I Medan (utama)** — dipakai logo besar hero Beranda, hero halaman lain, sampul buku, Profil, **ikon tab browser (favicon)** |
| `aset/logo/logo-btp-medan.svg` | Cadangan logo (vektor) bila PNG tidak ada |
| `aset/logo/logo-btp-medan.jpg` | Cadangan logo otomatis bila PNG/SVG tidak ada |
| `aset/logo/logo-kemenhub.svg` | Logo Kementerian Perhubungan (resmi, pojok kiri atas) |
| `aset/logo/logo-djka.svg` | Logo DJKA (resmi) |
| `aset/poster/` | Semua gambar poster beranda (10 poster bawaan: 3 balai + 7 infografis DJKA); poster baru ditaruh di sini |
| `aset/foto/latar-portal.jpg` | Foto latar hero Beranda (stasiun) di balik gradasi biru *Portal Prasarana* |

---

## 🗂 Menu / Halaman

**Menu atas (7 item):** Beranda · Profil · Stasiun · Data Jalan Rel · Perlintasan · Bangunan Hikmat · Daerah Rawan.

> **📰 Berita bukan menu** — isinya tampil sebagai halaman (bukan menu terpisah) di **paling bawah halaman Beranda**, lengkap dengan chip kategori, kartu berita, dan seksi Video & Podcast.

> Buku Induk & Dashboard sengaja **tidak ada di menu** — buka lewat tombol di hero Beranda (**📖 Buka Buku Induk** · **📊 Dashboard**) atau lewat `?halaman=buku` / `?halaman=dashboard`.

> **📊 Dasbor ringkas di tiap menu aset** — setiap halaman **Stasiun, Data Jalan Rel, Perlintasan, Bangunan Hikmat, dan Daerah Rawan** kini punya dasbor sendiri di atas tabel: kartu **Total Aset, Aktif, Tidak Aktif, Kondisi Baik, Perlu Perhatian, Sesuai Berkala, Terlambat Berkala**, grafik batang **Status Penggunaan / Kondisi / Kepatuhan Berkala**, plus info khas menu (total jalur & peron stasiun, panjang total jalur, jenis perlintasan/bangunan, tingkat rawan, jumlah lintas). **Klik kartu** untuk langsung menyaring tabel (mis. hanya yang *Aktif* atau *Tidak Aktif*); klik kartu yang sama atau **↺ Hapus filter** untuk menampilkan semua. Angka mengikuti isi Spreadsheet — status yang kosong di sheet tidak dihitung sebagai *Aktif*.

0. **🏠 Beranda** —
   - **Hero**: judul *Portal Prasarana / BTP Kelas I Medan*, uraian panjang, baris bahasa Inggris, logo BTP (memakai `aset/logo/logo-btp-medan.png` — logo resmi, cadangan SVG/JPG) + tombol Buku Induk di kolom kanan. Foto stasiun **`aset/foto/latar-portal.jpg`** tampil sebagai latar di belakang tulisan *Portal Prasarana* dan diblend dengan gradasi biru tua (kiri lebih gelap agar teks putih tetap terbaca, bawah memudar ke biru) — jadi latar birunya tidak polos.
   - **Pita Pengumuman berjalan** (tulisan berjalan) untuk berita terbaru balai.
   - **6 kartu ikon** (5 prasarana + **📰 Berita**) — 5 kartu prasarana membuka halamannya; kartu **📰 Berita** hanya menggulir ke bagian berita di bawah.
   - **📎 Poster sliding — tepat di bawah tulisan portal**: galeri sliding otomatis berisi **10 poster** (3 poster balai + **7 infografis DJKA**: STOP Menerobos Palang, Sepur Badug, KA Perintis di Indonesia, Kenapa Rel Tidak Dibuat Lurus, Cara Lapor SP4N-LAPOR, Wesel, Tunggu 'Aku' Sukses Lewat), lengkap dengan panah ‹ › dan titik navigasi; arahkan kursor untuk menjeda. Daftar posternya bisa diganti lewat kolom *Poster beranda* di jendela Edit Teks. Poster DJKA otomatis ditambahkan ke browser yang sudah tersimpan lama — dan poster yang Anda hapus **tidak dikembalikan**.
   - **🗺️ Peta Lintas Jaringan — kartu pintu masuk** (peta tidak dipasang penuh di Beranda): kartu biru dengan hiasan garis rute + titik berhenti di pojok, ikon 🗺️, dan tombol kuning **🗺️ Buka Peta Lintas Jaringan** yang membuka peta interaktif (Leaflet) di jendela popup — lengkap dengan tautan **↗ Google My Maps**. Isi peta tetap **disinkronkan dengan Google My Maps "peta lintas"**: seluruh folder/trase (Trase Aktif R54, Trase Aktif R42, Trase Nonaktif R54, Stasiun, lintas Medan–Belawan, JPL Lima Puluh–Rantau Prapat, Bangunan Hikmat, dst.) tampil sebagai lapisan yang bisa dinyalakan/dimatikan di kanan atas, plus **titik merah = data Perlintasan** dari aplikasi (popup KM, lintas, status). Peta dasar otomatis berganti bila diblokir (**CARTO → Esri → OpenStreetMap**), dan bila Leaflet gagal dimuat otomatis diganti embed Google Maps. KML di-cache 10 menit agar tidak diunduh ulang tiap dibuka.
   - **📰 Berita & Informasi — paling bawah halaman**: chip kategori (Semua · 🏛️ DJKA · 🚄 Berita Kereta · 🎬 Video & Podcast · ✏️ Tambahan Manual), baris status *Terakhir diperbarui · jumlah berita*, lalu **urutan tampilan**: **⭐ Highlight Berita DJKA** (3 berita DJKA terbaru — utamanya yang bergambar, kartu lebih besar) → **🎬 Berita Video & Podcast** → **📰 Berita Lainnya**. Daftar *Berita Lainnya* hanya menampilkan **6 kartu pertama**, sisanya lewat tombol **▼ Tampilkan lebih banyak (n lagi)**; tekan sekali lagi untuk **▲ Tampilkan lebih sedikit**. Kartu berita ikut **menampilkan gambar** bila sumber menyertakannya. Tombol **➕ Tambah Berita** dan **⟳ Muat Ulang** ada di pojok kanan atas bagian ini. Data diambil otomatis setiap hari (DJKA, ANTARA, YouTube DJKA) dan disimpan di browser.
   - Semua tulisan di halaman ini bisa diedit kapan saja — lihat *Tutorial Edit Teks Beranda* di bawah.

### ⛓️ Seksi Prasarana (5 kategori)
1. **🚉 Stasiun** — 21 kolom tampil / 25 isian:
   *Kode · Nama · Letak (KM) · Status · Kelas (Besar/Kecil/Kelas I–IV/Halte…) · Jumlah Jalur · Jumlah Peron · Jenis Persinyalan (termasuk SIL-02 NEXT G) · Jenis Pelayanan (termasuk Orang) · Peraga Sinyal · Jenis Wesel · Jumlah Unit Wesel · Jumlah Tiang Sinyal · Pendeteksi Sarana · Catu Daya · Kepemilikan · Kondisi · Terakhir Diperiksa / Dirawat / Uji · Kesesuaian Berkala.*
   > Stasiun kini **memakai jadwal berkala seperti kategori lain** (disatukan).
2. **🛤️ Data Jalan Rel** — ruas & **lengkung**:
   *Kode · Nama (ruas / Lengkung No 14) · Lintas · Jalur (Hulu/Hilir) · KM ML (Awal) · KM AL (Akhir) · Panjang · Jenis · Elektrifikasi · Batas Kecepatan · Jenis Rel (R42/R50/R54/R60) · Panjang Lengkung · Panjang Lengkung Alih · Panjang Total · Radius · Anak Panah · Pertinggian · Kondisi & jadwal berkala.*
3. **🚧 Perlintasan** — sebidang & tidak sebidang, **urut sesuai formulir resmi Ditjen Perkeretaapian**:
   *Kolom **NO** (nomor urut, otomatis) · **RESOR** · **LINTAS** · **PETAK JALUR** · **STASIUN ANTARA** · **KM/M** · **NO JPL LAMA** · **NO JPL BARU** · **BTP** · **DAOP** · **TITIK KOORDINAT-x / -y** · **STATUS** (DIAGUA PT KAI / PEMDA-SUBKH / PIRKAI-SWASTA / SWASTA YA / TIDAK DIAGUA) · **LUAR** (DIAGUA / TIDAK DIAGUA) · **JENIS PINTU** · **KONDISI PINTU** · **JUMLAH TREK** · **NAMA JALAN** · **KLASIFIKASI JALAN** · **LEBAR JALAN** · **PERKERASAN** · **KONDISI PERKERASAN** · **LALU LINTAS** · **LHR** · **JUMLAH KECELAKAAN** (satu kolom berisi jumlah kejadian — 28 kolom *KECELAKAAN 1–28* pada formulir lama digabung & dijumlahkan saat impor) — lalu data tambahan (Kode, Nama, Jenis, Status JPL, Penjagaan, Kelengkapan, Pengatur, Jam Operasional) dan Kondisi & jadwal berkala.*
4. **🏗️ Bangunan Hikmat** — jembatan, terowongan, gorong-gorong, box culvert, dinding penahan, underpass/overpass, saluran, **urut sesuai formulir resmi Ditjen Perkeretaapian**:
   *Kolom **NO** (nomor urut, otomatis) · **WILAYAH BTP/DADP/DIVRE** · **LINTAS/KILOMETER** · **NOMOR JEMBATAN KA (BH)** · **KILOMETER** · **JENIS JEMBATAN** (Baja/Beton/Pracetak) · **BENTANG (m¹)** · **BANGUNAN ATAS** · **BANGUNAN BAWAH** · **RM** · **JENIS BANTALAN** · **JUMLAH BANTALAN** · **KETERANGAN** — lalu data tambahan (Kode, Jenis Bangunan, Bentang Ke, Ukuran, Material, Tahun) dan Kondisi & jadwal berkala.*
5. **⚠️ Daerah Rawan** — lokasi rawan banjir, longsor, ambles, kecelakaan perlintasan:
   *Kode · Nama · Lintas · KM · Jenis · Tingkat Kerawanan · Wilayah · Keterangan & Tindak Lanjut · Kondisi · Terakhir Diperiksa / Dirawat / Uji · Kesesuaian Berkala · Status · Penanggung Jawab · Catatan.*

### 📖 Buku Induk — seperti file `template.html`, kini berfungsi penuh: **Daftar Isi 7 bab** di kiri,
   sampul, lalu isi bab:
   - **Bab I Pendahuluan** — latar belakang, maksud & tujuan, ruang lingkup, dasar penyusunan, istilah, cara pakai.
   - **Bab II Data Jalan Rel** · **Bab III Bangunan Hikmat** · **Bab IV Stasiun** · **Bab V Fasilitas Operasi**
     — tabel lengkap per kategori, **klik baris → detail aset**.
   - **Bab VI Kelaikan** — seluruh aset + status berkala (Sesuai / Terlambat / Belum / Belum Lengkap).
   - **Bab VII Lampiran** — rekap per kategori, per kondisi, daftar lintas, informasi balai, legenda status.
   - Fitur: **pencarian dalam bab**, **⬇ Ekspor CSV**, **🖨 Cetak**.
### 📊 Dashboard — ringkasan visual + ubah profil balai.

### 📰 Berita — bagian di paling bawah halaman Beranda (bukan menu terpisah)

Judul bagian: **"Berita Perkeretaapian"** — subjudul *Temukan berita terbaru dan informasi terkini seputar dunia perkeretaapian di Indonesia.* Tampilannya berurutan: **⭐ Highlight Berita DJKA** (3 kartu besar, bergambar) → **🎬 Berita Video & Podcast** (kartu thumbnail + tombol putar) → **📰 Berita Lainnya** (maksimal 6 kartu, sisanya lewat tombol *tampilkan lebih banyak*). Kartu berita menampilkan **gambar (bila ada) · sumber · tanggal · judul · cuplikan · tombol Baca Selengkapnya** (membuka artikel di tab baru).

**Sumber (diambil otomatis, tanpa perlu diapa-apakan):**

| Kategori chip | Sumber | Alamat |
|---|---|---|
| 🏛️ DJKA | Situs Ditjen Perkeretaapian | `djka.kemenhub.go.id/post` |
| 🚄 Berita Kereta | ANTARA News (tag *kereta-api*), cadangan Google News | `antaranews.com/tag/kereta-api` |
| 🎬 Video & Podcast | Kanal YouTube Ditjen Perkeretaapian | `youtube.com/channel/UCCyE95akWVl7A_QHqO28poQ` |
| ✏️ Tambahan Manual | Ditambahkan sendiri oleh Anda | — |

**Pembaruan otomatis:** hasil simpan di browser (localStorage) dan **diambil ulang bila tanggalnya sudah berganti atau sudah lebih dari 6 jam**. Tombol **⟳ Muat Ulang** memaksa ambil sekarang; baris status di bawah chip menampilkan *Terakhir diperbarui* + jumlah berita. Chip di atas menyaring kategori (Semua / DJKA / Berita Kereta / Video & Podcast / Tambahan Manual).

#### ➕ Cara menambahkan berita sendiri

1. Gulir ke paling bawah halaman **🏠 Beranda** — bagian **📰 Berita Perkeretaapian** (atau klik kartu **📰 Berita & Informasi** di portal).
2. Klik **➕ Tambah Berita**.
3. Isi:
   - **Judul berita** *(wajib)*
   - **Tanggal** — otomatis hari ini, bisa diganti
   - **Kategori** — pilih `✏️ Tambahan Manual` (tampil sebagai kartu berita) atau `🎬 Video & Podcast` (tampil sebagai kartu thumbnail + tombol putar)
   - **Tautan (URL berita)** — alamat yang dibuka saat judul / *Baca Selengkapnya* diklik
   - **URL gambar / thumbnail** — untuk kartu video isi dengan tautan gambar (mis. `https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg`)
   - **Cuplikan** — ringkasan singkat (opsional)
4. **Simpan Berita** → langsung muncul di daftar dan tersimpan di browser.

Menghapus: tombol **🗑** pada kartu berita/video tambahan (kartu bertanda *✏️ manual*). Mengubah: buka lagi lewat **➕ Tambah Berita** → isi ulang.

> **Menambah/mengganti sumber otomatis:** ubah konstanta `URL_DJKA`, `URL_ANTARA`, `URL_BERITA_KERETA`, `URL_VIDEO` dan daftar `SUMBER_BERITA` di bagian *BERITA* pada `app.js`, lalu simpan.

### Kolom berkala di SEMUA kategori (termasuk Stasiun & Daerah Rawan)
- **Kondisi**: Baik / Sedang / Rusak Ringan / Rusak Berat / Rusak Total
- **Terakhir Diperiksa · Terakhir Dirawat · Terakhir Uji Kelayakan** (tanggal)
- **Periode Pemeriksaan / Pemeliharaan / Uji (bulan)** — berapa bulan sekali harus dilakukan
- **Kesesuaian Berkala** — *dihitung otomatis*: **Sesuai Berkala**, **Terlambat (x hari)**, **Belum Diperiksa**, atau **Belum Lengkap**
- **Status**: Aktif / Tidak Aktif / Cadangan / Dinonaktifkan
- **Penanggung Jawab** dan **Catatan**

---

## 🚀 Cara Menjalankan Web

1. **Jalankan di localhost (disarankan):** klik 2 kali **`jalankan-localhost.bat`** — server lokal menyala dan browser terbuka di **http://localhost:8080**. Bisa juga lewat terminal: `node server.js` di folder ini (butuh Node.js). Server hanya melayani komputer sendiri (`127.0.0.1`) dan selalu menyajikan file terbaru. Catatan: penyimpanan browser untuk `localhost` terpisah dari `file://` — buka **⚙ Pengaturan**, tempel URL Web App Spreadsheet sekali, lalu klik **⟳ Sinkron**.
2. Alternatif tanpa server: **klik 2 kali `index.html`** → terbuka di browser (Chrome/Edge).
3. Data otomatis tersimpan di browser (localStorage) setiap kali Anda menambah/mengubah data.
4. Untuk bisa diakses semua orang: upload folder ini ke **GitHub Pages** atau **Netlify** (gratis), lalu bagikan link-nya.

---

## ⭐ Menghubungkan ke Google Spreadsheet (REKOMENDASI)

Dengan ini, **bisa dibuka & diedit bersama-sama dari HP/laptop manapun**, dan perubahan langsung terlihat di web maupun di Spreadsheet.

### A. Siapkan Spreadsheet + Apps Script (sekali saja, ±3 menit)
1. Buat **Google Spreadsheet** baru → beri nama **"Buku Induk Aset Prasarana BTP"**.
2. Menu **Ekstensi → Apps Script**.
3. Hapus isi `Code.gs`, lalu buka file **`google-sheet/apps-script.gs`** dari folder ini, salin **seluruh isinya**, tempel ke Apps Script.
4. Tekan **Ctrl+S** untuk menyimpan.
5. Klik **Deploy → New deployment** → ikon ⚙ → pilih **Web app**:
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
   - Klik **Deploy** → salin **URL Web App** (awalan `https://script.google.com/macros/s/.../exec`).

### B. Sambungkan ke web
1. Buka web → klik **⚙ Pengaturan**.
2. Tempel URL Web App di kolom yang tersedia → klik **🔗 Hubungkan & Tarik Data**.
3. Selesai! Setiap kali data ditambah/diubah di web, data **otomatis terkirim ke Spreadsheet** (tanda centang hijau *Tersambung Google Sheets ✓*).

> 💡 Bisa juga membalik arahnya: **mengedit langsung di Google Spreadsheet**, lalu di web klik **⟳ Sinkron** untuk menarik perubahan terbaru.

> **📋 Judul kolom mengikuti baris 1 Spreadsheet.** Baris 1 wajib berisi judul kolom (RESOR, LINTAS, KM/M, …). Bila baris 1 adalah **judul besar** (mis. "FORMULIR DATA PERLINTASAN SEBIDANG"), web otomatis mengenali dan memakai **baris 2** sebagai judul kolom.
>
> **Kolom "NO", "Kode Aset" dan "Nama Perlintasan" boleh tidak ada** di Spreadsheet — NOMOR URUT dibuat otomatis saat menarik/mengekspor, sedangkan **Kode aset dibuat otomatis** (`PL-001`, `BG-001`, …) dan **nama tampilan disusun otomatis** dari LINTAS + KM (+ nomor JPL). Artinya formulir resmi yang hanya berisi kolom formulir tetap bisa dimasukkan seluruhnya.
>
> Bila ada yang tidak terbaca, setelah **⟳ Sinkron** muncul peringatan, mis. `⚠ 0 baris masuk — Perlintasan: 12 baris terbaca, 0 masuk` atau `lembar "Perlintasan" tidak ada` — periksa nama lembar dan baris judulnya.

---

## 📊 Impor / Ekspor Microsoft Excel

| Aksi | Cara |
|---|---|
| **Ekspor** | Tombol **⬇ Ekspor Excel** (di **⚙ Pengaturan**) → menghasilkan file `.xlsx` berisi 5 lembar (Aset Stasiun, Jalur Lintas, Perlintasan, Bangunan Hikmat, Daerah Rawan) + lembar Panduan. |
| **Impor** | Tombol **⬆ Impor Excel** (di **⚙ Pengaturan**) → pilih file hasil ekspor yang sudah diedit. Data dengan **Kode Aset sama akan diperbarui**, sisanya ditambahkan sebagai data baru. |

### Aturan penulisan di Excel
- **Nama kolom pada baris pertama BOLEH diganti** — lihat bagian **🏷️ Nama Kolom** di bawah.
- Tanggal ditulis: `2026-12-31` atau `31/12/2026`.
- Periode diisi angka bulan (mis. `3` = tiap 3 bulan).
- Kolom **Kesesuaian Berkala** boleh dikosongkan — web menghitungnya otomatis.

---

## 🏷️ Nama Kolom Bisa Diganti (mengikuti Spreadsheet)

Nama kolom pada tabel, formulir tambah/ubah, panel detail aset, hingga ekspor Excel **tidak terkunci di kode** — bisa mengikuti nama yang Anda tulis di Google Spreadsheet.

**Cara memakai:**
1. Buka **Google Spreadsheet** → ubah tulisan pada **baris pertama** (mis. `Kode` → `ID Aset`, `Letak Stasiun (Kilometer)` → `Posisi KM`).
2. Di web, klik **⟳ Sinkron**.
3. Selesai — judul baru langsung tampil pada **tabel kategori**, **Buku Induk**, **form Tambah/Ubah**, dan **Detail Aset**. Ekspor Excel berikutnya juga memakai nama baru.

**Aturan pencocokan otomatis** (berurutan):

| Tahap | Keterangan |
|---|---|
| 1. Nama persis | Cocok dengan nama bawaan atau nama yang terakhir dipakai |
| 2. Nama mirip | Menyamakan kata/perselan huruf (mis. `Persinyalan` ↔ `Jenis Persinyalan`) |
| 3. Urutan kolom | Sisa kolom dipetakan sesuai urutannya — boleh ditambah/dikurangi kolom |

- Kolom **NO** paling kiri **dibuat otomatis** (nomor urut 1, 2, 3, …) pada Ekspor Excel dan pengiriman ke Google Sheets — bukan isian, dan otomatis dilewati saat membaca spreadsheet.
- Hasilnya **tersimpan di browser** dan ikut terkirim saat Anda menambah/mengubah data.
- Nama kolom juga ikut berubah bila Anda **mengganti judul di file Excel** lalu menekan **⬆ Impor Excel**.
- **Urutan kolom tabel juga mengikuti baris 1 Spreadsheet.** Geser urutan kolom di Google Spreadsheet (mis. pindahkan `LHR` ke paling kiri), lalu tekan **⟳ Sinkron** — tabel web langsung ikut berganti urutan.
- **Urutan dijamin persis dari A1 ke kanan.** Setelah **⟳ Sinkron**, semua kolom pada baris 1 Spreadsheet tampil di web **dengan urutan yang sama persis** — termasuk kolom *Kesesuaian Berkala*, yang kini mengikuti posisinya di sheet (tidak lagi ditahan di belakang).
- **Kolom tambahan yang tidak dikenal aplikasi tetap tampil** pada posisi aslinya beserta isinya (bisa dicari & diurutkan), dan ikut terkirim balik saat Sinkron sehingga datanya tidak pernah hilang.
- Saat **⬆ Kirim ke Sheet**, kolom sheet yang memang tidak dikirim web (mis. *Kesesuaian Berkala* yang dihitung aplikasi) **tetap dipertahankan beserta isinya** — tidak pernah terhapus.
- Kode aset yang dibuat otomatis (bila sheet tidak punya kolom *Kode*) **tidak berubah** setiap Sinkron — identitas baris tetap stabil.
- **Sel yang kosong di Spreadsheet tetap kosong di web.** Web tidak mengisi sendiri sel yang kosong (mis. *Kode Aset*, *Nama*, *Status*) — nilai turunan hanya dipakai internal untuk identitas baris, tidak ditampilkan di tabel/detail dan tidak ikut ditulis balik ke Spreadsheet saat **⬆ Kirim ke Sheet** / Ekspor Excel.
- Kolom yang **dihapus dari Spreadsheet ikut hilang** dari tabel, ekspor Excel, dan ⬆ Kirim ke Sheet — aplikasi tidak menambahkan kembali kolom yang sudah tidak ada di sheet.
- **Ekspor Excel & ⬆ Kirim ke Sheet** memakai urutan yang sama, sehingga urutan pilihan Anda tidak kembali tergeser setiap Sinkron — kolom **NO** selalu tetap paling kiri.
- Teks panjang (mis. *Catatan*) dipotong satu baris di tabel; isinya tetap utuh saat dibuka pada **detail aset**.
- Untuk mengembalikan ke bawaan: **⚙ Pengaturan → 🏷️ Nama Kolom → ↩ Kembalikan Nama Kolom Bawaan**.
- Jika nama kolom diubah tapi web belum berubah, tekan **⟳ Sinkron** dulu — web membaca baris pertama saat Sinkron.

---

## 🧭 Fitur Lain

- **🔍 Pencarian** — ketik di kolom *Cari aset…* (toolbar atas) untuk menyaring baris di halaman kategori.
- **✏ Edit Teks Beranda** — ubah judul, uraian, dan berita berjalan kapan saja (tutorial di bawah).
- **🗺️ Peta & Maps** — alamat di halaman Profil (dan pita alamat di baris atas) **bisa diklik langsung** membuka Google Maps BTP Kelas I Medan; ikon tab browser memakai logo BTP.
- **📊 Dashboard** — ringkasan jumlah aset, kondisi, daftar **"Perlu Tindakan"** (berkala terlambat / rusak berat / non-aktif).
- **👁 Detail aset** — klik salah satu baris untuk melihat seluruh detail + panel kepatuhan berkala.
- **🖨 Cetak** — tombol Cetak menghasilkan cetakan/laporan rapi (bisa disimpan PDF).
- **⚙ Pengaturan** — pintu semua alat: **Tambah/Ubah data**, **⬇ Ekspor** & **⬆ Impor Excel**, **Hubungkan Google Sheets**, **🏷️ Nama Kolom (ganti judul kolom)**, **🧪 Muat Data Contoh**, **🗑 Cadangan/Reset**, dan **✏ Edit Teks Beranda**.
- **🗑 Cadangan** — selalu **Ekspor Excel** secara berkala sebagai arsip.

---

## ✏️ Tutorial Singkat: Mengedit Teks Beranda

Semua tulisan di halaman Beranda (judul, uraian, tombol, berita berjalan) **daftar poster** bisa diubah kapan saja — tanpa koding. Ada **2 cara** (hasilnya sama, tersimpan otomatis di browser):

**Cara 1 — tombol pensil (paling cepat)**
1. Buka halaman **Beranda**.
2. Klik tombol bulat **✏** di pojok **kanan bawah** layar.
3. Akan muncul jendela **“Edit Teks Beranda”** — isi kolomnya:
   - **Judul baris 1** → mis. `Portal Prasarana`
   - **Judul baris 2** → mis. `BTP Kelas I Medan`
   - **Uraian (paragraf pada hero Beranda)** → paragraf panjang di bawah judul
   - **Teks Inggris (baris kecil)** → baris *Railway Engineering Office…* (boleh dikosongkan)
   - **Teks tombol** → teks tombol di bawah logo BTP
   - **Berita berjalan — satu berita per baris** → mis. `Pemeriksaan berkala KM 12+400 pekan ini` (enter = berita baru; berjalan di strip biru Pengumuman)
   - **Poster beranda — satu poster per baris (namafile | keterangan)** → mis. `aset/poster/poster-peta-jaringan.png | Peta Jaringan Kereta API di Wilayah Kerja BTP Kelas I Medan` (taruh file gambar di folder **`aset/poster/`**; kosongkan = kembali ke **10 poster bawaan**: 3 poster balai + 7 infografis DJKA)
4. Klik **💾 Simpan** → halaman Beranda langsung berubah. **Batal** = batal.

**Cara 2 — lewat Pengaturan**
1. Klik **⚙ Pengaturan** di baris atas.
2. Di bagian **✏️ Tampilan & Teks Beranda** → klik **✏ Edit Teks Beranda**.
3. Edit seperti Cara 1 → **💾 Simpan**.

> 💡 **Alamat, telepon, visi & misi** diedit lewat tombol **✏️ Profil & Ubah Data** di halaman **Profil**.
> Perubahan tersimpan di komputer/HP tersebut saja — jika ingin sama di semua perangkat, hubungkan **Google Sheets** (bagian ⭐ di atas).
> Untuk merapikan lagi seperti semula: **⚙ Pengaturan → 🧪 Muat Data Contoh** (data) atau ubah manual kembali (teks).

---

## 🎨 Mengganti Logo & Menambah Poster

### 🖼️ Mengganti logo BTP (hero Beranda, Profil, sampul Buku Induk, ikon tab)
Semua logo ada di folder **`aset/logo/`**. Cara paling gampang: **ganti file dengan nama yang sama** (cadangkan dulu file lamanya).
1. Siapkan logo baru: **SVG** (paling tajam) atau **PNG transparan** minimal ±500×500 px.
2. Timpa file berikut di `aset/logo/`:
   - `logo-btp-medan.png` — logo utama di **hero Beranda (logo besar)**, hero halaman lain, sampul Buku Induk, ikon tab browser (favicon)
   - `logo-btp-medan.svg` — cadangan vektor
   - `logo-btp-medan.jpg` — cadangan otomatis
3. Jika hanya punya **PNG**: timpa `logo-btp-medan.png`, lalu **hapus/pindahkan** `logo-btp-medan.svg` dan `logo-btp-medan.jpg` supaya semua bagian memakai PNG baru (urutan cadangan: PNG → SVG → JPG).
4. Muat ulang browser dengan **Ctrl+F5**. Ukuran logo besar Beranda bisa diatur di `style.css` pada `.ph-logo { height: 272px; }`.

> **Logo Kementerian Perhubungan** di pojok kiri atas: timpa `aset/logo/logo-kemenhub.svg` (nama sama). Logo DJKA: `aset/logo/logo-djka.svg`.
> Kalau logo belum berubah: pastikan nama & ekstensi file sama persis, lalu **Ctrl+F5** (cache browser).

### 📎 Menambah poster baru di Beranda
1. Simpan gambar poster ke folder **`aset/poster/`**, mis. `poster-baru.jpg` (disarankan tanpa spasi; ukuran wajar ≤ 500 KB; rasio lanskap ±16:9).
2. Buka web **Beranda** → klik tombol bulat **✏** di kanan bawah (atau **⚙ Pengaturan → ✏ Edit Teks Beranda**).
3. Di kolom **Poster beranda**, tambahkan satu baris di posisi yang diinginkan:
   `aset/poster/poster-baru.jpg | Judul / keterangan poster`
   (boleh cukup `poster-baru.jpg | Judul`; satu baris = satu slide; urutan baris = urutan slide; boleh juga URL gambar `https://... | Judul`).
4. Klik **💾 Simpan** → poster langsung masuk galeri sliding. Tekan **Ctrl+F5** bila belum terlihat.

> Menghapus poster: hapus barisnya di kolom yang sama lalu **Simpan**. Pengaturan ini tersimpan di browser; agar poster baru jadi bawaan untuk semua pengunjung, tambahkan juga ke daftar `TEKS_AWAL.poster` di `app.js` (dan naikkan `posterVersi`).

---

## ❓ Penanganan Masalah

| Masalah | Solusi |
|---|---|
| "Gagal menarik data" | Pastikan URL Web App benar dan akses deployment = **Anyone**. Deploy ulang jika mengganti kode. |
| Data tidak muncul setelah klik Sinkron | Pastikan nama lembar di Spreadsheet persis: *Aset Stasiun*, *Jalur Lintas*, *Perlintasan*, *Bangunan Hikmat*, *Daerah Rawan*. |
| Tombol Ekspor Excel tidak berfungsi | Pastikan komputer terhubung internet (pustaka Excel dimuat dari internet). |
| Data hilang saat buka di komputer lain | Data browser itu terpisah per komputer — gunakan **Google Sheets** agar data sama di semua perangkat. |
| Perubahan di Sheets tidak masuk web | Klik **⟳ Sinkron** di kanan atas web. |
| Nama kolom di web belum berubah | Klik **⟳ Sinkron** — judul dibaca dari baris pertama Spreadsheet saat Sinkron. Untuk kembali ke bawaan: **⚙ Pengaturan → ↩ Kembalikan Nama Kolom Bawaan**. |
| Urutan kolom tabel tidak sama dengan Spreadsheet | Klik **⟳ Sinkron** — urutan kolom di tabel diambil dari urutan **baris pertama** Spreadsheet. Hanya kolom yang ada di Spreadsheet yang tampil. Untuk kembali ke bawaan: **⚙ Pengaturan → ↩ Kembalikan Nama Kolom Bawaan**. |

---

*Balai Teknik Perkeretaapian — Ditjen Perkeretaapian — Kementerian Perhubungan*
