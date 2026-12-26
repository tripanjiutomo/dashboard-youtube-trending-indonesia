# Dashboard Video Musik Trending YouTube Indonesia 2025–2026

Dashboard ini menampilkan video musik yang tercatat pada daftar trending
YouTube Indonesia dari 1 Januari 2025 sampai dengan 24 Desember 2026. Halaman
dashboard memuat ringkasan kemunculan trending, sepuluh video dengan views
tertinggi pada tanggal terakhir pengamatan, pengantar tiga grafik, bar chart,
line chart, pie chart, dan kesimpulan.

## Tujuan Dashboard

Dashboard ini membantu pengakses mengetahui video musik yang tercatat trending
di Indonesia, video dengan views kumulatif tertinggi selama periode
pengamatan, perubahan rata-rata kemunculan video musik setiap bulan, dan
pembagian kemunculan video musik menurut kuartal.

## Sumber dan Deskripsi Dataset

Dataset yang digunakan adalah
[Youtube Trending Videos Dataset - Daily Update](https://www.kaggle.com/datasets/canerkonuk/youtube-trending-videos-global)
oleh Caner Konuk di Kaggle. Dataset tersebut berlisensi CC0: Public Domain.
Versi yang digunakan adalah versi 808, yang diperbarui pada 24 Desember 2026.

Data disaring dengan kriteria berikut:

- `video_trending_country = Indonesia`;
- `video_category_id = Music`;
- `video_trending__date` dari 1 Januari 2025 sampai dengan 24 Desember 2026.

Hasil penyaringan berisi 19.636 kemunculan dari 7.136 video unik pada 715
tanggal tercatat. Satu kemunculan berarti satu video tercatat pada daftar
trending Indonesia pada satu tanggal. Video yang sama dapat tercatat pada
banyak tanggal sehingga jumlah kemunculan lebih besar daripada jumlah video
unik.

Tanggal terakhir pengamatan adalah 24 Desember 2026. Pada tanggal tersebut,
dataset memuat 29 video musik. Bagian **10 Lagu Trending Teratas** menampilkan
sepuluh video dengan views tertinggi dari 29 video tersebut. Urutan pada
bagian itu ditentukan oleh jumlah views pada 24 Desember 2026, bukan oleh
peringkat resmi YouTube karena dataset tidak menyediakan peringkat trending.

Nilai views pada dataset adalah jumlah views kumulatif ketika data
dikumpulkan. Nilai tersebut tidak menunjukkan jumlah views yang diperoleh
khusus pada tanggal video tercatat trending.

Delapan tanggal dalam periode pengamatan tidak mempunyai catatan, yaitu
18 April 2025, 14 Oktober 2025, 10 Juni 2026, 11 Juni 2026, 12 Juni 2026,
26 Juni 2026, 10 Agustus 2026, dan 3 Desember 2026. Kuartal Okt–Des 2026
hanya mencakup 84 hari tercatat dan berakhir pada 24 Desember 2026.

## Isi Dashboard

### Kemunculan Trending

Kartu ini menampilkan 19.636 kemunculan dari 7.136 video unik. Kartu yang
sama juga menampilkan video dengan views tertinggi pada 24 Desember 2026,
beserta nama channel, jumlah views, jumlah likes, tanggal publikasi, dan
tombol untuk membuka video di YouTube.

### 10 Lagu Trending Teratas

Bagian ini menampilkan sepuluh video dengan views tertinggi pada
24 Desember 2026 dalam bentuk carousel. Thumbnail, judul, dan tombol
**Tonton** pada kartu aktif membuka video yang bersangkutan di YouTube.

### Pengantar Visualisasi

Bagian ini menjelaskan makna bar chart, line chart, dan pie chart sebelum
ketiga grafik ditampilkan. Penjelasan pada bagian ini adalah pengantar cara
membaca grafik, bukan kesimpulan hasil visualisasi.

## Penjelasan Visualisasi

### 01 · Bar Chart: Views Tertinggi selama 2025–2026

Bar chart membandingkan sepuluh video musik dengan views kumulatif tertinggi
yang tercatat selama video tersebut masuk daftar trending Indonesia. Panjang
batang menunjukkan besar views kumulatif setiap video. Tooltip menampilkan
nama channel, jumlah views, jumlah hari video tercatat trending, dan tanggal
ketika views tertinggi video tersebut tercatat.

### 02 · Line Chart: Kemunculan per Hari Tercatat

Line chart mempunyai 24 titik bulanan dari Januari 2025 sampai dengan Desember 2026.
Setiap titik dihitung dengan membagi total kemunculan pada bulan tersebut
dengan jumlah tanggal yang mempunyai catatan. Dengan cara itu, bulan yang
mempunyai tanggal tanpa catatan tidak terlihat lebih rendah hanya karena data
pada tanggal tersebut kosong. Tooltip menampilkan rata-rata kemunculan per
hari tercatat, total kemunculan, jumlah video unik, dan jumlah hari tercatat.

### 03 · Pie Chart: Proporsi Kemunculan per Kuartal

Pie chart membagi seluruh 19.636 kemunculan ke dalam delapan kuartal, dari
Jan–Mar 2025 sampai dengan Okt–Des 2026. Besar setiap irisan menunjukkan proporsi
kemunculan pada kuartal tersebut. Legenda menampilkan persentase setiap
kuartal, sedangkan tooltip menampilkan jumlah kemunculan, jumlah video unik,
dan jumlah hari tercatat.

Ketiga grafik berasal dari hasil penyaringan dataset yang sama. Bar chart
menampilkan sepuluh video dengan views kumulatif tertinggi, sedangkan line
chart dan pie chart merangkum seluruh 19.636 kemunculan menurut bulan dan
kuartal.

Ketiga grafik mulai terisi ketika pengakses menggulir halaman sampai grafik
tersebut masuk ke layar. Animasi setiap grafik hanya berjalan satu kali.

## Kesimpulan Dashboard

LISA - SaWaDiKa (Official Music Video) mencatat views kumulatif tertinggi
selama periode pengamatan, yaitu 143.312.051 views. Nilai tersebut setara
dengan 1,58 kali views video peringkat kedua pada bar chart.

Rata-rata kemunculan per hari tercatat berfluktuasi selama 2025–2026. Nilai
tertinggi terjadi pada Juni 2025 sebesar 39,03 kemunculan per hari tercatat,
sedangkan nilai terendah terjadi pada Januari 2025 sebesar 20,29 kemunculan
per hari tercatat.

Kemunculan video musik trending tersebar pada delapan kuartal dengan proporsi
10,37% sampai 14,94%. Proporsi terbesar berasal dari kuartal Apr–Jun 2025,
sedangkan proporsi terkecil berasal dari kuartal Jan–Mar 2026.

## Teknologi

- HTML untuk struktur halaman;
- CSS untuk tampilan dan tata letak responsif;
- JavaScript untuk memuat data, menampilkan ringkasan, dan mengatur interaksi;
- Chart.js 4 melalui CDN untuk bar chart, line chart, dan pie chart;
- React 18 dan ReactDOM 18 melalui CDN untuk carousel sepuluh video teratas.

## Struktur Proyek

```text
dashboard-youtube-trending-indonesia/
├── index.html
├── style.css
├── script.js
├── README.md
└── data/
    ├── indonesia_music_2025_2026.csv
    ├── dashboard-data.json
    └── audit_indonesia_music_2025_2026.json
```

File `data/indonesia_music_2025_2026.csv` berisi data hasil penyaringan
Indonesia dan kategori Music. File `data/dashboard-data.json` berisi agregasi
yang dibaca dashboard. File `data/audit_indonesia_music_2025_2026.json`
berisi ringkasan audit awal hasil penyaringan.

## Cara Menjalankan

Jalankan server statis dari folder proyek:

```bash
python -m http.server 8000
```

Sesudah server berjalan, buka alamat berikut di browser:

```text
http://localhost:8000
```

Koneksi internet diperlukan untuk memuat Chart.js, React, ReactDOM, dan
thumbnail video dari CDN. Dashboard tidak memerlukan API key karena data hasil
penyaringan dan agregasinya sudah tersimpan di dalam proyek.

## Link Deployment

- Repositori GitHub: https://github.com/tripanjiutomo/dashboard-youtube-trending-indonesia
- Aplikasi Vercel: https://dashboard-youtube-trending-indonesi.vercel.app/
