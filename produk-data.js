// CetakRapi — data produk & kategori (dipakai oleh produk.html dan detail-produk.html)

window.KATEGORI = [
  {
    slug: 'kartu-nama',
    nama: 'Kartu Nama & Stationery',
    ringkas: 'Kartu nama, kop surat, amplop, dan map folder untuk identitas bisnis yang konsisten.',
    gambar: 'assets/cards.jpg',
    alt: 'Tumpukan kartu nama cetak tebal dengan tepi berwarna'
  },
  {
    slug: 'brosur',
    nama: 'Brosur, Flyer & Katalog',
    ringkas: 'Media promosi cetak untuk promo, menu, profil perusahaan, dan katalog produk.',
    gambar: 'assets/brosur.jpg',
    alt: 'Brosur lipat tiga dan flyer cetak di atas meja kayu'
  },
  {
    slug: 'stiker',
    nama: 'Stiker & Label',
    ringkas: 'Stiker vinyl tahan air, label kraft, dan cutting mengikuti bentuk logo.',
    gambar: 'assets/stiker.jpg',
    alt: 'Stiker vinyl bulat dan persegi dengan hasil cutting rapi'
  },
  {
    slug: 'kemasan',
    nama: 'Kemasan & Box',
    ringkas: 'Dus makanan, rigid box, sleeve, dan standing pouch dengan uji lipat sebelum produksi.',
    gambar: 'assets/packaging.jpg',
    alt: 'Dus kemasan kraft dengan label cetak orange'
  },
  {
    slug: 'banner',
    nama: 'Banner & Large Format',
    ringkas: 'Spanduk, roll-up, backdrop event, dan signage outdoor ukuran besar.',
    gambar: 'assets/banner.jpg',
    alt: 'Roll-up banner dan poster large format di studio cetak'
  },
  {
    slug: 'undangan',
    nama: 'Undangan & Acara',
    ringkas: 'Undangan premium, sertifikat, name tag, dan ID card untuk acara Anda.',
    gambar: 'assets/invitation.jpg',
    alt: 'Set undangan cetak tebal dengan pita dan wax seal'
  }
];

window.PRODUK = [
  {
    id: 'kartu-nama-ac-400',
    nama: 'Kartu Nama AC 400 gsm',
    kategori: 'kartu-nama',
    harga: 85000,
    satuan: 'per 100 pcs',
    minOrder: '1 box (100 pcs)',
    produksi: '1–2 hari kerja',
    gambar: 'assets/produk-kartu-nama-ac.jpg',
    alt: 'Tumpukan kartu nama hitam tebal dengan tepi orange di atas meja krem',
    video: 'assets/video-kartu-nama.mp4',
    galeri: ['assets/produk-paket-stationery.jpg', 'assets/cards.jpg'],
    badge: 'Terlaris',
    ringkas: 'Kartu nama tebal dengan laminasi doff dan opsi tepi berwarna. Paling sering dipilih brand yang ingin terlihat mapan.',
    deskripsi: [
      'Kartu nama AC 400 gsm adalah pilihan aman kalau Anda ingin kartu yang terasa kokoh saat dipegang dan tidak melengkung di dompet. Ketebalan 400 gsm memberi bobot yang berkelas tanpa membuat kartu sulit dimasukkan ke card holder.',
      'Laminasi doff memberi permukaan matte yang lembut dan tidak meninggalkan sidik jari, sementara laminasi glossy membuat warna lebih menyala. Untuk kesan premium, tambahkan tepi berwarna (edge paint) atau hot print emas pada logo.',
      'Semua pesanan melewati cek file dan proof digital sebelum masuk mesin. Kami periksa mode warna CMYK, resolusi minimal 300 dpi, dan area aman agar tidak ada teks yang terpotong.'
    ],
    spesifikasi: {
      'Bahan': 'Art carton 400 gsm',
      'Ukuran': '9 × 5,4 cm (standar) atau custom',
      'Cetak': 'Full color dua sisi, CMYK',
      'Finishing': 'Laminasi doff / glossy, spot UV, hot print, tepi warna',
      'Jumlah': '100 pcs per box, kelipatan 100',
      'Pengerjaan': '1–2 hari kerja setelah proof disetujui'
    },
    unggulan: ['Kertas tebal anti melengkung', 'Gratis cek file & proof digital', 'Bisa request tepi warna']
  },
  {
    id: 'kartu-nama-standar',
    nama: 'Kartu Nama Standar 260 gsm',
    kategori: 'kartu-nama',
    harga: 45000,
    satuan: 'per 100 pcs',
    minOrder: '1 box (100 pcs)',
    produksi: '1 hari kerja',
    gambar: 'assets/produk-kartu-nama-standar.jpg',
    alt: 'Tumpukan kartu nama putih dengan satu kartu berdiri di atas meja kayu',
    badge: '',
    ringkas: 'Versi hemat untuk kebutuhan cepat: tetap tajam, tetap rapi, tanpa finishing tambahan.',
    deskripsi: [
      'Kalau Anda butuh kartu nama untuk stok harian, acara networking, atau tim sales yang sering bagi-bagi kartu, versi 260 gsm ini pilihan paling efisien. Harganya lebih ringan tanpa mengorbankan ketajaman cetak.',
      'Kertas art carton 260 gsm cukup kokoh untuk pemakaian normal dan tetap nyaman ditulis di bagian belakang. Cocok dipadukan dengan desain satu warna atau full color sederhana.',
      'Butuh jumlah besar untuk satu tim? Kami bisa cetak dengan nama dan jabatan berbeda dalam satu batch, cukup kirim data dalam bentuk spreadsheet.'
    ],
    spesifikasi: {
      'Bahan': 'Art carton 260 gsm',
      'Ukuran': '9 × 5,4 cm',
      'Cetak': 'Full color dua sisi',
      'Finishing': 'Tanpa laminasi atau laminasi glossy',
      'Jumlah': '100 pcs per box, kelipatan 100',
      'Pengerjaan': '1 hari kerja'
    },
    unggulan: ['Harga paling hemat', 'Cocok untuk cetak massal tim', 'Bisa cetak nama berbeda per orang']
  },
  {
    id: 'kop-surat',
    nama: 'Kop Surat & Amplop Perusahaan',
    kategori: 'kartu-nama',
    harga: 1200,
    satuan: 'per lembar',
    minOrder: '250 lembar',
    produksi: '2–3 hari kerja',
    gambar: 'assets/produk-kop-surat.jpg',
    alt: 'Kop surat cream dengan aksen terakota dan dua amplop dari atas',
    badge: '',
    ringkas: 'Kop surat dan amplop dengan warna yang konsisten dengan kartu nama dan materi brand lainnya.',
    deskripsi: [
      'Dokumen resmi adalah salah satu hal pertama yang dilihat klien. Kop surat yang dicetak rapi dengan logo tajam membuat penawaran, invoice, dan surat resmi terasa lebih kredibel.',
      'Kami cetak di HVS 80–100 gsm agar nyaman dipakai di printer kantor dan tidak tembus saat ditulis. Untuk amplop, tersedia ukuran DL (110 × 220 mm) dan C4 dengan opsi cetak satu atau dua sisi.',
      'Kalau Anda sedang membangun identitas brand, pesan sekaligus dengan kartu nama dan map folder supaya warna dan posisi logo persis sama di semua materi.'
    ],
    spesifikasi: {
      'Bahan': 'HVS 80 / 100 gsm, amplop 90 gsm',
      'Ukuran': 'A4 untuk kop surat, DL & C4 untuk amplop',
      'Cetak': 'Full color satu sisi (dua sisi opsional)',
      'Finishing': 'Tanpa laminasi, lipat presisi',
      'Jumlah': 'Mulai 250 lembar',
      'Pengerjaan': '2–3 hari kerja'
    },
    unggulan: ['Warna konsisten antar materi', 'Aman untuk printer kantor', 'Amplop cetak senada']
  },
  {
    id: 'paket-stationery',
    nama: 'Paket Stationery Brand',
    kategori: 'kartu-nama',
    harga: 450000,
    satuan: 'per paket',
    minOrder: '1 paket',
    produksi: '3–4 hari kerja',
    gambar: 'assets/produk-paket-stationery.jpg',
    alt: 'Paket stationery brand: kartu nama, kop surat, stiker, dan map folder',
    badge: 'Hemat',
    ringkas: 'Satu paket berisi kartu nama, kop surat, stiker logo, dan map folder dengan bahasa desain yang sama.',
    deskripsi: [
      'Paket ini dibuat untuk brand yang baru mulai dan ingin semua materi cetaknya senada sejak hari pertama. Anda tidak perlu memesan satu per satu dengan spesifikasi berbeda.',
      'Isi paket: 100 kartu nama AC 260 gsm, 100 kop surat A4, 50 stiker logo vinyl, dan 20 map folder. Semua memakai profil warna yang sama sehingga logo tidak berubah warna antar material.',
      'Tim kami juga merapikan posisi logo, ukuran margin, dan hierarki tipografi supaya hasilnya konsisten. Cukup kirim logo dan preferensi warna, sisanya kami susun.'
    ],
    spesifikasi: {
      'Isi paket': 'Kartu nama, kop surat, stiker logo, map folder',
      'Bahan': 'Art carton, HVS, vinyl, dan kertas map',
      'Cetak': 'Full color CMYK',
      'Finishing': 'Laminasi doff pada kartu nama, cutting stiker',
      'Jumlah': '1 paket (bisa ditambah)',
      'Pengerjaan': '3–4 hari kerja'
    },
    unggulan: ['Semua materi senada', 'Lebih hemat dari pesan terpisah', 'Bisa konsultasi susunan brand']
  },
  {
    id: 'brosur-a5-lipat3',
    nama: 'Brosur A5 Lipat Tiga',
    kategori: 'brosur',
    harga: 2500,
    satuan: 'per lembar',
    minOrder: '100 lembar',
    produksi: '2 hari kerja',
    gambar: 'assets/produk-brosur-lipat3.jpg',
    alt: 'Brosur A5 lipat tiga terbuka dengan blok warna krem dan terakota',
    badge: 'Favorit',
    ringkas: 'Brosur lipat tiga yang pas untuk profil perusahaan, daftar layanan, dan penawaran ke klien.',
    deskripsi: [
      'Brosur lipat tiga memberi ruang enam panel untuk bercerita tanpa membuat penerima harus membuka halaman. Cocok untuk company profile singkat, daftar layanan, atau penawaran yang diserahkan saat meeting.',
      'Dicetak di art paper 150 gsm dengan lipatan presisi, brosur tetap rata saat dilipat dan tidak sobek di lipatan. Permukaan bisa dilaminasi doff kalau ingin terasa lebih premium dan tahan gesekan.',
      'Kami sarankan mengirim file dengan tanda lipatan (fold marks) di posisi yang benar. Kalau belum ada, tim kami bisa membantu menata ulang konten ke dalam panel.'
    ],
    spesifikasi: {
      'Bahan': 'Art paper 120 / 150 gsm',
      'Ukuran': 'A4 dilipat tiga menjadi A5 (10 × 21 cm)',
      'Cetak': 'Full color dua sisi',
      'Finishing': 'Lipat presisi, laminasi doff opsional',
      'Jumlah': 'Mulai 100 lembar',
      'Pengerjaan': '2 hari kerja'
    },
    unggulan: ['Enam panel untuk konten', 'Lipatan rapi dan presisi', 'Opsi laminasi doff']
  },
  {
    id: 'flyer-a5',
    nama: 'Flyer A5 Art Paper 120 gsm',
    kategori: 'brosur',
    harga: 900,
    satuan: 'per lembar',
    minOrder: '200 lembar',
    produksi: '1–2 hari kerja',
    gambar: 'assets/produk-flyer-a5.jpg',
    alt: 'Tumpukan flyer A5 dengan bentuk abstrak terakota di atas lantai beton',
    badge: '',
    ringkas: 'Media sebar cepat untuk promo, diskon, dan pembukaan outlet baru.',
    deskripsi: [
      'Flyer adalah cara paling murah untuk menyebar informasi ke banyak orang dalam satu waktu. Cetak full color di kedua sisi membuat Anda punya ruang untuk penawaran di depan dan detail di belakang.',
      'Art paper 120 gsm cukup tebal untuk disebar tanpa mudah kusut, tapi tetap ringan untuk dibawa. Untuk pemakaian outdoor, gunakan art paper 150 gsm dan hindari area yang terlalu banyak blok warna gelap.',
      'Pesan dalam jumlah besar untuk satu area? Kami bisa bantu bagi jadi beberapa paket pengiriman supaya distribusinya lebih mudah.'
    ],
    spesifikasi: {
      'Bahan': 'Art paper 120 / 150 gsm',
      'Ukuran': 'A5 (14,8 × 21 cm)',
      'Cetak': 'Full color dua sisi',
      'Finishing': 'Tanpa laminasi (opsional doff)',
      'Jumlah': 'Mulai 200 lembar',
      'Pengerjaan': '1–2 hari kerja'
    },
    unggulan: ['Harga per lembar paling ringan', 'Cetak dua sisi', 'Siap sebar di hari yang sama']
  },
  {
    id: 'katalog-spiral',
    nama: 'Katalog Spiral A4',
    kategori: 'brosur',
    harga: 18500,
    satuan: 'per pcs',
    minOrder: '25 pcs',
    produksi: '3–4 hari kerja',
    gambar: 'assets/produk-katalog-spiral.jpg',
    alt: 'Katalog jilid spiral terbuka menunjukkan tata letak grid dari atas',
    badge: '',
    ringkas: 'Katalog jilid spiral untuk daftar produk, price list, dan portofolio yang sering dibuka.',
    deskripsi: [
      'Katalog spiral enak dibuka rata di meja, jadi cocok untuk presentasi produk ke reseller, hotel, atau klien korporat. Halaman bisa dibuka 180 derajat tanpa merusak jilidan.',
      'Isi 8–24 halaman, art paper 150 gsm, dengan cover AC 260 gsm yang dilaminasi. Kami juga bisa menambahkan halaman price list terpisah supaya mudah diganti saat harga berubah.',
      'Kirim file per halaman dalam satu PDF berurutan. Tim kami akan cek urutan halaman dan margin jilid agar tidak ada konten yang tertutup spiral.'
    ],
    spesifikasi: {
      'Bahan': 'Cover AC 260 gsm, isi art paper 150 gsm',
      'Ukuran': 'A4 (21 × 29,7 cm)',
      'Cetak': 'Full color, isi dua sisi',
      'Finishing': 'Jilid spiral, laminasi cover',
      'Jumlah': 'Mulai 25 pcs, isi 8–24 halaman',
      'Pengerjaan': '3–4 hari kerja'
    },
    unggulan: ['Buka rata 180 derajat', 'Halaman harga bisa diganti', 'Cover tahan lipat']
  },
  {
    id: 'stiker-vinyl',
    nama: 'Stiker Vinyl Tahan Air',
    kategori: 'stiker',
    harga: 35000,
    satuan: 'per 20 pcs',
    minOrder: '20 pcs',
    produksi: '1–2 hari kerja',
    gambar: 'assets/produk-stiker-vinyl.jpg',
    alt: 'Lembar stiker vinyl bulat dengan satu stiker terkelupas di sudutnya',
    badge: 'Terlaris',
    ringkas: 'Stiker vinyl untuk kemasan, laptop, dan labeling produk yang kena air atau suhu dingin.',
    deskripsi: [
      'Stiker vinyl adalah pilihan tepat untuk produk yang disimpan di kulkas, terkena uap, atau sering dipegang. Bahannya tidak menyerap air dan warnanya tidak pudar dalam pemakaian normal.',
      'Tersedia dua lapisan: glossy yang membuat warna lebih hidup, dan doff yang memberi kesan elegan serta tidak memantulkan cahaya saat difoto. Cutting bisa mengikuti bentuk logo (die cut) atau kotak rapi (kiss cut).',
      'Untuk pemakaian outdoor jangka panjang, kami sarankan tambahan laminasi UV. Kirim file dengan garis cutting di layer terpisah supaya hasil potongnya presisi.'
    ],
    spesifikasi: {
      'Bahan': 'Vinyl gloss / doff, perekat permanen',
      'Ukuran': 'Custom, maksimal 30 × 40 cm per stiker',
      'Cetak': 'Full color CMYK',
      'Finishing': 'Die cut / kiss cut, laminasi UV opsional',
      'Jumlah': 'Mulai 20 pcs',
      'Pengerjaan': '1–2 hari kerja'
    },
    unggulan: ['Tahan air dan gores', 'Cutting sesuai bentuk logo', 'Glossy atau doff']
  },
  {
    id: 'label-kraft',
    nama: 'Label Produk Kraft',
    kategori: 'stiker',
    harga: 25000,
    satuan: 'per 50 pcs',
    minOrder: '50 pcs',
    produksi: '2 hari kerja',
    gambar: 'assets/produk-label-kraft.jpg',
    alt: 'Dua label kraft menempel pada botol kaca amber',
    badge: '',
    ringkas: 'Label kertas kraft untuk botol, toples, dan kemasan handmade dengan nuansa natural.',
    deskripsi: [
      'Label kraft memberi kesan natural yang cocok untuk produk homemade, kopi, madu, dan skincare artisan. Tekstur kertasnya terlihat jujur dan hangat di foto produk.',
      'Karena permukaannya menyerap tinta, hasil cetak satu atau dua warna terlihat lebih organik dibanding vinyl. Untuk ketahanan terhadap minyak, tambahkan laminasi doff atau pilih bahan sintetik.',
      'Ukuran paling umum 5 × 7 cm dan 6 × 9 cm, tapi kami bisa potong sesuai bentuk kemasan Anda. Kirim contoh botol atau ukuran diameter supaya label pas melingkar.'
    ],
    spesifikasi: {
      'Bahan': 'Kertas kraft 80 gsm / sintetik',
      'Ukuran': 'Custom, umumnya 5 × 7 cm dan 6 × 9 cm',
      'Cetak': 'Satu atau dua warna',
      'Finishing': 'Kiss cut, laminasi doff opsional',
      'Jumlah': 'Mulai 50 pcs',
      'Pengerjaan': '2 hari kerja'
    },
    unggulan: ['Nuansa natural untuk foto produk', 'Bisa custom bentuk', 'Ramah untuk kemasan handmade']
  },
  {
    id: 'dus-kraft',
    nama: 'Dus Kemasan Kraft',
    kategori: 'kemasan',
    harga: 4500,
    satuan: 'per pcs',
    minOrder: '100 pcs',
    produksi: '4–5 hari kerja',
    gambar: 'assets/produk-dus-kraft.jpg',
    alt: 'Dus kraft dengan pita cetak terakota dan tutup terbuka berisi kertas tissue',
    badge: 'Populer',
    ringkas: 'Dus makanan dan produk dengan uji lipat dulu, jadi hasil jadi tidak meleset dari rancangan.',
    deskripsi: [
      'Kemasan menentukan pengalaman pertama saat produk diterima. Dus kraft kami dibuat dari pola yang diuji lipat lebih dulu, sehingga ukuran, tutup, dan sambungan benar-benar pas saat produksi.',
      'Tersedia kraft polos dengan label cetak, atau cetak langsung satu warna di permukaan dus. Untuk produk makanan, gunakan lapisan food grade di bagian dalam.',
      'Kirim dieline (pola potong) dalam format AI atau PDF. Kalau belum punya, tim kami bisa membuat dieline berdasarkan ukuran produk Anda, termasuk uji sampel sebelum cetak massal.'
    ],
    spesifikasi: {
      'Bahan': 'Kraft board 250–350 gsm, food grade opsional',
      'Ukuran': 'Custom sesuai produk',
      'Cetak': 'Satu warna flekso atau label tempel',
      'Finishing': 'Lipat, lem, uji sampel',
      'Jumlah': 'Mulai 100 pcs',
      'Pengerjaan': '4–5 hari kerja'
    },
    unggulan: ['Dieline dibuat & diuji dulu', 'Opsi food grade', 'Bisa cetak langsung di dus']
  },
  {
    id: 'standing-pouch',
    nama: 'Standing Pouch Custom',
    kategori: 'kemasan',
    harga: 6200,
    satuan: 'per pcs',
    minOrder: '250 pcs',
    produksi: '7–10 hari kerja',
    gambar: 'assets/produk-standing-pouch.jpg',
    alt: 'Dua standing pouch kopi hitam dan krem dengan biji kopi di atas meja beton',
    badge: '',
    ringkas: 'Kemasan fleksibel untuk kopi, snack, dan bubuk dengan zipper serta opsi valve.',
    deskripsi: [
      'Standing pouch berdiri tegak di rak sehingga produk terlihat rapi tanpa perlu dudukannya. Cocok untuk kopi, granola, bumbu, dan produk bubuk lainnya.',
      'Kami menyediakan laminasi metalik atau doff, zipper, dan one-way valve untuk produk yang masih mengeluarkan gas seperti kopi sangrai. Cetak rotogravure memberi warna solid yang rata di seluruh permukaan.',
      'Proses ini butuh waktu lebih panjang karena ada tahap cetak plat dan laminasi. Semakin awal Anda memesan, semakin longgar waktu untuk uji coba warna.'
    ],
    spesifikasi: {
      'Bahan': 'PET/AL/PE, food grade',
      'Ukuran': 'Custom, umumnya 10 × 20 cm + bottom gusset',
      'Cetak': 'Rotogravure full color (mulai 4 warna)',
      'Finishing': 'Zipper, valve, tear notch',
      'Jumlah': 'Mulai 250 pcs',
      'Pengerjaan': '7–10 hari kerja'
    },
    unggulan: ['Berdiri rapi di rak', 'Food grade & opsi valve', 'Warna solid merata']
  },
  {
    id: 'roll-up-banner',
    nama: 'Roll-Up Banner 60 × 160',
    kategori: 'banner',
    harga: 285000,
    satuan: 'per pcs',
    minOrder: '1 pcs',
    produksi: '1–2 hari kerja',
    gambar: 'assets/produk-roll-up.jpg',
    alt: 'Roll-up banner berdiri di studio dengan desain krem dan terakota',
    video: 'assets/video-roll-up.mp4',
    galeri: ['assets/banner.jpg', 'assets/produk-spanduk.jpg'],
    badge: 'Siap acara',
    ringkas: 'Banner portable dengan rangka gulung, tinggal tarik dan pasang dalam hitungan detik.',
    deskripsi: [
      'Roll-up banner adalah media pameran yang paling praktis: ringan, bisa dibawa di bagasi, dan dipasang dalam hitungan detik. Rangka aluminium gulung membuat banner tetap kencang tanpa lipatan.',
      'Bahan vinyl premium atau albatros dengan cetak resolusi tinggi supaya teks kecil tetap terbaca dari jarak dekat. Bagian bawah diberi mata itik agar bisa dipaku kalau acara di luar ruangan.',
      'Tersedia ukuran 60 × 160 cm dan 80 × 200 cm. Kami sertakan tas jinjing supaya aman saat dibawa ke lokasi acara.'
    ],
    spesifikasi: {
      'Bahan': 'Vinyl premium / albatros 280 gsm',
      'Ukuran': '60 × 160 cm atau 80 × 200 cm',
      'Cetak': 'Full color resolusi tinggi',
      'Finishing': 'Rangka roll-up aluminium + tas jinjing',
      'Jumlah': '1 pcs',
      'Pengerjaan': '1–2 hari kerja'
    },
    unggulan: ['Pasang tanpa alat', 'Termasuk tas jinjing', 'Cetak tajam untuk teks kecil']
  },
  {
    id: 'spanduk-flexi',
    nama: 'Spanduk Flexi 280 gsm',
    kategori: 'banner',
    harga: 68000,
    satuan: 'per m²',
    minOrder: '1 m²',
    produksi: '1 hari kerja',
    gambar: 'assets/produk-spanduk.jpg',
    alt: 'Spanduk flexi besar terpasang di pagar toko dengan latar jalan',
    badge: '',
    ringkas: 'Spanduk tahan cuaca untuk promosi toko, acara, dan papan informasi outdoor.',
    deskripsi: [
      'Spanduk flexi 280 gsm cukup tebal untuk dipasang di pagar, ruko, atau area outdoor tanpa mudah sobek. Tinta solvent membuat warna tetap terbaca meski terkena panas dan hujan.',
      'Harga dihitung per meter persegi, jadi Anda bisa memesan ukuran berapa pun. Kami sertakan finishing lubang mata ayam di setiap sisi agar mudah diikat.',
      'Untuk spanduk yang dipasang permanen di bawah matahari langsung, pilih bahan flexi dengan laminasi UV agar warna bertahan lebih lama.'
    ],
    spesifikasi: {
      'Bahan': 'Flexi 280 gsm',
      'Ukuran': 'Custom, dihitung per m²',
      'Cetak': 'Solvent full color',
      'Finishing': 'Mata ayam, lipat tepi',
      'Jumlah': 'Mulai 1 m²',
      'Pengerjaan': '1 hari kerja'
    },
    unggulan: ['Harga per meter persegi', 'Tahan panas dan hujan', 'Mata ayam siap ikat']
  },
  {
    id: 'undangan-premium',
    nama: 'Undangan Premium Wax Seal',
    kategori: 'undangan',
    harga: 8500,
    satuan: 'per pcs',
    minOrder: '50 pcs',
    produksi: '3–5 hari kerja',
    gambar: 'assets/produk-undangan.jpg',
    alt: 'Undangan premium dengan hot print emas, wax seal terakota, dan pita satin',
    video: 'assets/video-undangan.mp4',
    galeri: ['assets/invitation.jpg', 'assets/produk-sertifikat.jpg'],
    badge: 'Premium',
    ringkas: 'Undangan tebal dengan wax seal dan pita satin untuk pernikahan dan acara resmi.',
    deskripsi: [
      'Undangan premium memberi kesan pertama yang tidak bisa digantikan pesan digital. Kertas tebal, emboss logo, dan wax seal membuat tamu merasa diundang secara istimewa.',
      'Pilihan bahan meliputi art carton 400 gsm, jasmine, dan Concorde dengan tekstur. Tambahan populer: hot print emas, emboss, pita satin, dan label nama tamu yang dicetak satu per satu.',
      'Kami sarankan memesan 10% lebih banyak dari jumlah tamu untuk cadangan dan dokumentasi. Proof fisik bisa dikirim sebelum produksi massal kalau Anda ingin memastikan warna wax dan pita.'
    ],
    spesifikasi: {
      'Bahan': 'Art carton 400 gsm / jasmine / Concorde',
      'Ukuran': 'Custom, umumnya 15 × 21 cm',
      'Cetak': 'Full color, hot print opsional',
      'Finishing': 'Emboss, wax seal, pita satin, label nama',
      'Jumlah': 'Mulai 50 pcs',
      'Pengerjaan': '3–5 hari kerja'
    },
    unggulan: ['Proof fisik tersedia', 'Wax seal & pita satin', 'Label nama tamu per undangan']
  },
  {
    id: 'sertifikat-piagam',
    nama: 'Sertifikat & Piagam',
    kategori: 'undangan',
    harga: 3500,
    satuan: 'per lembar',
    minOrder: '25 lembar',
    produksi: '2 hari kerja',
    gambar: 'assets/produk-sertifikat.jpg',
    alt: 'Sertifikat cream dengan bingkai foil emas dan segel emboss di atas meja kayu',
    badge: '',
    ringkas: 'Sertifikat dan piagam dengan cetak nama berbeda per lembar, tanpa biaya tambahan.',
    deskripsi: [
      'Sertifikat yang rapi menambah bobot sebuah acara, baik untuk pelatihan, seminar, maupun penghargaan karyawan. Kami cetak di kertas Concorde atau art carton dengan aksen hot print emas.',
      'Nama peserta bisa berbeda di setiap lembar. Cukup kirim daftar nama dalam spreadsheet, kami urus penempatan dan penomoran sertifikatnya.',
      'Tersedia ukuran A4 dan F4, dengan opsi laminasi atau tanpa laminasi. Untuk acara formal, tambahkan map sertifikat agar tidak terlipat saat dibagikan.'
    ],
    spesifikasi: {
      'Bahan': 'Concorde 220 gsm / art carton 260 gsm',
      'Ukuran': 'A4 atau F4',
      'Cetak': 'Full color, hot print emas opsional',
      'Finishing': 'Laminasi opsional, penomoran otomatis',
      'Jumlah': 'Mulai 25 lembar',
      'Pengerjaan': '2 hari kerja'
    },
    unggulan: ['Nama berbeda per lembar', 'Aksen hot print emas', 'Penomoran otomatis']
  }
];
