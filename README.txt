PELUANGIN - WEBSITE INFORMASI KESEMPATAN

Cara menjalankan:
1. Ekstrak folder Peluangin_Website dari ZIP.
2. Buka folder tersebut di Visual Studio Code.
3. Jalankan index.html menggunakan ekstensi Live Server.
4. Coba menu kategori dan kolom pencarian di bagian atas.

Struktur utama:
- index.html: halaman beranda dan kategori.
- beasiswa.html, magang.html, volunteer.html, kompetisi.html, seminar.html, exchange.html: halaman informasi tiap kategori.
- search.html dan search.js: pencarian kata kunci di informasi peluang pada halaman kategori.
- bantuan.html: panduan pengguna dan catatan pengaduan.
- style.css: tampilan responsif, warna, jarak, foto kartu, dan efek hover.
- nav.js: mengatur hamburger menu pada layar tablet dan HP.

Catatan penting:
- Peluangin adalah kurator informasi, bukan penyelenggara program.
- Tautan pendaftaran dapat mengarah ke portal resmi atau direktori jika formulir langsung tidak tersedia.
- Status dan jadwal harus diperiksa kembali di sumber penyelenggara.
- Pencarian berjalan melalui Live Server karena membaca halaman kategori menggunakan fetch.
- Pusat Bantuan masih berupa prototipe informasi; belum ada backend atau pengiriman laporan.

FITUR MASUKAN PENGGUNA
- Halaman bantuan.html memiliki formulir nama, email opsional, jenis masukan, nama program, rating bintang, dan keluhan/saran.
- Formulir memakai layanan pihak ketiga FormSubmit untuk meneruskan masukan ke naila.novita@student.upi.edu.
- Pengiriman memerlukan internet. Pada pengiriman pertama, FormSubmit mengirim email aktivasi ke alamat pengelola. Buka email tersebut dan konfirmasi formulir agar pengiriman berikutnya diteruskan ke inbox.
- Periksa folder Spam jika email pemberitahuan tidak terlihat.
- Data formulir dikirim ke layanan pihak ketiga. Jangan mengirim kata sandi, nomor identitas, atau data sensitif.
- Pop-up terima kasih hanya muncul setelah layanan merespons pengiriman berhasil.
- Status biru = pendaftaran tersedia/berjalan; merah = pendaftaran ditutup/periode berakhir; kuning = periksa kembali ke penyelenggara.
- Kotak biru besar di bawah halaman kategori dihapus.


PENERAPAN TAILWIND CSS
- Website ini memuat Tailwind CSS melalui Play CDN pada setiap halaman HTML.
- Utility Tailwind dipakai pada elemen interaktif untuk indikator fokus keyboard (focus-visible ring), sehingga pengguna keyboard dapat melihat posisi fokus.
- File style.css yang sudah ada tetap dipertahankan untuk menjaga tampilan Peluangin yang telah disetujui; Tailwind tidak mengganti desain atau susunan halaman.
- Palet Tailwind diselaraskan dengan warna Peluangin: navy #183653, biru #3979d6, dan light #f2f7fd.
- CDN cocok untuk pengembangan/demo tugas. Untuk deployment produksi, Tailwind sebaiknya dipasang dan dibangun melalui Tailwind CLI agar CSS yang dikirim lebih ringan.
- Koneksi internet diperlukan saat membuka website karena Tailwind dimuat dari CDN.

PEMBARUAN PUSAT BANTUAN
- Kartu FAQ di atas formulir dihapus agar halaman lebih fokus.
- Bagian pengantar dibuat lebih visual dengan ilustrasi SVG lokal (feedback-illustration.svg).
- Formulir memakai AJAX FormSubmit: https://formsubmit.co/ajax-documentation
- Pengiriman pertama membutuhkan aktivasi alamat email penerima melalui email konfirmasi FormSubmit.
- Pesan gagal kini menampilkan alasan dari layanan, termasuk instruksi aktivasi jika email belum dikonfirmasi.
- FormSubmit dapat memberi HTTP 200 untuk respons yang ditolak; pop-up sukses hanya muncul jika properti success bernilai true.
- Jalankan halaman melalui Live Server, lalu periksa inbox dan folder Spam.


PEMBARUAN TAMPILAN DAN INFORMASI (11 DESEMBER 2026)
- Menu navigasi berubah menjadi hamburger pada layar yang lebih kecil dan dapat dibuka/tutup dengan tombol.
- Setiap kartu peluang diberi foto ilustrasi dari Unsplash; gambar dimuat melalui internet.
- Ikon kategori beranda menggunakan SVG, bukan emoji.
- Warna kartu dibuat sedikit bervariasi dan memiliki efek hover.
- Informasi program diperiksa ulang melalui situs resmi penyelenggara. Status dan jadwal tetap dapat berubah; pengguna harus membuka sumber resmi sebelum mendaftar.
- Tailwind CSS tetap dimuat melalui Play CDN. Sebagian besar susunan visual lama tetap memakai style.css agar perubahan tidak merusak halaman yang sudah ada.


CATATAN PRESENTASI
1. Tunjukkan halaman Beranda dan jelaskan tujuan Peluangin.
2. Buka kategori Beasiswa, Magang, Volunteer, Kompetisi, Seminar, dan Student Exchange.
3. Perlihatkan foto ilustrasi, status peluang, keterangan sasaran, dan tautan sumber resmi.
4. Uji kolom pencarian dan hamburger menu pada ukuran layar kecil.
5. Jelaskan bahwa informasi tidak diperbarui otomatis; tanggal pemeriksaan dan sumber resmi harus dicek ulang sebelum mendaftar.
6. Kode tampilan memakai Tailwind CDN untuk utility/focus state, sedangkan style.css tetap dipakai untuk desain utama agar susunan lama tidak berubah.
7. nav.js mengatur buka/tutup menu, Escape, klik tautan, dan perubahan ukuran layar.

CATATAN KEAMANAN INFORMASI
- Jangan menganggap foto Unsplash sebagai foto resmi program; foto hanya ilustrasi.
- Periksa persyaratan, periode, dan status pendaftaran pada portal penyelenggara.
- Jangan memasukkan data pribadi ke formulir yang tidak jelas asalnya.
