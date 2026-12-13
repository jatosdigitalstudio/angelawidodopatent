import type { Locale } from "../i18n/types";

export type ServiceCategory = "core" | "specialized";

export type ServiceIconKey =
  | "cpu"
  | "badgeCheck"
  | "shapes"
  | "copyright"
  | "lock"
  | "circuitBoard"
  | "sprout"
  | "globe"
  | "search"
  | "eye"
  | "refreshCw"
  | "scale"
  | "shieldAlert"
  | "fileCheck"
  | "gavel";

export interface ServiceItem {
  slug: string;
  category: ServiceCategory;
  icon: ServiceIconKey;
  en: {
    name: string;
    shortName: string;
    summary: string;
    definition: string;
    statute: string;
    term: string;
    foreignCounselNote: string;
    capabilities: string[];
    deliverables: string[];
  };
  id: {
    name: string;
    shortName: string;
    summary: string;
    definition: string;
    statute: string;
    term: string;
    foreignCounselNote: string;
    capabilities: string[];
    deliverables: string[];
  };
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "patent",
    category: "core",
    icon: "cpu",
    en: {
      name: "Patent Filing & Prosecution",
      shortName: "Patent",
      summary:
        "Protect technical devices, substances, systems, methods, or industrial processes across Chemical, Mechanical, Electronics, and Biological Pharmacy domains.",
      definition:
        "A patent grants legally enforceable exclusive rights to commercially exploit a novel, inventive, and industrially applicable invention—covering devices, substances, systems, methods, processes, or uses. Patent rights are not automatic and require substantive examination before Indonesia's DGIP.",
      statute:
        "Law No. 13 of 2016 on Patents, as amended by Law No. 6 of 2023 and Law No. 65 of 2024 (Third Amendment), together with MOL Reg. No. 6 of 2026.",
      term: "20 years from filing date (Standard Patent) · 10 years (Simple Patent / Utility Model), non-renewable.",
      foreignCounselNote:
        "Indonesia is a PCT and Paris Convention contracting state. PCT national phase entry is due within 31 months from the earliest priority date (Paris priority: 12 months). Under Law No. 65 of 2024, the disclosure grace period is 12 months and patent holders must submit an annual Article 20A implementation report. Foreign applicants must file via a registered Indonesian IP Consultant.",
      capabilities: [
        "Advise on the patentability of inventions across Chemical, Mechanical, Electronics, and Biological Pharmacy fields",
        "Draft, translate, and localize Indonesian patent specifications, claims, and technical drawings",
        "Conduct prior-art, patentability, validity, and freedom-to-operate (FTO) infringement searches",
        "Handle PCT national phase entries, Paris Convention filings, and overseas filings via foreign associates",
        "Prosecute office actions, substantive examinations, divisional applications, and oppositions",
        "Manage annual patent annuities and mandatory Article 20A annual implementation reports",
        "Provide technical and legal support for patent licensing, dispute negotiation, and infringement enforcement",
      ],
      deliverables: [
        "Patent specification, claims, abstract, and formal drawings (Indonesian translation handled in-house)",
        "Simply signed Power of Attorney (no notarization or legalization required)",
        "Statement of Ownership of Invention & Assignment (if applicant differs from inventor)",
        "Certified Priority Document / PCT Publication (WO) reference",
      ],
    },
    id: {
      name: "Pendaftaran & Perlindungan Paten",
      shortName: "Paten",
      summary:
        "Lindungi perangkat, zat, sistem, metode, atau proses industri di bidang Kimia, Mesin, Elektronika, dan Farmasi Biologi.",
      definition:
        "Paten memberikan hak eksklusif yang dapat ditegakkan secara hukum untuk memanfaatkan secara komersial suatu invensi yang baru, mengandung langkah inventif, dan dapat diterapkan dalam industri—mencakup produk, proses, sistem, metode, maupun penggunaan. Hak paten tidak timbul otomatis dan wajib melalui pemeriksaan substantif di DJKI.",
      statute:
        "UU No. 13 Tahun 2016 tentang Paten, sebagaimana diubah oleh UU No. 6 Tahun 2023 dan UU No. 65 Tahun 2024 (Perubahan Ketiga), beserta Permenkum No. 6 Tahun 2026.",
      term: "20 tahun sejak tanggal penerimaan (Paten Biasa) · 10 tahun (Paten Sederhana), tidak dapat diperpanjang.",
      foreignCounselNote:
        "Indonesia adalah anggota PCT dan Konvensi Paris (batas masuk fase nasional PCT: 31 bulan; prioritas Paris: 12 bulan). Berdasarkan UU No. 65 Tahun 2024, masa tenggang pengungkapan (grace period) kini 12 bulan dan pemegang paten wajib menyampaikan laporan tahunan pelaksanaan paten sesuai Pasal 20A.",
      capabilities: [
        "Konsultasi kelayakan paten (patentability) di bidang Kimia, Mesin, Elektronika, dan Farmasi Biologi",
        "Penyusunan dan penerjemahan spesifikasi paten, klaim, abstrak, serta gambar teknik",
        "Penelusuran paten, literatur teknis, validitas paten, dan analisis potensi pelanggaran (FTO)",
        "Pengajuan Paten Biasa, Paten Sederhana, fase nasional PCT, serta pendaftaran paten ke luar negeri",
        "Penanganan pemeriksaan substantif, tanggapan penolakan, dan pengajuan/tanggapan oposisi paten",
        "Pengelolaan biaya tahunan (anuitas) dan pelaporan tahunan pelaksanaan paten (Pasal 20A)",
        "Pendampingan lisensi, negosiasi sengketa, litigasi, dan penegakan hak atas pelanggaran paten",
      ],
      deliverables: [
        "Deskripsi spesifikasi, klaim, abstrak, dan gambar teknik dalam Bahasa Indonesia",
        "Surat Kuasa bermeterai/ditandatangani sederhana (tanpa legalisasi notaris)",
        "Surat Pernyataan Kepemilikan Invensi & Pengalihan Hak (jika pemohon bukan inventor)",
        "Dokumen Prioritas atau nomor publikasi PCT (bila menggunakan hak prioritas)",
      ],
    },
  },
  {
    slug: "trademark",
    category: "core",
    icon: "badgeCheck",
    en: {
      name: "Trademark Registration & Brand Protection",
      shortName: "Trademark",
      summary:
        "Secure word marks, logos, 3D shapes, packaging trade dress, holograms, and sound marks in Indonesia and globally via Madrid Protocol & foreign associates.",
      definition:
        "A trademark distinguishes the goods or services of one enterprise from those of competitors and may comprise words, letters, numerals, logos, colors, 3D shapes, holograms, sounds, or combinations thereof. Indonesia operates a strict first-to-file system—early registration is critical to prevent bad-faith filings.",
      statute:
        "Law No. 20 of 2016 on Trademarks and Geographical Indications, as amended by Law No. 6 of 2023, Constitutional Court Decision No. 144/PUU-XXI/2023, and MOL Reg. No. 5 of 2026.",
      term: "10 years from the filing date, indefinitely renewable for consecutive 10-year periods.",
      foreignCounselNote:
        "Foreign applicants must appoint a registered Indonesian IP Consultant for direct national filings and for responding to Madrid Protocol provisional refusals or oppositions. Under Constitutional Court Decision No. 144/PUU-XXI/2023, the non-use cancellation threshold is 5 consecutive years. Under MOL Reg. No. 5 of 2026, substantive examination timelines are capped at 30 calendar days (unopposed) or 90 days (opposed).",
      capabilities: [
        "Advise on trademark registrability, distinctiveness, and Nice Classification (Classes 1–45) strategy",
        "Conduct comprehensive similarity searches against registered and pending Indonesian marks",
        "File and prosecute national Indonesian applications, Madrid Protocol designations, and overseas filings",
        "Respond to DGIP provisional refusals, office actions, and third-party oppositions",
        "File oppositions, appeals before the Trademark Appeal Commission, and non-use/bad-faith cancellations",
        "Manage trademark renewals, assignments, mergers, license recordals, and watching services",
        "Enforce registered trademark rights against counterfeiting and infringement",
      ],
      deliverables: [
        "Clear high-resolution mark specimen (word, logo, 3D view, or sound recording/sonogram)",
        "List of goods/services mapped to Nice Classification",
        "Simply signed Power of Attorney & Declaration of Ownership",
        "Priority claim details (within 6 months under Paris Convention, if applicable)",
      ],
    },
    id: {
      name: "Pendaftaran Merek & Perlindungan Brand",
      shortName: "Merek",
      summary:
        "Amankan nama merek, logo, bentuk 3D, kemasan, hologram, hingga merek suara di Indonesia maupun luar negeri.",
      definition:
        "Merek adalah tanda pembeda barang dan/atau jasa suatu usaha yang dapat berupa kata, huruf, angka, gambar, logo, warna, bentuk 3 dimensi, suara, hologram, atau kombinasinya. Indonesia menganut prinsip first-to-file (pendaftar pertama), sehingga pendaftaran sejak dini sangat krusial untuk mencegah pembajakan merek.",
      statute:
        "UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis, sebagaimana diubah oleh UU No. 6 Tahun 2023, Putusan MK No. 144/PUU-XXI/2023, dan Permenkum No. 5 Tahun 2026.",
      term: "10 tahun sejak tanggal penerimaan dan dapat diperpanjang terus-menerus untuk periode 10 tahun berikutnya.",
      foreignCounselNote:
        "Putusan MK No. 144/PUU-XXI/2023 memperpanjang jangka waktu penghapusan merek tidak digunakan menjadi 5 tahun berturut-turut (sebelumnya 3 tahun). Permenkum No. 5 Tahun 2026 juga mempercepat pemeriksaan substantif maksimal 30 hari kalender (tanpa oposisi) atau 90 hari kalender (dengan oposisi).",
      capabilities: [
        "Analisis daya pembeda merek dan strategi pemilihan kelas barang/jasa (Klasifikasi Nice Kelas 1–45)",
        "Penelusuran kemiripan merek terdaftar maupun permohonan berjalan di basis data DJKI",
        "Pendaftaran dan pengawalan merek nasional, Protokol Madrid, serta pendaftaran ke luar negeri",
        "Penyusunan tanggapan usul penolakan sementara (office action) dan banding merek",
        "Pengajuan oposisi/keberatan, pembatalan merek itikad tidak baik, dan penghapusan non-use",
        "Pengurusan perpanjangan merek, pengalihan hak, perubahan nama/alamat, lisensi, dan jasa watching",
        "Penegakan hukum dan penyelesaian sengketa atas pelanggaran maupun pemalsuan merek",
      ],
      deliverables: [
        "Etiket/logo merek resolusi tinggi (atau rekaman & notasi untuk merek suara)",
        "Daftar spesifikasi barang/jasa sesuai Klasifikasi Nice",
        "Surat Kuasa & Surat Pernyataan Kepemilikan Merek",
        "Surat Keterangan UMKM (bila memenuhi syarat tarif resmi UMKM DJKI)",
      ],
    },
  },
  {
    slug: "industrial-design",
    category: "core",
    icon: "shapes",
    en: {
      name: "Industrial Design Protection",
      shortName: "Industrial Design",
      summary:
        "Protect the distinctive aesthetic shape, configuration, pattern, or ornamentation of 2D and 3D commercial products.",
      definition:
        "Industrial design protects the visual creation of shape, configuration, or composition of lines and colors—in 2D or 3D form—that imparts a unique aesthetic appearance and can be applied to manufacture a product, industrial commodity, or handicraft. Designs must satisfy absolute novelty on the filing or priority date.",
      statute: "Law No. 31 of 2000 on Industrial Designs.",
      term: "10 years from the filing date (non-renewable).",
      foreignCounselNote:
        "Paris Convention priority must be claimed within 6 months of the earliest foreign filing. Unlike functional shapes (which are excluded from trademark registration under MOL Reg. No. 5 of 2026), aesthetic product forms are ideally protected via Industrial Design filings.",
      capabilities: [
        "Evaluate registrability and novelty of 2D/3D product designs and packaging aesthetics",
        "Conduct searches of existing registered industrial designs in Indonesia",
        "Prepare formal six-view technical drawings/photographs and design descriptions",
        "File and prosecute Indonesian and international design applications",
        "Handle publication oppositions, validity investigations, and design infringement searches",
        "Support licensing, commercial negotiations, and enforcement against design knock-offs",
      ],
      deliverables: [
        "Six orthographic views + perspective rendering/drawings of the design",
        "Simply signed Power of Attorney & Statement of Entitlement / Designer Assignment",
        "Locarno Classification specification & priority document (if claiming 6-month priority)",
      ],
    },
    id: {
      name: "Perlindungan Desain Industri",
      shortName: "Desain Industri",
      summary:
        "Lindungi bentuk, konfigurasi, pola, atau ornamen estetis produk 2D dan 3D yang memberikan tampilan unik.",
      definition:
        "Desain Industri melindungi kreasi tentang bentuk, konfigurasi, atau komposisi garis dan/atau warna dalam bentuk tiga dimensi atau dua dimensi yang memberikan kesan estetis dan dapat dipakai untuk menghasilkan suatu produk, barang, komoditas industri, atau kerajinan tangan.",
      statute: "UU No. 31 Tahun 2000 tentang Desain Industri.",
      term: "10 tahun sejak tanggal penerimaan permohonan (tidak dapat diperpanjang).",
      foreignCounselNote:
        "Hak prioritas Konvensi Paris untuk Desain Industri adalah 6 bulan sejak pengajuan pertama di luar negeri. Pendaftaran desain industri wajib memenuhi syarat kebaruan (novelty) sebelum dipublikasikan secara luas.",
      capabilities: [
        "Evaluasi kelayakan dan kebaruan desain produk 2D/3D serta desain kemasan",
        "Penelusuran desain industri terdaftar di basis data DJKI",
        "Penyiapan gambar tampak teknis lengkap (6 sisi + perspektif) dan uraian desain",
        "Pendaftaran dan pengawalan Desain Industri di Indonesia maupun luar negeri",
        "Penanganan oposisi, investigasi validitas, dan penelusuran potensi pelanggaran",
        "Pendampingan lisensi, negosiasi sengketa, dan penegakan hak terhadap peniruan desain",
      ],
      deliverables: [
        "Gambar/foto desain (tampak depan, belakang, kiri, kanan, atas, bawah, dan perspektif)",
        "Surat Kuasa & Surat Pernyataan Kepemilikan / Pengalihan Hak Pendesain",
        "Klasifikasi Locarno serta dokumen prioritas (bila mengklaim hak prioritas 6 bulan)",
      ],
    },
  },
  {
    slug: "copyright",
    category: "core",
    icon: "copyright",
    en: {
      name: "Copyright Recordation & Advisory",
      shortName: "Copyright",
      summary:
        "Safeguard original literary, artistic, musical, audiovisual, architectural, and software works with official DGIP recordation and enforcement.",
      definition:
        "Copyright automatically protects the original tangible expression of ideas—including literature, music, fine art, films, sound recordings, broadcasts, databases, and computer programs—from the moment of fixation. Voluntary recordation with DGIP provides rapid, authoritative prima facie proof of ownership in commercial transactions and disputes.",
      statute: "Law No. 28 of 2014 on Copyright (replacing Law No. 19 of 2002).",
      term: "Creator's lifetime + 70 years (literary, musical, artistic works) · 50 years from first publication (computer programs, films, photographs, corporate-owned works).",
      foreignCounselNote:
        "Indonesia is a Berne Convention signatory, granting automatic cross-border copyright recognition. Recording key software, brand artwork, manuals, or creative assets with DGIP significantly strengthens takedown actions, customs/marketplace complaints, and Commercial Court litigation.",
      capabilities: [
        "Advise on copyright ownership, work-for-hire structures, and fair-dealing boundaries",
        "File and obtain official DGIP electronic Copyright Recordation Certificates (e-Hak Cipta)",
        "Draft and record copyright assignments, Declarations of Entitlement, publishing, and licensing agreements",
        "Conduct anti-piracy investigations and digital marketplace takedowns",
        "Negotiate settlements and litigate copyright infringement disputes in Indonesia",
      ],
      deliverables: [
        "Work sample / digital copy (source code excerpt, artwork, manuscript, audio/video)",
        "Simply signed Power of Attorney & Declaration of Entitlement",
        "Deed of Assignment (if copyright holder differs from individual creator)",
      ],
    },
    id: {
      name: "Pencatatan & Perlindungan Hak Cipta",
      shortName: "Hak Cipta",
      summary:
        "Amankan karya tulis, seni, musik, film, fotografi, arsitektur, dan program komputer melalui surat pencatatan resmi DJKI.",
      definition:
        "Hak Cipta timbul secara otomatis sejak suatu ciptaan diwujudkan dalam bentuk nyata—meliputi karya seni, sastra, musik, film, rekaman suara, basis data, dan program komputer. Pencatatan sukarela (e-Hak Cipta) di DJKI memberikan Surat Pencatatan resmi sebagai bukti kepemilikan awal yang kuat secara hukum.",
      statute: "UU No. 28 Tahun 2014 tentang Hak Cipta (menggantikan UU No. 19 Tahun 2002).",
      term: "Seumur hidup pencipta + 70 tahun (karya tulis, seni, musik) · 50 tahun sejak pengumuman (program komputer, film, fotografi, karya badan hukum).",
      foreignCounselNote:
        "Sebagai negara anggota Konvensi Berne, karya cipta asal Indonesia dan negara anggota saling dilindungi. Pencatatan Hak Cipta sangat dianjurkan untuk perlindungan software, konten digital, desain grafis, dan penyelesaian sengketa di marketplace.",
      capabilities: [
        "Konsultasi kepemilikan hak cipta, karya hubungan kerja, dan pengecualian penggunaan wajar",
        "Pengajuan dan penerbitan Surat Pencatatan Ciptaan resmi di DJKI",
        "Penyusunan dan pencatatan perjanjian pengalihan hak (assignment), penerbitan, dan lisensi",
        "Investigasi pembajakan serta penindakan pelanggaran di media digital dan pasar fisik",
        "Negosiasi penyelesaian sengketa dan litigasi pelanggaran Hak Cipta",
      ],
      deliverables: [
        "Contoh ciptaan (naskah, cuplikan kode program, karya visual, audio, atau video)",
        "Surat Kuasa & Surat Pernyataan Kepemilikan Ciptaan",
        "Akta Pengalihan Hak (apabila pemegang hak cipta adalah perusahaan/bukan pencipta langsung)",
      ],
    },
  },
  {
    slug: "trade-secrets",
    category: "core",
    icon: "lock",
    en: {
      name: "Trade Secrets & Confidentiality",
      shortName: "Trade Secrets",
      summary:
        "Protect proprietary formulas, manufacturing know-how, algorithms, and commercial data through legally enforceable confidentiality frameworks.",
      definition:
        "Trade secrets protect confidential technological or business information possessing economic value that is kept secret through reasonable protective measures. Unlike patents, trade secrets require no public disclosure and remain protected indefinitely so long as secrecy is preserved.",
      statute: "Law No. 30 of 2000 on Trade Secrets.",
      term: "Indefinite—for as long as the information remains confidential and commercially valuable.",
      foreignCounselNote:
        "Indonesian courts require clear documentary proof that reasonable secrecy safeguards were in place. We draft bilingual Indonesian/English NDAs, employee confidentiality covenants, and trade secret license recordals compliant with Law No. 30 of 2000.",
      capabilities: [
        "Audit proprietary know-how to decide between patent filing vs. trade secret retention",
        "Draft bilingual Non-Disclosure Agreements (NDAs) and employee/contractor IP confidentiality clauses",
        "Structure and record Trade Secret Transfer and Licensing Agreements at DGIP",
        "Advise on breach response, civil damages claims, and criminal trade secret enforcement",
      ],
      deliverables: [
        "Bilingual NDA & Employee Confidentiality Suite",
        "Internal Trade Secret Governance Policy",
        "DGIP License/Transfer Recordation Filing (where licensed to Indonesian entities)",
      ],
    },
    id: {
      name: "Rahasia Dagang & Kerahasiaan Bisnis",
      shortName: "Rahasia Dagang",
      summary:
        "Lindungi formula, resep, metode produksi, know-how, dan data komersial bernilai ekonomis melalui kerangka perjanjian kerahasiaan.",
      definition:
        "Rahasia Dagang melindungi informasi di bidang teknologi dan/atau bisnis yang tidak diketahui umum, memiliki nilai ekonomi karena berguna dalam kegiatan usaha, dan dijaga kerahasiaannya oleh pemiliknya melalui upaya yang patut.",
      statute: "UU No. 30 Tahun 2000 tentang Rahasia Dagang.",
      term: "Tidak terbatas—selama kerahasiaan dan nilai ekonominya tetap terjaga.",
      foreignCounselNote:
        "Penegakan Rahasia Dagang menuntut bukti bahwa pemilik telah menerapkan langkah kerahasiaan yang wajar. Kami menyusun perjanjian NDA, klausul kerahasiaan karyawan/mitra, hingga pencatatan lisensi Rahasia Dagang di DJKI.",
      capabilities: [
        "Evaluasi strategis perlindungan antara jalur Paten vs. Rahasia Dagang",
        "Penyusunan Perjanjian Kerahasiaan (NDA) dan klausul kerahasiaan karyawan/vendor",
        "Penyusunan dan pencatatan perjanjian pengalihan hak atau lisensi Rahasia Dagang di DJKI",
        "Penanganan pelanggaran kerahasiaan, gugatan perdata, dan pelaporan pidana",
      ],
      deliverables: [
        "Dokumen NDA & Klausul Kerahasiaan Karyawan dwibahasa",
        "Panduan Tata Kelola Rahasia Dagang internal",
        "Pencatatan Lisensi/Pengalihan Rahasia Dagang di DJKI",
      ],
    },
  },
  {
    slug: "circuit-layout-rights",
    category: "core",
    icon: "circuitBoard",
    en: {
      name: "Circuit Layout Rights (Integrated Circuits)",
      shortName: "Circuit Layout Rights",
      summary:
        "Register and safeguard original three-dimensional layout designs of semiconductor chips and integrated electronic circuits.",
      definition:
        "Layout Designs of Integrated Circuits (DTLST) protect original spatial designs of electronic elements and interconnections used to manufacture integrated circuits—critical across microelectronics, medical devices, telecommunications, and industrial hardware.",
      statute: "Law No. 32 of 2000 on Layout Designs of Integrated Circuits.",
      term: "10 years from first commercial exploitation anywhere or from the filing date (must be filed within 2 years of first commercial exploitation).",
      foreignCounselNote:
        "Supported by our dedicated Electronics engineering specialists, we prepare accurate layout drawings, mask descriptions, and DGIP filings to secure exclusive rights against unauthorized copying, chip fabrication, or commercial importation.",
      capabilities: [
        "Assess originality and statutory filing eligibility (within 2-year commercial exploitation window)",
        "Prepare technical drawings/photographs and circuit layout descriptions with electronics specialists",
        "File and prosecute Integrated Circuit Layout applications before DGIP",
        "Enforce exclusive rights against unauthorized copying, chip manufacturing, or importation",
      ],
      deliverables: [
        "Detailed layout drawings or photographs of the integrated circuit",
        "Statement of first commercial exploitation date (if previously exploited)",
        "Power of Attorney & Declaration of Originality/Ownership",
      ],
    },
    id: {
      name: "Desain Tata Letak Sirkuit Terpadu (DTLST)",
      shortName: "Sirkuit Terpadu",
      summary:
        "Daftarkan dan lindungi kreasi rancangan peletakan tiga dimensi komponen chip dan sirkuit elektronik terpadu.",
      definition:
        "Desain Tata Letak Sirkuit Terpadu (DTLST) melindungi kreasi orisinal rancangan peletakan tiga dimensi berbagai elemen aktif dan interkoneksi yang digunakan untuk membuat sirkuit terpadu (IC/chip).",
      statute: "UU No. 32 Tahun 2000 tentang Desain Tata Letak Sirkuit Terpadu.",
      term: "10 tahun sejak tanggal pertama kali dieksploitasi secara komersial atau sejak tanggal penerimaan (wajib diajukan paling lambat 2 tahun sejak eksploitasi komersial pertama).",
      foreignCounselNote:
        "Didukung spesialis Elektronika internal kami, permohonan DTLST disusun secara presisi untuk memberi hak eksklusif atas penggandaan desain, pembuatan sirkuit, dan impor/distribusi komersial.",
      capabilities: [
        "Analisis orisinalitas dan pemenuhan tenggat 2 tahun eksploitasi komersial pertama",
        "Penyiapan gambar teknis/foto dan uraian desain bersama spesialis elektronika",
        "Pengajuan dan pengawalan pendaftaran DTLST di DJKI",
        "Penegakan hak terhadap penggandaan ilegal, produksi chip, atau impor tanpa izin",
      ],
      deliverables: [
        "Salinan gambar atau foto desain tata letak sirkuit terpadu",
        "Uraian teknis dan tanggal eksploitasi komersial pertama (jika sudah dipasarkan)",
        "Surat Kuasa & Surat Pernyataan Kepemilikan/Orisinalitas",
      ],
    },
  },
  {
    slug: "plant-breeders-rights",
    category: "core",
    icon: "sprout",
    en: {
      name: "Plant Breeder's Rights (Plant Variety Protection)",
      shortName: "Plant Breeder's Rights",
      summary:
        "Secure exclusive commercial rights over new, distinct, uniform, and stable (DUS) agricultural and botanical plant varieties in Indonesia.",
      definition:
        "Plant Variety Protection (PVT / Plant Breeder's Rights) grants breeders exclusive rights to produce, propagate, market, export, import, and collect royalties on new plant varieties that are novel, distinct, uniform, and stable.",
      statute: "Law No. 29 of 2000 on Plant Variety Protection (PVT).",
      term: "20 years for annual plants · 25 years for perennial plants.",
      foreignCounselNote:
        "Administered by the Center for Plant Variety Protection and Agricultural Licensing (PVTPP) under Indonesia's Ministry of Agriculture. Supported by our Biological Pharmacy & life-sciences expertise, we coordinate filings, DUS testing documentation, and licensing.",
      capabilities: [
        "Advise on novelty and DUS (Distinctness, Uniformity, Stability) eligibility criteria",
        "Prepare technical botanical descriptions and file PVT applications with the Ministry of Agriculture (PVTPP)",
        "Coordinate foreign priority filings and royalty/licensing frameworks for seed & agri-tech enterprises",
        "Enforce exclusive propagation and commercial distribution rights",
      ],
      deliverables: [
        "Technical variety description & genealogy documentation",
        "Power of Attorney & Breeder Assignment (if applicant is a corporation)",
        "DUS test results or local testing coordination",
      ],
    },
    id: {
      name: "Perlindungan Varietas Tanaman (PVT)",
      shortName: "Varietas Tanaman",
      summary:
        "Peroleh hak eksklusif komersial atas varietas tanaman baru yang unik, seragam, dan stabil (BUSS) di Indonesia.",
      definition:
        "Hak Perlindungan Varietas Tanaman (PVT) memberikan hak eksklusif kepada pemulia untuk memproduksi, memperbanyak, memasarkan, mengekspor, mengimpor, dan menerima royalti atas varietas tanaman baru yang memenuhi syarat Baru, Unik, Seragam, dan Stabil.",
      statute: "UU No. 29 Tahun 2000 tentang Perlindungan Varietas Tanaman.",
      term: "20 tahun untuk tanaman semusim · 25 tahun untuk tanaman tahunan.",
      foreignCounselNote:
        "Dikelola oleh Pusat Perlindungan Varietas Tanaman dan Perizinan Pertanian (PVTPP) Kementerian Pertanian RI. Didukung keahlian Farmasi Biologi kami dalam koordinasi dokumen teknis dan uji BUSS.",
      capabilities: [
        "Konsultasi kelayakan kebaruan dan kriteria BUSS (Baru, Unik, Seragam, Stabil)",
        "Penyusunan deskripsi botanis dan pengajuan permohonan PVT ke PVTPP Kementerian Pertanian",
        "Koordinasi hak prioritas, perjanjian lisensi benih, dan skema royalti",
        "Penegakan hak eksklusif perbanyakan dan distribusi komersial varietas",
      ],
      deliverables: [
        "Deskripsi lengkap varietas dan silsilah pemuliaan tanaman",
        "Surat Kuasa & Pengalihan Hak Pemulia",
        "Dokumen hasil uji BUSS atau koordinasi pengujian lokal",
      ],
    },
  },
  {
    slug: "domain-names",
    category: "specialized",
    icon: "globe",
    en: {
      name: "Domain Names & Online Brand Disputes",
      shortName: "Domain Names",
      summary:
        "Protect .id, .co.id, and global domain assets against cybersquatting through strategic registration and PANDI / UDRP dispute resolution.",
      definition:
        "Aligning domain ownership with trademark portfolios prevents brand dilution and impersonation. We advise on Indonesian ccTLD (.id / .co.id) compliance and prosecute domain name disputes before PANDI (PPND) and international UDRP panels.",
      statute: "Law No. 20 of 2016 on Trademarks, Indonesian Electronic Information & Transactions Law, and PANDI PPND Policy.",
      term: "Annual / multi-year registration aligned with active trademark protection.",
      foreignCounselNote:
        "Foreign brand owners targeting Indonesia frequently encounter .co.id or .id cybersquatting. A registered Indonesian trademark provides decisive leverage in PANDI domain recovery proceedings.",
      capabilities: [
        "Coordinate defensive .id / .co.id domain name strategy aligned with trademark filings",
        "File and argue domain name recovery complaints under PANDI (PPND) and WIPO UDRP",
        "Draft cease-and-desist notices and negotiate domain transfers",
        "Monitor bad-faith domain registrations and digital brand impersonation",
      ],
      deliverables: [
        "Domain availability & conflict assessment",
        "PPND / UDRP formal complaint submission & evidence dossier",
        "Domain transfer settlement agreements",
      ],
    },
    id: {
      name: "Nama Domain & Sengketa Merek Digital",
      shortName: "Nama Domain",
      summary:
        "Lindungi aset domain .id, .co.id, dan gTLD dari cybersquatting melalui strategi registrasi dan penyelesaian sengketa PANDI / UDRP.",
      definition:
        "Penyelarasan nama domain dengan portofolio merek mencegah penyalahgunaan identitas digital. Kami mendampingi kepatuhan registrasi domain .id/.co.id serta penyelesaian sengketa domain di PANDI (PPND) maupun forum UDRP internasional.",
      statute: "UU No. 20 Tahun 2016 tentang Merek, UU ITE, dan Kebijakan Penyelesaian Perselisihan Nama Domain (PPND) PANDI.",
      term: "Pendaftaran berkala tahunan yang selaras dengan masa berlaku merek terdaftar.",
      foreignCounselNote:
        "Kepemilikan sertifikat merek terdaftar di Indonesia menjadi landasan hukum utama untuk mengambil alih domain .id/.co.id yang didaftarkan dengan itikad tidak baik.",
      capabilities: [
        "Strategi pendaftaran defensif domain .id / .co.id selaras dengan portofolio merek",
        "Pengajuan gugatan pemulihan domain melalui mekanisme PPND PANDI dan WIPO UDRP",
        "Pengiriman somasi (cease-and-desist) dan negosiasi pengalihan domain",
        "Pemantauan registrasi domain beritikad tidak baik dan peniruan merek daring",
      ],
      deliverables: [
        "Analisis ketersediaan dan potensi konflik domain",
        "Berkas permohonan sengketa PPND / UDRP beserta alat bukti",
        "Perjanjian pengalihan domain",
      ],
    },
  },
  {
    slug: "searching",
    category: "specialized",
    icon: "search",
    en: {
      name: "IP Searching & Clearance",
      shortName: "IP Searching",
      summary:
        "Minimize refusal and infringement risk before launch with thorough Indonesian trademark, patent prior-art, FTO, and industrial design searches.",
      definition:
        "Pre-filing clearance searching is the most cost-effective safeguard in Indonesian IP strategy—identifying conflicting earlier registrations, prior art, and potential infringement exposure prior to filing or commercial market entry.",
      statute: "DGIP Official Registers & International Patent/Design Databases.",
      term: "Typical turnaround: 2–5 business days with written legal opinion.",
      foreignCounselNote:
        "Our search reports include phonetic, visual, and conceptual Indonesian-language similarity analysis—catching local linguistic conflicts automated tools miss.",
      capabilities: [
        "Identical and similarity trademark searches across single or multiple Nice classes",
        "Patent prior-art, patentability, invalidity, and Freedom-to-Operate (FTO) searches",
        "Registered industrial design novelty & conflict searches",
        "Written registrability and risk-mitigation legal opinions",
      ],
      deliverables: [
        "Detailed conflict matrix with DGIP application/registration status",
        "Risk rating & actionable filing strategy memorandum",
      ],
    },
    id: {
      name: "Penelusuran & Analisis Kelayakan HKI",
      shortName: "Penelusuran HKI",
      summary:
        "Minimalkan risiko penolakan dan sengketa sebelum peluncuran melalui penelusuran merek, prior-art paten, FTO, dan desain industri.",
      definition:
        "Penelusuran pra-pendaftaran adalah langkah paling hemat biaya untuk mengidentifikasi merek serupa, teknologi terdahulu (prior art), atau risiko pelanggaran hak pihak lain sebelum berinvestasi pada peluncuran produk.",
      statute: "Pangkalan Data Resmi DJKI & Basis Data Paten/Desain Internasional.",
      term: "Estimasi pengerjaan: 2–5 hari kerja lengkap dengan opini hukum tertulis.",
      foreignCounselNote:
        "Laporan penelusuran kami mencakup analisis kemiripan fonetik, visual, dan konseptual dalam Bahasa Indonesia maupun Bahasa Inggris agar risiko penolakan dapat diantisipasi sejak awal.",
      capabilities: [
        "Penelusuran kemiripan merek pada satu atau beberapa kelas barang/jasa Nice",
        "Penelusuran prior-art, kebaruan paten, validitas, dan Freedom-to-Operate (FTO)",
        "Penelusuran kebaruan dan konflik Desain Industri terdaftar",
        "Opini hukum tertulis mengenai peluang pendaftaran dan mitigasi risiko",
      ],
      deliverables: [
        "Matriks hasil penelusuran lengkap dengan status permohonan/pendaftaran DJKI",
        "Memorandum tingkat risiko dan rekomendasi strategi pendaftaran",
      ],
    },
  },
  {
    slug: "watching",
    category: "specialized",
    icon: "eye",
    en: {
      name: "IP Watching & Gazette Monitoring",
      shortName: "IP Watching",
      summary:
        "Continuous monitoring of Indonesia's Official IP Gazettes so you never miss the strict 2-month trademark or 3-month industrial design opposition window.",
      definition:
        "Indonesia's DGIP publishes newly filed trademarks, patents, and industrial designs in Official Gazettes with tight statutory opposition deadlines. Proactive watching alerts you immediately when a third party attempts to register a confusingly similar mark or overlapping invention.",
      statute: "Official Gazettes of DGIP under Law No. 20/2016, Law No. 13/2016 (as amended by Law No. 65/2024), and Law No. 31/2000.",
      term: "Ongoing annual monitoring subscriptions with instant conflict alerts.",
      foreignCounselNote:
        "Filing an opposition during the 2-month trademark publication window is dramatically faster and more economical than pursuing post-registration cancellation in the Commercial Court.",
      capabilities: [
        "Continuous monitoring of DGIP Trademark Official Gazettes for identical and phonetically similar marks",
        "Patent and Industrial Design competitor publication tracking",
        "Timely conflict alerts with opposition deadline calculation and strategic recommendation",
        "Online marketplace and commercial market infringement surveillance",
      ],
      deliverables: [
        "Conflict Alert Dossier with side-by-side comparison and deadline tracker",
        "Rapid transition to opposition drafting upon client instruction",
      ],
    },
    id: {
      name: "Pemantauan & Pengawasan HKI (Watching)",
      shortName: "Watching HKI",
      summary:
        "Pemantauan berkala Berita Resmi DJKI agar Anda tidak melewatkan tenggat oposisi merek (2 bulan) atau desain industri (3 bulan).",
      definition:
        "DJKI mengumumkan setiap permohonan merek, paten, dan desain industri melalui Berita Resmi dengan masa oposisi yang ketat. Layanan watching memastikan Anda menerima peringatan dini bila ada pihak ketiga mendaftarkan merek serupa atau invensi tumpang tindih.",
      statute: "Berita Resmi DJKI sesuai UU Merek No. 20/2016, UU Paten No. 13/2016 (jo. UU 65/2024), dan UU Desain Industri No. 31/2000.",
      term: "Layanan pemantauan berkelanjutan per tahun dengan notifikasi konflik cepat.",
      foreignCounselNote:
        "Mengajukan oposisi pada masa pengumuman 2 bulan jauh lebih cepat dan ekonomis dibandingkan mengajukan gugatan pembatalan di Pengadilan Niaga setelah merek terlanjur terdaftar.",
      capabilities: [
        "Pemantauan rutin Berita Resmi Merek DJKI atas kemiripan visual maupun fonetik",
        "Pelacakan publikasi Paten dan Desain Industri kompetitor",
        "Laporan peringatan dini lengkap dengan batas waktu oposisi dan rekomendasi hukum",
        "Pemantauan peredaran produk palsu di marketplace dan pasar fisik",
      ],
      deliverables: [
        "Laporan Peringatan Konflik dengan perbandingan merek/desain dan tenggat oposisi",
        "Kesiapan penyusunan keberatan/oposisi segera atas instruksi klien",
      ],
    },
  },
  {
    slug: "renewal",
    category: "specialized",
    icon: "refreshCw",
    en: {
      name: "Renewals, Annuities & Patent Implementation Reporting",
      shortName: "Renewals & Annuities",
      summary:
        "Docketing and timely payment of trademark renewals, patent annuities, and mandatory annual Article 20A patent working statements.",
      definition:
        "Maintaining active IP rights in Indonesia requires strict adherence to statutory renewal dates, annual patent maintenance fees (annuities), and the mandatory annual patent implementation statement under Law No. 65 of 2024.",
      statute: "Law No. 20/2016 (Trademarks) & Law No. 13/2016 as amended by Law No. 65/2024 (Article 20A Patent Working Reports).",
      term: "Trademarks: every 10 years (6-month pre-expiry window & 6-month grace period) · Patents: annual annuity & annual working report.",
      foreignCounselNote:
        "We maintain redundant multi-stage docketing reminders for global portfolios, handling bulk annuity payments, Article 20A declarations, and recordals of address/name changes or assignments.",
      capabilities: [
        "Automated docketing and timely filing of Indonesian trademark renewals (including grace-period filings)",
        "Annual patent annuity calculations, payments, and official DGIP receipt delivery",
        "Preparation and submission of mandatory annual Article 20A patent implementation reports",
        "Recordal of assignments, mergers, name/address changes, and license agreements",
      ],
      deliverables: [
        "Official DGIP Renewal Certificate / Annuity Payment Receipt",
        "Annual Article 20A Implementation Filing Confirmation",
      ],
    },
    id: {
      name: "Perpanjangan, Anuitas & Pelaporan Paten",
      shortName: "Perpanjangan & Anuitas",
      summary:
        "Pengelolaan tenggat perpanjangan merek, biaya tahunan (anuitas) paten, serta laporan tahunan pelaksanaan paten Pasal 20A.",
      definition:
        "Mempertahankan keabsahan hak HKI menuntut kepatuhan penuh terhadap jadwal perpanjangan merek 10 tahunan, pembayaran biaya tahunan paten, serta kewajiban laporan tahunan pelaksanaan paten berdasarkan UU No. 65 Tahun 2024.",
      statute: "UU Merek No. 20/2016 & UU Paten No. 13/2016 jo. UU No. 65/2024 (Pasal 20A).",
      term: "Merek: setiap 10 tahun (jendela 6 bulan sebelum habis & masa tenggang 6 bulan) · Paten: pembayaran & laporan tahunan.",
      foreignCounselNote:
        "Sistem pemantauan tenggat berlapis kami memastikan tidak ada aset HKI yang kedaluwarsa atau rentan dihapus, termasuk pencatatan perubahan nama/alamat dan pengalihan hak.",
      capabilities: [
        "Pengingat jadwal dan pengurusan perpanjangan merek tepat waktu (termasuk masa tenggang)",
        "Perhitungan dan pembayaran biaya tahunan (anuitas) paten di DJKI",
        "Penyusunan dan penyampaian pernyataan tahunan pelaksanaan paten (Pasal 20A)",
        "Pencatatan pengalihan hak, merger, perubahan nama/alamat, dan lisensi",
      ],
      deliverables: [
        "Sertifikat Perpanjangan Merek / Bukti Resmi Pembayaran Anuitas DJKI",
        "Tanda Terima Pelaporan Tahunan Pelaksanaan Paten (Pasal 20A)",
      ],
    },
  },
  {
    slug: "opposition",
    category: "specialized",
    icon: "scale",
    en: {
      name: "Oppositions, Appeals & Cancellations",
      shortName: "Oppositions & Appeals",
      summary:
        "Defend market exclusivity by blocking conflicting third-party applications and appealing provisional refusals before DGIP and Appeal Commissions.",
      definition:
        "Contentious administrative proceedings allow rightful IP owners to challenge bad-faith or confusingly similar applications during publication, defend against third-party oppositions, and appeal refusals before Indonesia's Trademark or Patent Appeal Commissions.",
      statute: "Law No. 20/2016, Law No. 13/2016 (jo. Law No. 65/2024), Law No. 31/2000, and MOL Reg. No. 5/2026.",
      term: "Trademark Opposition: 2-month publication window · Design Opposition: 3 months · Appeal: 90 days from refusal notification.",
      foreignCounselNote:
        "We assemble persuasive evidence dossiers—including global registration certificates, well-known mark evidence, and prior commercial use—tailored to Indonesian examiners and Appeal Commission jurisprudence.",
      capabilities: [
        "Draft and file well-evidenced Trademark, Patent, and Industrial Design oppositions",
        "Prepare counter-statements defending client applications against third-party oppositions",
        "Represent applicants before the Indonesian Trademark Appeal Commission and Patent Appeal Commission",
        "Advise on post-registration cancellation and 5-year non-use deletion strategies",
      ],
      deliverables: [
        "Substantive Legal Brief & Evidentiary Annexes in Indonesian",
        "Official DGIP / Appeal Commission Filing Receipt & Status Tracking",
      ],
    },
    id: {
      name: "Oposisi, Banding & Pembatalan HKI",
      shortName: "Oposisi & Banding",
      summary:
        "Hadang permohonan pihak ketiga yang meniru aset Anda dan ajukan sanggahan atau banding atas penolakan di DJKI & Komisi Banding.",
      definition:
        "Upaya administratif kontensius memungkinkan pemilik HKI mencegah pendaftaran merek/desain/paten beritikad tidak baik selama masa pengumuman, mempertahankan permohonan dari keberatan pihak lain, serta mengajukan banding atas penolakan.",
      statute: "UU No. 20/2016, UU No. 13/2016 jo. UU No. 65/2024, UU No. 31/2000, dan Permenkum No. 5/2026.",
      term: "Oposisi Merek: 2 bulan masa pengumuman · Desain Industri: 3 bulan · Banding: 90 hari sejak surat penolakan.",
      foreignCounselNote:
        "Kami menyusun argumentasi hukum komprehensif disertai bukti kepemilikan, reputasi merek terkenal, dan bukti penggunaan komersial yang sesuai dengan praktik pemeriksa DJKI dan Komisi Banding.",
      capabilities: [
        "Penyusunan dan pengajuan keberatan/oposisi Merek, Paten, dan Desain Industri",
        "Penyusunan sanggahan (counter-statement) untuk mempertahankan permohonan klien",
        "Pendampingan banding di hadapan Komisi Banding Merek dan Komisi Banding Paten",
        "Strategi pembatalan pendaftaran itikad tidak baik maupun penghapusan non-use 5 tahun",
      ],
      deliverables: [
        "Memori Oposisi / Sanggahan / Banding beserta bundel alat bukti lengkap",
        "Tanda terima resmi DJKI / Komisi Banding dan pemantauan putusan",
      ],
    },
  },
  {
    slug: "investigation",
    category: "specialized",
    icon: "shieldAlert",
    en: {
      name: "IP Investigation & Anti-Counterfeiting",
      shortName: "Investigation",
      summary:
        "Discreet Indonesian market investigations, evidence gathering, non-use use-checks, and counterfeit supply-chain tracing.",
      definition:
        "Successful IP enforcement or non-use cancellation in Indonesia depends on verifiable, court-admissible field intelligence. Our investigation practice uncovers counterfeit distribution channels, verifies genuine commercial use, and secures evidence for raids or litigation.",
      statute: "Indonesian IP Laws, Commercial Court Evidentiary Rules & Criminal Procedure Code.",
      term: "Tailored field investigations with documented photographic and purchase-trap reports.",
      foreignCounselNote:
        "Crucial before initiating a 5-year non-use trademark cancellation suit (under MK Decision No. 144/PUU-XXI/2023) or coordinating enforcement actions with Indonesian Police investigators.",
      capabilities: [
        "In-use / non-use trademark market investigations to support cancellation or defense",
        "Counterfeit product trap purchases and distribution-chain identification",
        "Online e-commerce and social-commerce infringement profiling",
        "Evidence preservation for cease-and-desist campaigns, police raids, or Commercial Court filings",
      ],
      deliverables: [
        "Confidential Investigation Report with dated photographic & sample evidence",
        "Actionable Enforcement Roadmap (warning letter, takedown, civil, or criminal route)",
      ],
    },
    id: {
      name: "Investigasi Pasar & Anti-Pemalsuan",
      shortName: "Investigasi HKI",
      summary:
        "Investigasi pasar secara rahasia, pengumpulan alat bukti pelanggaran, verifikasi penggunaan merek (in-use check), dan pelacakan produk palsu.",
      definition:
        "Keberhasilan penegakan hukum HKI maupun gugatan penghapusan non-use sangat bergantung pada bukti lapangan yang valid. Layanan investigasi kami mengidentifikasi jalur distribusi barang palsu, memverifikasi penggunaan merek secara komersial, serta menyiapkan bukti untuk tindakan hukum.",
      statute: "Undang-Undang HKI Indonesia, Hukum Acara Pengadilan Niaga & KUHAP.",
      term: "Investigasi lapangan terukur dengan laporan bukti pembelian dan dokumentasi lengkap.",
      foreignCounselNote:
        "Sangat krusial sebelum mengajukan gugatan penghapusan merek tidak digunakan 5 tahun berturut-turut (Putusan MK No. 144/PUU-XXI/2023) atau koordinasi penindakan bersama penyidik kepolisian.",
      capabilities: [
        "Investigasi penggunaan merek di pasar (in-use / non-use check) untuk gugatan atau pembelaan",
        "Pembelian sampel uji (trap purchase) dan pelacakan distributor barang palsu",
        "Pemetaan pelanggaran HKI di platform e-commerce dan media sosial",
        "Penyiapan alat bukti untuk somasi, mediasi, pelaporan polisi, atau gugatan Pengadilan Niaga",
      ],
      deliverables: [
        "Laporan Investigasi Rahasia lengkap dengan dokumentasi foto & sampel barang",
        "Rekomendasi langkah penegakan hukum yang terukur dan hemat biaya",
      ],
    },
  },
  {
    slug: "licensing",
    category: "specialized",
    icon: "fileCheck",
    en: {
      name: "IP Licensing, Investment (BKPM) & Food/Drug (BPOM) Approvals",
      shortName: "Licensing & Regulatory",
      summary:
        "Commercialize IP through recorded license agreements and navigate Indonesian Investment (OSS/BKPM) and Food & Drug (BPOM) regulatory approvals.",
      definition:
        "Beyond IP registration, commercializing products in Indonesia requires compliant license recordation and sector approvals. Leveraging 20+ years of Indonesian government relations, Angela Widodo Patent assists both domestic and foreign companies with IP licensing, Investment Licensing (OSS/BKPM), and Food & Drug Registration (BPOM).",
      statute: "Indonesian IP Licensing Regulations (GR No. 36/2018), Investment/OSS-RBA Framework, and BPOM Regulations.",
      term: "End-to-end advisory, drafting, regulatory submission, and DGIP/agency recordation.",
      foreignCounselNote:
        "Under Indonesian IP law, an IP license agreement must be recorded with DGIP to have legal effect against third parties and to substantiate trademark use by a local licensee. We also coordinate BPOM food, cosmetic, and pharmaceutical product approvals alongside trademark filings.",
      capabilities: [
        "Draft, review, and record Patent, Trademark, Copyright, Design, and Trade Secret License Agreements at DGIP",
        "Advise on franchise, technology transfer, and royalty structuring in Indonesia",
        "Coordinate Indonesian Investment Licensing (OSS-RBA / BKPM) for market entry",
        "Assist with Indonesian Food & Drug Authority (BPOM) product registration and compliance",
      ],
      deliverables: [
        "Bilingual IP License / Technology Transfer Agreement & DGIP Recordation Certificate",
        "Regulatory licensing documentation & agency submission tracking (BKPM / BPOM)",
      ],
    },
    id: {
      name: "Lisensi HKI, Izin Investasi (BKPM) & Izin Edar BPOM",
      shortName: "Lisensi & Perizinan",
      summary:
        "Komersialisasikan aset HKI melalui pencatatan lisensi serta urus perizinan Investasi (OSS/BKPM) dan Makanan/Obat (BPOM) secara terpadu.",
      definition:
        "Selain pendaftaran HKI, pemasaran produk di Indonesia memerlukan pencatatan perjanjian lisensi dan izin edar instansi terkait. Berbekal pengalaman 20+ tahun di bidang HKI dan hubungan pemerintahan, kami mendampingi pencatatan lisensi HKI, Izin Investasi (OSS/BKPM), hingga Izin Edar Makanan, Minuman, Kosmetik, dan Obat (BPOM).",
      statute: "PP No. 36 Tahun 2018 tentang Pencatatan Perjanjian Lisensi KI, Regulasi OSS-RBA / BKPM, dan Peraturan BPOM.",
      term: "Pendampingan menyeluruh mulai dari penyusunan dokumen hingga penerbitan izin resmi.",
      foreignCounselNote:
        "Perjanjian lisensi HKI wajib dicatatkan di DJKI agar mengikat pihak ketiga dan menjadi bukti penggunaan merek yang sah oleh penerima lisensi. Sinkronisasi pendaftaran merek dengan izin BPOM mencegah hambatan distribusi produk.",
      capabilities: [
        "Penyusunan dan pencatatan Perjanjian Lisensi Paten, Merek, Hak Cipta, Desain, dan Rahasia Dagang di DJKI",
        "Konsultasi skema waralaba (franchise), alih teknologi, dan struktur royalti",
        "Pengurusan Izin Investasi dan perizinan berusaha (OSS-RBA / BKPM)",
        "Pendampingan registrasi Izin Edar Makanan, Minuman, Suplemen, Kosmetik & Obat (BPOM)",
      ],
      deliverables: [
        "Perjanjian Lisensi HKI dwibahasa & Surat Pencatatan Lisensi DJKI",
        "Kelengkapan berkas dan pengawalan izin usaha/edar (BKPM / BPOM)",
      ],
    },
  },
  {
    slug: "litigation-enforcement",
    category: "specialized",
    icon: "gavel",
    en: {
      name: "IP Litigation & Dispute Settlement",
      shortName: "Litigation & Disputes",
      summary:
        "Representing right holders in Indonesian Commercial Court litigation, Supreme Court cassation, criminal IP enforcement, and strategic settlements.",
      definition:
        "Led by Managing Partner Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.—a licensed Indonesian Advocate (PERADI), registered IP Consultant (AKHKI), and IP lecturer for Police Investigators—we deliver decisive representation across civil Commercial Court litigation, criminal anti-counterfeiting, and negotiated settlements.",
      statute: "Indonesian IP Statutes, Commercial Court Procedures, Supreme Court Jurisprudence, and Arbitration/ADR Law.",
      term: "Commercial Court IP trials typically conclude within 90–180 days from registration.",
      foreignCounselNote:
        "Because our leadership holds both registered IP Consultant status and full PERADI Advocate litigation rights (via our affiliate advocacy practice KDWP), clients enjoy seamless representation from DGIP prosecution straight through Commercial Court trial and Supreme Court cassation.",
      capabilities: [
        "File and defend Trademark, Patent, Industrial Design, and Copyright lawsuits at the Indonesian Commercial Court",
        "Prosecute bad-faith trademark cancellations and 5-year non-use deletion actions",
        "Draft formal cease-and-desist notices, conduct settlement negotiations, and mediate IP disputes",
        "Coordinate criminal IP infringement complaints with Indonesian Police Investigators (PPNS / Polri)",
        "Provide expert technical & legal support across complex patent validity and infringement trials",
      ],
      deliverables: [
        "Pre-litigation Case Merits & Remedies Assessment",
        "Commercial Court Pleadings, Evidentiary Dossiers & Hearing Representation",
        "Binding Settlement & Co-Existence Agreements",
      ],
    },
    id: {
      name: "Litigasi HKI & Penyelesaian Sengketa",
      shortName: "Litigasi & Sengketa",
      summary:
        "Pendampingan gugatan di Pengadilan Niaga, kasasi Mahkamah Agung, penindakan pidana HKI, serta negosiasi penyelesaian sengketa.",
      definition:
        "Dipimpin oleh Managing Partner Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.—Advokat terdaftar (PERADI), Konsultan HKI terdaftar (AKHKI), dan pengajar pelatihan HKI bagi Penyidik Kepolisian—kami memberikan pembelaan tegas di Pengadilan Niaga, pelaporan pidana pemalsuan, maupun mediasi sengketa.",
      statute: "Undang-Undang HKI Indonesia, Hukum Acara Pengadilan Niaga, Yurisprudensi MA, dan UU Arbitrase/APS.",
      term: "Pemeriksaan gugatan HKI di Pengadilan Niaga umumnya diputus dalam 90–180 hari sejak pendaftaran perkara.",
      foreignCounselNote:
        "Kombinasi lisensi Konsultan HKI terdaftar dan izin Advokat PERADI memastikan kesinambungan strategi hukum tanpa celah dari tahap pendaftaran di DJKI hingga persidangan di Pengadilan Niaga dan Mahkamah Agung.",
      capabilities: [
        "Pengajuan dan pembelaan gugatan Merek, Paten, Desain Industri, dan Hak Cipta di Pengadilan Niaga",
        "Gugatan pembatalan merek itikad tidak baik dan gugatan penghapusan non-use 5 tahun",
        "Pengiriman surat peringatan (somasi), mediasi, dan negosiasi perjanjian perdamaian",
        "Pendampingan laporan pidana pelanggaran HKI bersama Penyidik Polri / PPNS DJKI",
        "Dukungan keahlian teknis dan hukum pada sengketa validitas maupun pelanggaran paten",
      ],
      deliverables: [
        "Analisis Kekuatan Perkara & Strategi Upaya Hukum",
        "Gugatan/Jawaban Pengadilan Niaga, Pembuktian & Pendampingan Sidang",
        "Perjanjian Perdamaian / Co-Existence yang mengikat secara hukum",
      ],
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): ServiceItem[] {
  return SERVICES.filter((s) => s.category === category);
}

export function getLocalizedService(service: ServiceItem, locale: Locale) {
  return {
    slug: service.slug,
    category: service.category,
    icon: service.icon,
    ...service[locale],
  };
}
