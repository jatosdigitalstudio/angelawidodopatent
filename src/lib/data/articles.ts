import type { Locale } from "../i18n/types";

export type ArticleCategory =
  | "trademark"
  | "patent"
  | "foreign-filing"
  | "regulatory"
  | "enforcement";

export interface ArticleSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleLocaleContent {
  title: string;
  excerpt: string;
  quickAnswer: string;
  targetKeywords: string[];
  statuteBadge: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
}

export interface ArticleItem {
  slug: string;
  category: ArticleCategory;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  authorId: "imelda-angela" | "yogi-widodo";
  relatedServiceSlug: string;
  en: ArticleLocaleContent;
  id: ArticleLocaleContent;
}

export const ARTICLE_CATEGORIES: {
  key: ArticleCategory;
  en: string;
  id: string;
}[] = [
  { key: "trademark", en: "Trademarks", id: "Merek" },
  { key: "patent", en: "Patents", id: "Paten" },
  { key: "foreign-filing", en: "Foreign Filing", id: "Luar Negeri" },
  { key: "regulatory", en: "BPOM & Licensing", id: "BPOM & Lisensi" },
  { key: "enforcement", en: "Enforcement", id: "Penegakan Hukum" },
];

export const ARTICLE_AUTHORS = {
  "imelda-angela": {
    name: "Imelda Angela",
    enRole: "Senior Consultant · IPR Consultant No. 110/2006",
    idRole: "Konsultan Senior · Konsultan HKI No. 110/2006",
    image: "/images/team/imelda-angela.jpg",
  },
  "yogi-widodo": {
    name: "Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.",
    enRole: "Managing Partner · PERADI · AKHKI · IIPS",
    idRole: "Managing Partner · PERADI · AKHKI · IIPS",
    image: "/images/team/yogi-widodo.jpg",
  },
} as const;

export const ARTICLES: ArticleItem[] = [
  {
    slug: "indonesia-trademark-registration-guide",
    category: "trademark",
    publishedAt: "2026-03-15",
    updatedAt: "2026-11-20",
    readTimeMinutes: 4,
    authorId: "imelda-angela",
    relatedServiceSlug: "trademark",
    en: {
      title: "Indonesia Trademark Registration (2026): Timeline, Steps & 5-Year Non-Use Rule",
      excerpt:
        "How to register a trademark at Indonesia's DGIP under Law No. 20/2016, MK Decision 144/2023, and MOL Reg. No. 5/2026.",
      quickAnswer:
        "Registering a trademark in Indonesia takes 6–9 months for unopposed filings under Law No. 20 of 2016 and MOL Reg. No. 5 of 2026. Indonesia is a first-to-file jurisdiction, grants 10-year renewable protection, requires local IP counsel for foreign applicants, and now applies a 5-year consecutive non-use threshold (MK Decision No. 144/PUU-XXI/2023).",
      targetKeywords: [
        "Indonesia trademark registration",
        "register trademark in Indonesia 2026",
        "DGIP trademark timeline",
        "Indonesia 5 year non-use trademark",
        "MOL Reg 5 of 2026",
      ],
      statuteBadge: "Law 20/2016 · MK 144/2023 · MOL 5/2026",
      sections: [
        {
          heading: "4-Step DGIP Registration Workflow",
          body: "Indonesia follows a strict first-to-file rule—filing before commercial launch prevents bad-faith squatting.",
          bullets: [
            "Clearance Search (2–3 business days): Check visual, phonetic, and Indonesian conceptual similarity across Nice classes.",
            "Electronic Filing & Formality Check (~15 days): Submit mark specimen, Nice specification, simply signed POA, and Declaration of Ownership.",
            "Official Gazette Publication (2 months): Open for third-party oppositions.",
            "Substantive Examination (30 days unopposed / 90 days opposed under MOL Reg. No. 5/2026): Followed by digital certificate issuance.",
          ],
        },
        {
          heading: "Key 2024–2026 Updates for Brand Owners",
          body: "Recent rulings and Ministry of Law regulations modernized Indonesian trademark practice:",
          bullets: [
            "5-Year Non-Use Rule (MK Decision No. 144/PUU-XXI/2023): Extended from 3 years to 5 consecutive years before non-use deletion risk.",
            "Sound Marks & Functional Shapes (MOL Reg. No. 5/2026): Sound marks require audio + notation/sonogram; purely functional shapes are refused.",
            "Force Majeure Recognition: Statutory relief available during verified force majeure disruptions.",
          ],
        },
      ],
      faqs: [
        {
          question: "How long does Indonesian trademark registration take in 2026?",
          answer:
            "Smooth, unopposed applications typically complete in 6–9 months, with substantive examination capped at 30 calendar days under MOL Reg. No. 5 of 2026.",
        },
        {
          question: "Is legalization required for foreign trademark POAs in Indonesia?",
          answer:
            "No. Simply signed Powers of Attorney and Declarations of Ownership are accepted for routine DGIP trademark filings.",
        },
      ],
    },
    id: {
      title: "Panduan Pendaftaran Merek Indonesia (2026): Alur, Waktu & Aturan Non-Use 5 Tahun",
      excerpt:
        "Prosedur daftar merek di DJKI berdasarkan UU No. 20/2016, Putusan MK 144/2023, dan Permenkum No. 5/2026.",
      quickAnswer:
        "Pendaftaran merek di Indonesia umumnya memakan waktu 6–9 bulan untuk permohonan tanpa oposisi berdasarkan UU Merek No. 20/2016 dan Permenkum No. 5/2026. Indonesia menganut sistem first-to-file dengan masa lindung 10 tahun (dapat diperpanjang) dan batas penghapusan non-use kini 5 tahun berturut-turut (Putusan MK No. 144/PUU-XXI/2023).",
      targetKeywords: [
        "cara daftar merek Indonesia 2026",
        "jasa pendaftaran merek DJKI",
        "aturan non-use merek 5 tahun",
        "Permenkum 5 tahun 2026 merek",
      ],
      statuteBadge: "UU 20/2016 · MK 144/2023 · Permenkum 5/2026",
      sections: [
        {
          heading: "4 Tahap Pendaftaran Merek di DJKI",
          body: "Karena Indonesia menganut prinsip pendaftar pertama (first-to-file), pendaftaran sebelum peluncuran sangat disarankan.",
          bullets: [
            "Penelusuran Kemiripan (2–3 hari kerja): Analisis kemiripan visual, bunyi, dan arti pada kelas Nice yang relevan.",
            "Pengajuan Elektronik & Formalitas (~15 hari): Etiket merek, daftar barang/jasa, Surat Kuasa, dan Pernyataan Kepemilikan.",
            "Pengumuman Berita Resmi (2 bulan): Masa pengajuan keberatan/oposisi oleh pihak ketiga.",
            "Pemeriksaan Substantif (maks. 30 hari tanpa oposisi / 90 hari dengan oposisi sesuai Permenkum 5/2026) hingga penerbitan sertifikat.",
          ],
        },
        {
          heading: "Pembaruan Penting Regulasi Merek 2024–2026",
          body: "Pemilik brand dan UMKM wajib memperhatikan tiga perubahan utama:",
          bullets: [
            "Ambang Non-Use 5 Tahun (Putusan MK No. 144/PUU-XXI/2023): Diperpanjang dari 3 tahun menjadi 5 tahun berturut-turut.",
            "Merek Suara & Bentuk Fungsional (Permenkum 5/2026): Pengaturan rekaman/notasi merek suara dan penolakan bentuk fungsional murni.",
            "Pengakuan Force Majeure: Memberikan kepastian hukum saat terjadi keadaan kahar.",
          ],
        },
      ],
      faqs: [
        {
          question: "Berapa lama proses pendaftaran merek di DJKI tahun 2026?",
          answer:
            "Permohonan yang lancar tanpa oposisi umumnya selesai dalam 6–9 bulan dengan pemeriksaan substantif maksimal 30 hari kalender.",
        },
        {
          question: "Apakah UMKM mendapat tarif resmi lebih ringan di DJKI?",
          answer:
            "Ya, pelaku UMKM yang memiliki Surat Keterangan UMKM resmi berhak atas tarif PNBP pendaftaran merek khusus UMKM.",
        },
      ],
    },
  },
  {
    slug: "indonesia-patent-law-65-2024-amendment",
    category: "patent",
    publishedAt: "2026-04-02",
    updatedAt: "2026-11-22",
    readTimeMinutes: 4,
    authorId: "yogi-widodo",
    relatedServiceSlug: "patent",
    en: {
      title: "Indonesia Patent Law No. 65 of 2024: 12-Month Grace Period & Mandatory Art. 20A Reports",
      excerpt:
        "What foreign patent attorneys and inventors must change under Indonesia's Third Patent Law Amendment and MOL Reg. No. 6/2026.",
      quickAnswer:
        "Indonesia's Patent Law No. 65 of 2024 (amending Law No. 13/2016) expands patentable inventions to explicitly cover systems, methods, and uses (supporting digital/AI inventions), doubles the non-prejudicial disclosure grace period to 12 months, and requires patent holders to file an annual Article 20A implementation report with DGIP.",
      targetKeywords: [
        "Indonesia Patent Law No. 65 of 2024",
        "Article 20A patent implementation report Indonesia",
        "Indonesia patent grace period 12 months",
        "MOL Reg 6 of 2026 patent",
      ],
      statuteBadge: "Law No. 65/2024 · MOL Reg. 6/2026",
      sections: [
        {
          heading: "3 Core Changes Under Law No. 65 of 2024",
          body: "Enacted October 28, 2024 and paired with MOL Reg. No. 6 of 2026, the amendment modernizes Indonesia's patent system:",
          bullets: [
            "Expanded Scope: Explicitly recognizes systems, methods, and uses solving specific technical problems—vital for software-implemented and AI technologies.",
            "12-Month Grace Period: Doubles the former 6-month pre-filing disclosure grace period for scientific publications and exhibitions.",
            "Mandatory Annual Working Statement (Art. 20A): Patent owners must annually report how their granted patent is used in Indonesia (local manufacturing, importation, or licensing).",
          ],
        },
        {
          heading: "Filing & Fee Optimization (MOL Reg. No. 6 of 2026)",
          body: "Careful specification drafting reduces official surcharges at filing:",
          bullets: [
            "Keep descriptions within 30 pages and claims within 10 items where feasible to avoid excess page/claim fees.",
            "Match technical drafting to local specialists across Chemical, Mechanical, Electronics, and Biological Pharmacy domains.",
          ],
        },
      ],
      faqs: [
        {
          question: "What happens if a patent holder skips the annual Article 20A report in Indonesia?",
          answer:
            "Non-compliance exposes the patent to compulsory licensing or invalidation risk before the Commercial Court. Angela Widodo Patent handles annual Article 20A filings alongside annuity docketing.",
        },
        {
          question: "Can AI or computer-implemented inventions be patented in Indonesia?",
          answer:
            "Yes, under Law No. 65 of 2024, computer-implemented systems and methods that solve a concrete technical problem with technical effect are eligible for patent examination.",
        },
      ],
    },
    id: {
      title: "UU Paten No. 65 Tahun 2024: Grace Period 12 Bulan & Wajib Laporan Pasal 20A",
      excerpt:
        "Ringkasan praktis perubahan Ketiga UU Paten Indonesia dan Permenkum No. 6/2026 bagi inventor dan perusahaan.",
      quickAnswer:
        "UU Paten No. 65 Tahun 2024 (perubahan ketiga UU No. 13/2016) memperluas cakupan invensi ke sistem, metode, dan penggunaan (termasuk teknologi digital/AI), memperpanjang grace period menjadi 12 bulan, serta mewajibkan laporan tahunan pelaksanaan paten (Pasal 20A) kepada DJKI.",
      targetKeywords: [
        "UU Paten No. 65 Tahun 2024",
        "laporan pelaksanaan paten Pasal 20A",
        "cara daftar paten Indonesia",
        "Permenkum 6 tahun 2026 paten",
      ],
      statuteBadge: "UU No. 65/2024 · Permenkum 6/2026",
      sections: [
        {
          heading: "3 Pembaruan Utama UU No. 65 Tahun 2024",
          body: "Perubahan ini menyelaraskan hukum paten Indonesia dengan standar teknologi modern:",
          bullets: [
            "Cakupan Lebih Luas: Secara tegas mencakup sistem, metode, dan penggunaan yang menyelesaikan masalah teknis (mendukung inovasi digital/AI).",
            "Grace Period 12 Bulan: Diperpanjang dari sebelumnya 6 bulan untuk pengungkapan di pameran atau publikasi ilmiah.",
            "Wajib Laporan Tahunan (Pasal 20A): Pemegang paten wajib melaporkan pelaksanaan paten di Indonesia (produksi, impor, atau lisensi) setiap tahun ke DJKI.",
          ],
        },
        {
          heading: "Efisiensi Biaya Pendaftaran (Permenkum No. 6/2026)",
          body: "Penyusunan spesifikasi yang tepat mencegah biaya tambahan berlebih:",
          bullets: [
            "Optimalkan deskripsi hingga 30 halaman dan maksimal 10 klaim agar tidak terkena biaya kelebihan halaman/klaim.",
            "Gunakan spesialis teknis (Kimia, Mesin, Elektronika, Farmasi Biologi) untuk terjemahan klaim yang akurat.",
          ],
        },
      ],
      faqs: [
        {
          question: "Apa risiko jika tidak melaporkan pelaksanaan paten Pasal 20A?",
          answer:
            "Paten berisiko dikenai lisensi wajib atau gugatan penghapusan di Pengadilan Niaga. Kami mengelola pelaporan Pasal 20A bersamaan dengan pembayaran anuitas.",
        },
        {
          question: "Berapa masa perlindungan Paten Biasa vs Paten Sederhana?",
          answer:
            "Paten Biasa berlaku 20 tahun dan Paten Sederhana berlaku 10 tahun sejak tanggal penerimaan, keduanya tidak dapat diperpanjang.",
        },
      ],
    },
  },
  {
    slug: "pct-national-phase-entry-indonesia",
    category: "foreign-filing",
    publishedAt: "2026-05-10",
    updatedAt: "2026-11-25",
    readTimeMinutes: 3,
    authorId: "yogi-widodo",
    relatedServiceSlug: "patent",
    en: {
      title: "PCT National Phase Entry in Indonesia: 31-Month Deadline & Filing Checklist",
      excerpt:
        "Essential filing checklist for foreign IP attorneys entering the Indonesian PCT national phase before DGIP.",
      quickAnswer:
        "The PCT national phase deadline in Indonesia is 31 months from the earliest priority date. Foreign applicants must appoint a registered Indonesian IP Consultant and submit an Indonesian translation of the specification, claims, and abstract along with a simply signed Power of Attorney and Statement of Ownership.",
      targetKeywords: [
        "PCT national phase entry Indonesia",
        "Indonesia 31 month PCT deadline",
        "Indonesian patent translation",
        "foreign patent counsel Indonesia",
      ],
      statuteBadge: "PCT · 31-Month Deadline",
      sections: [
        {
          heading: "Mandatory Requirements for Entry",
          body: "Provide the following to initiate filing within 24 hours of instruction:",
          bullets: [
            "PCT Publication Number (WO) and English specification/claims/drawings (Word/PDF).",
            "Indonesian translation prepared by our in-house Chemical, Mechanical, Electronics, or Biological Pharmacy specialists.",
            "Simply signed Power of Attorney & Statement of Ownership of Invention (no notarization or apostille).",
            "Substantive Examination Request due within 36 months from the international filing date.",
          ],
        },
        {
          heading: "Late Entry & Translation Deadlines",
          body: "Avoid unnecessary surcharges by instructing early:",
          bullets: [
            "Indonesian translation can follow within 30 working days of filing under current rules, though filing complete at entry is safest.",
            "Late PCT entry (up to 12 months past 31 months) is strictly limited to proven unintentional delay and incurs heavy official surcharges.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can we file a PCT national phase entry in Indonesia on short notice?",
          answer:
            "Yes. Send us the WO number and English specification; we respond within 24 hours and can secure the Indonesian filing date immediately while completing formal Indonesian translation within the statutory window.",
        },
        {
          question: "Does Indonesia accept electronic signatures on patent POAs?",
          answer:
            "Scanned wet-ink signatures by an authorized corporate officer are standard and accepted without notarization or consular legalization.",
        },
      ],
    },
    id: {
      title: "Masuk Fase Nasional PCT di Indonesia: Tenggat 31 Bulan & Daftar Dokumen",
      excerpt:
        "Panduan ringkas syarat, terjemahan, dan batas waktu pendaftaran paten PCT ke DJKI Indonesia.",
      quickAnswer:
        "Batas waktu masuk Fase Nasional PCT di Indonesia adalah 31 bulan sejak tanggal prioritas paling awal. Pemohon asing wajib menunjuk Konsultan HKI terdaftar dan menyerahkan terjemahan Bahasa Indonesia atas deskripsi, klaim, dan abstrak disertai Surat Kuasa dan Pernyataan Kepemilikan.",
      targetKeywords: [
        "fase nasional PCT Indonesia",
        "batas waktu PCT 31 bulan Indonesia",
        "konsultan paten internasional Jakarta",
      ],
      statuteBadge: "PCT · Tenggat 31 Bulan",
      sections: [
        {
          heading: "Dokumen Wajib Pengajuan PCT",
          body: "Siapkan kelengkapan berikut agar pengajuan dapat langsung diproses:",
          bullets: [
            "Nomor Publikasi PCT (WO) dan naskah spesifikasi, klaim, serta gambar dalam Bahasa Inggris.",
            "Terjemahan Bahasa Indonesia oleh spesialis teknis Kimia, Mesin, Elektronika, atau Farmasi Biologi kami.",
            "Surat Kuasa & Pernyataan Kepemilikan Invensi bertanda tangan sederhana (tanpa legalisasi notaris).",
            "Permohonan Pemeriksaan Substantif wajib diajukan maksimal 36 bulan sejak tanggal penerimaan internasional.",
          ],
        },
      ],
      faqs: [
        {
          question: "Apakah pengajuan PCT mendesak dapat diproses cepat?",
          answer:
            "Ya, kami merespons instruksi dalam 24 jam dan dapat segera mengamankan tanggal penerimaan (filing date) di DJKI.",
        },
      ],
    },
  },
  {
    slug: "madrid-protocol-provisional-refusal-indonesia",
    category: "foreign-filing",
    publishedAt: "2026-06-08",
    updatedAt: "2026-11-28",
    readTimeMinutes: 3,
    authorId: "imelda-angela",
    relatedServiceSlug: "trademark",
    en: {
      title: "Madrid Protocol Provisional Refusals in Indonesia: Deadlines & Defense Strategy",
      excerpt:
        "How international brand owners overcome DGIP provisional refusals within Indonesia's strict 30-working-day response window.",
      quickAnswer:
        "When Indonesia's DGIP issues a Provisional Refusal against a Madrid Protocol designation, the foreign holder has 30 working days from the notification date to file a substantive response—and must act through a registered Indonesian IP Consultant. Letters of Consent, specification limits, or prior-mark non-use actions can resolve citations.",
      targetKeywords: [
        "Madrid Protocol Indonesia",
        "provisional refusal Indonesia trademark",
        "30 working days DGIP refusal",
        "Indonesian local trademark counsel",
      ],
      statuteBadge: "Madrid Protocol · 30 Working Days",
      sections: [
        {
          heading: "Why DGIP Issues Provisional Refusals",
          body: "Common refusal grounds in Indonesia include:",
          bullets: [
            "Relative Grounds: Prior identical or similar marks in the same or related Nice class.",
            "Absolute Grounds: Descriptiveness in English or Bahasa Indonesia, or functional 3D shapes (MOL Reg. No. 5/2026).",
            "Broad Specifications: Class headings or overly broad descriptions requiring narrowing.",
          ],
        },
        {
          heading: "Proven Overcoming Strategies",
          body: "Our trademark team prepares tailored Indonesian legal arguments backed by evidence:",
          bullets: [
            "File substantive distinctiveness and phonetic/visual dissimilarity arguments within 30 working days.",
            "Narrow overlapping goods/services or submit a Letter of Consent (evaluated alongside overall confusion risk).",
            "Attack blocking deadwood registrations via a 5-year non-use cancellation action where appropriate.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can the 30-working-day Madrid refusal deadline in Indonesia be extended?",
          answer:
            "Standard extensions are not routinely granted except in verified force majeure cases under MOL Reg. No. 5/2026—prompt local counsel instruction is essential.",
        },
      ],
    },
    id: {
      title: "Menanggapi Usul Penolakan Sementara Protokol Madrid di Indonesia",
      excerpt:
        "Strategi mengatasi Provisional Refusal DJKI dalam tenggat ketat 30 hari kerja melalui Konsultan HKI terdaftar.",
      quickAnswer:
        "Apabila DJKI menerbitkan Usul Penolakan Sementara (Provisional Refusal) terhadap pendaftaran Protokol Madrid yang menunjuk Indonesia, pemohon memiliki tenggat 30 hari kerja untuk mengajukan tanggapan tertulis dan wajib diwakili Konsultan HKI terdaftar di Indonesia.",
      targetKeywords: [
        "Protokol Madrid Indonesia",
        "usul penolakan merek DJKI",
        "tanggapan penolakan merek 30 hari",
      ],
      statuteBadge: "Protokol Madrid · 30 Hari Kerja",
      sections: [
        {
          heading: "Strategi Mengatasi Usul Penolakan",
          body: "Pendekatan hukum yang tepat memaksimalkan peluang pendaftaran diterima:",
          bullets: [
            "Menyusun argumentasi perbedaan visual, fonetik, dan konseptual secara rinci dalam 30 hari kerja.",
            "Membatasi uraian jenis barang/jasa yang tumpang tindih dengan merek pembanding.",
            "Mengajukan penghapusan merek penghalang apabila terbukti tidak digunakan selama 5 tahun berturut-turut.",
          ],
        },
      ],
      faqs: [
        {
          question: "Apakah perusahaan Indonesia juga bisa mendaftar ke luar negeri lewat Protokol Madrid?",
          answer:
            "Ya, berbekal permohonan atau sertifikat merek dasar di DJKI, kami membantu pengajuan internasional ke 130+ negara anggota Protokol Madrid.",
        },
      ],
    },
  },
  {
    slug: "trademark-vs-bpom-registration-indonesia",
    category: "regulatory",
    publishedAt: "2026-07-14",
    updatedAt: "2026-12-01",
    readTimeMinutes: 3,
    authorId: "imelda-angela",
    relatedServiceSlug: "licensing",
    en: {
      title: "Trademark vs. BPOM Registration in Indonesia: Avoiding Launch Delays",
      excerpt:
        "Why food, beverage, cosmetic, supplement, and pharma brands should align DGIP trademark filings with BPOM product approvals.",
      quickAnswer:
        "A BPOM marketing authorization (Izin Edar) permits product sale in Indonesia, but does not grant brand ownership—only a DGIP trademark registration gives exclusive brand rights. Coordinating trademark clearance before BPOM submission prevents costly packaging reprints and distributor hijackings.",
      targetKeywords: [
        "BPOM registration Indonesia",
        "trademark vs BPOM Indonesia",
        "Indonesia food drug licensing",
        "cosmetic trademark BPOM Indonesia",
      ],
      statuteBadge: "DGIP Trademark + BPOM Licensing",
      sections: [
        {
          heading: "Why Coordinate Both From Day One",
          body: "Launching regulated consumer goods in Indonesia requires synchronized IP and regulatory filings:",
          bullets: [
            "Trademark Clearance First: Confirm your brand name is clear in Class 3, 5, 29, 30, or 32 before printing BPOM-approved labels.",
            "Distributor Protection: Always register the trademark in the brand owner's name—never in a local distributor's name—and record a DGIP license.",
            "Integrated Support: Angela Widodo Patent handles both DGIP trademark/patent filings and Indonesian Investment (OSS/BKPM) & BPOM licensing.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does BPOM approval protect my brand name from competitors in Indonesia?",
          answer:
            "No. BPOM only certifies product safety and market authorization. Exclusive brand ownership requires trademark registration at DGIP.",
        },
      ],
    },
    id: {
      title: "Merek DJKI vs Izin Edar BPOM: Cara Mencegah Hambatan Peluncuran Produk",
      excerpt:
        "Mengapa merek makanan, minuman, kosmetik, dan obat wajib menyinkronkan pendaftaran Merek DJKI dengan registrasi BPOM.",
      quickAnswer:
        "Izin Edar BPOM hanya mengesahkan keamanan dan izin distribusi produk, bukan hak eksklusif atas nama merek—kepemilikan merek hanya diperoleh melalui pendaftaran di DJKI. Melakukan penelusuran dan daftar merek sebelum mengajukan BPOM mencegah risiko ganti nama dan cetak ulang kemasan.",
      targetKeywords: [
        "izin edar BPOM dan merek",
        "jasa pengurusan BPOM Jakarta",
        "perbedaan merek DJKI dan BPOM",
      ],
      statuteBadge: "Merek DJKI + Izin Edar BPOM",
      sections: [
        {
          heading: "Langkah Tepat bagi Pemilik Produk Konsumen",
          body: "Sinkronisasi sejak awal menghemat biaya dan menjaga kepastian distribusi:",
          bullets: [
            "Cek Merek Lebih Dulu: Pastikan nama brand aman di Kelas 3, 5, 29, 30, atau 32 sebelum finalisasi label kemasan BPOM.",
            "Hindari Pendaftaran atas Nama Distributor: Daftarkan merek atas nama pemilik usaha dan catatkan perjanjian lisensi di DJKI.",
            "Layanan Terpadu: Kami membantu pendaftaran Merek/Paten DJKI sekaligus Izin Investasi (OSS/BKPM) dan Izin Edar BPOM.",
          ],
        },
      ],
      faqs: [
        {
          question: "Apakah sertifikat merek wajib ada saat mendaftar izin edar BPOM?",
          answer:
            "Bukti pengajuan atau sertifikat merek DJKI sangat membantu mempercepat verifikasi klaim merek pada pendaftaran produk kosmetik, suplemen, dan pangan olahan di BPOM.",
        },
      ],
    },
  },
  {
    slug: "indonesian-ip-enforcement-commercial-court",
    category: "enforcement",
    publishedAt: "2026-08-20",
    updatedAt: "2026-12-05",
    readTimeMinutes: 4,
    authorId: "yogi-widodo",
    relatedServiceSlug: "litigation-enforcement",
    en: {
      title: "IP Enforcement & Commercial Court Litigation in Indonesia: Practical Roadmap",
      excerpt:
        "How right holders stop counterfeiters and cancel bad-faith trademarks using oppositions, investigations, and Commercial Court lawsuits.",
      quickAnswer:
        "IP enforcement in Indonesia follows a tiered strategy: preventive gazette watching & oppositions, discreet market investigations, cease-and-desist negotiations, civil lawsuits before the Commercial Court (typically decided in 90–180 days), and criminal anti-counterfeiting raids coordinated with Police Investigators.",
      targetKeywords: [
        "IP litigation Indonesia",
        "Commercial Court trademark cancellation Indonesia",
        "anti-counterfeiting Indonesia",
        "Indonesian IP advocate PERADI",
      ],
      statuteBadge: "Commercial Court · 90–180 Days",
      sections: [
        {
          heading: "Choosing the Right Enforcement Track",
          body: "Match the legal remedy to commercial urgency and budget:",
          bullets: [
            "Administrative Opposition (2-month window): Fastest, lowest-cost way to block conflicting trademark filings before registration.",
            "Field Investigation & Trap Purchases: Essential to gather admissible proof of infringement or 5-year non-use.",
            "Commercial Court Litigation: Handles bad-faith trademark cancellations, non-use deletions, and civil infringement damages with statutory 90-day trial targets.",
            "Criminal Enforcement: Available for deliberate trademark/copyright counterfeiting in coordination with Indonesian Police Investigators.",
          ],
        },
      ],
      faqs: [
        {
          question: "How long does a Commercial Court IP lawsuit take in Indonesia?",
          answer:
            "First-instance Commercial Court IP trials are statutorily expedited and typically conclude within 90 to 180 days from registration.",
        },
      ],
    },
    id: {
      title: "Penegakan Hukum HKI & Litigasi Pengadilan Niaga di Indonesia",
      excerpt:
        "Panduan taktis menghadapi pemalsuan dan pembajakan merek melalui oposisi, investigasi pasar, hingga gugatan Pengadilan Niaga.",
      quickAnswer:
        "Penegakan HKI di Indonesia berjalan berjenjang: pemantauan & oposisi di DJKI, investigasi lapangan, somasi/mediasi, gugatan perdata di Pengadilan Niaga (diputus cepat dalam 90–180 hari), serta pelaporan pidana pemalsuan bersama penyidik kepolisian.",
      targetKeywords: [
        "litigasi HKI Pengadilan Niaga",
        "gugatan pembatalan merek Indonesia",
        "pengacara HKI PERADI Jakarta",
      ],
      statuteBadge: "Pengadilan Niaga · 90–180 Hari",
      sections: [
        {
          heading: "Memilih Jalur Penindakan yang Tepat",
          body: "Sesuaikan langkah hukum dengan dampak bisnis dan efisiensi biaya:",
          bullets: [
            "Oposisi Masa Pengumuman (2 bulan): Cara paling cepat dan hemat untuk mencegah merek peniru terdaftar.",
            "Investigasi & Pembelian Sampel: Mengumpulkan alat bukti sah di pasar fisik maupun e-commerce.",
            "Gugatan Pengadilan Niaga: Untuk pembatalan merek beritikad tidak baik, penghapusan non-use 5 tahun, dan tuntutan ganti rugi.",
            "Laporan Pidana HKI: Penindakan barang palsu bersama Penyidik Kepolisian / PPNS DJKI.",
          ],
        },
      ],
      faqs: [
        {
          question: "Berapa lama sidang sengketa merek di Pengadilan Niaga?",
          answer:
            "Pemeriksaan tingkat pertama di Pengadilan Niaga dipercepat secara undang-undang dan umumnya diputus dalam 90–180 hari.",
        },
      ],
    },
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getLocalizedArticle(article: ArticleItem, locale: Locale) {
  return {
    slug: article.slug,
    category: article.category,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    readTimeMinutes: article.readTimeMinutes,
    author: ARTICLE_AUTHORS[article.authorId],
    relatedServiceSlug: article.relatedServiceSlug,
    ...article[locale],
  };
}
