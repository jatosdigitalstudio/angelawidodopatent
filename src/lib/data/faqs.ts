export type FaqCategory = "trademark" | "patent" | "foreign" | "general";

export interface FaqItem {
  slug: string;
  category: FaqCategory;
  en: {
    question: string;
    answer: string;
  };
  id: {
    question: string;
    answer: string;
  };
}

export const FAQ_CATEGORIES: {
  key: FaqCategory;
  en: string;
  id: string;
}[] = [
  { key: "trademark", en: "Trademarks", id: "Merek" },
  { key: "patent", en: "Patents", id: "Paten" },
  { key: "foreign", en: "Foreign Filing & PCT/Madrid", id: "Luar Negeri & PCT/Madrid" },
  { key: "general", en: "Enforcement, BPOM & Firm", id: "Penegakan, BPOM & Firma" },
];

export const FAQS: FaqItem[] = [
  {
    slug: "what-is-angela-widodo-patent",
    category: "general",
    en: {
      question: "What is Angela Widodo (Angela Widodo Patent)?",
      answer:
        "Angela Widodo—officially Angela Widodo Patent (Angela & Widodo Intellectual Property Consultant, angelawidodo.com)—is a registered Indonesian intellectual property law and patent consulting firm in Central Jakarta. Co-founded by Imelda Angela (Registered IPR Consultant No. 110/2006) and Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. (PERADI, AKHKI, IIPS), the firm has 20+ years of experience providing Patent, Trademark, Industrial Design, Copyright, IP litigation, and BKPM/BPOM licensing services with a 24-hour inquiry response commitment.",
    },
    id: {
      question: "Apa itu Angela Widodo (Angela Widodo Patent)?",
      answer:
        "Angela Widodo—resminya Angela Widodo Patent (Angela & Widodo Intellectual Property Consultant, angelawidodo.com)—adalah firma konsultan Kekayaan Intelektual terdaftar di Jakarta Pusat. Didirikan oleh Imelda Angela (Konsultan HKI No. 110/2006) dan Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. (PERADI, AKHKI, IIPS), firma ini berpengalaman lebih dari 20 tahun dalam pendaftaran Paten, Merek, Desain Industri, Hak Cipta, litigasi HKI, serta perizinan BKPM dan BPOM dengan komitmen respons 24 jam.",
    },
  },
  {
    slug: "tm-registration-steps",
    category: "trademark",
    en: {
      question: "What are the steps and timeline to register a trademark in Indonesia?",
      answer:
        "Under Law No. 20 of 2016 and MOL Reg. No. 5 of 2026, Indonesian trademark registration proceeds in four main stages: (1) Pre-filing clearance search (2–3 business days); (2) Electronic filing at DGIP and formality check (approx. 15 business days); (3) Publication in the Official Trademark Gazette for a 2-month opposition period; and (4) Substantive examination, capped at 30 calendar days for unopposed applications (or 90 calendar days if opposed). Smooth, unopposed applications typically complete within 6 to 9 months, with protection retroactive to the filing date for 10 years.",
    },
    id: {
      question: "Bagaimana tahapan dan estimasi waktu pendaftaran merek di Indonesia?",
      answer:
        "Berdasarkan UU Merek No. 20 Tahun 2016 dan Permenkum No. 5 Tahun 2026, pendaftaran merek melewati 4 tahap utama: (1) Penelusuran kemiripan awal (2–3 hari kerja); (2) Pengajuan elektronik di DJKI dan pemeriksaan formalitas (sekitar 15 hari kerja); (3) Pengumuman pada Berita Resmi Merek selama 2 bulan untuk masa oposisi; serta (4) Pemeriksaan substantif maksimal 30 hari kalender (tanpa oposisi) atau 90 hari kalender (bila ada oposisi). Permohonan yang lancar umumnya selesai dalam 6 hingga 9 bulan dengan perlindungan 10 tahun sejak tanggal penerimaan.",
    },
  },
  {
    slug: "tm-non-use-5-years",
    category: "trademark",
    en: {
      question: "How long can a registered trademark in Indonesia remain unused before facing non-use cancellation?",
      answer:
        "Following Indonesian Constitutional Court Decision No. 144/PUU-XXI/2023, a registered trademark in Indonesia becomes vulnerable to third-party non-use deletion only if it has not been used in trade for 5 consecutive years (extended from the former 3-year period). Force majeure events are also formally recognized under MOL Reg. No. 5 of 2026.",
    },
    id: {
      question: "Berapa lama batas waktu merek terdaftar tidak digunakan sebelum dapat dihapuskan (non-use)?",
      answer:
        "Berdasarkan Putusan Mahkamah Konstitusi No. 144/PUU-XXI/2023, merek terdaftar di Indonesia baru dapat diajukan penghapusan apabila tidak digunakan secara komersial selama 5 tahun berturut-turut (diperpanjang dari ketentuan sebelumnya 3 tahun). Permenkum No. 5 Tahun 2026 juga mengakui kondisi force majeure sebagai alasan pengecualian.",
    },
  },
  {
    slug: "patent-steps-2024",
    category: "patent",
    en: {
      question: "What changed under Indonesia's new Patent Law No. 65 of 2024?",
      answer:
        "Law No. 65 of 2024 (Third Amendment to Patent Law No. 13 of 2016), implemented alongside MOL Reg. No. 6 of 2026, introduced major upgrades: (1) Expanded patentable subject matter to explicitly include systems, methods, and uses (supporting digital/AI innovations); (2) Extended the non-prejudicial disclosure grace period from 6 months to 12 months; and (3) Enacted Article 20A, requiring patent holders to submit a mandatory annual implementation statement to DGIP detailing how the patent is used in Indonesia (manufacturing, importing, or licensing).",
    },
    id: {
      question: "Apa saja perubahan penting dalam UU Paten terbaru No. 65 Tahun 2024?",
      answer:
        "UU No. 65 Tahun 2024 (Perubahan Ketiga UU Paten No. 13/2016) bersama Permenkum No. 6 Tahun 2026 menghadirkan pembaruan utama: (1) Ruang lingkup invensi diperluas secara eksplisit mencakup sistem, metode, dan penggunaan (mendukung inovasi digital/AI); (2) Masa tenggang pengungkapan (grace period) diperpanjang dari 6 bulan menjadi 12 bulan; dan (3) Kewajiban Pasal 20A bagi pemegang paten untuk menyampaikan laporan tahunan pelaksanaan paten di Indonesia (produksi, impor, atau lisensi) kepada DJKI.",
    },
  },
  {
    slug: "patent-timeline-types",
    category: "patent",
    en: {
      question: "What is the difference between a Standard Patent and a Simple Patent in Indonesia, and how long does grant take?",
      answer:
        "A Standard Patent protects novel, inventive, and industrially applicable inventions for 20 years from the filing date (substantive examination request due within 36 months; grant typically takes 2.5 to 4 years). A Simple Patent (utility model) protects practical improvements to a single device, product, or process with a lower inventive threshold for 10 years from filing, and is examined on a faster track (typically 12 to 18 months).",
    },
    id: {
      question: "Apa perbedaan Paten Biasa dan Paten Sederhana di Indonesia serta berapa lama prosesnya?",
      answer:
        "Paten Biasa melindungi invensi baru yang mengandung langkah inventif tinggi selama 20 tahun sejak tanggal penerimaan (permohonan pemeriksaan substantif diajukan dalam 36 bulan; penerbitan sertifikat umumnya 2,5–4 tahun). Paten Sederhana melindungi pengembangan praktis atas satu produk/alat/proses dengan ambang inventif lebih ringan selama 10 tahun dan proses pemeriksaan jauh lebih cepat (umumnya 12–18 bulan).",
    },
  },
  {
    slug: "foreign-applicant-requirements",
    category: "foreign",
    en: {
      question: "Do foreign companies or overseas law firms need a local Indonesian IP consultant to file in Indonesia?",
      answer:
        "Yes. Under Indonesia's Patent, Trademark, and Industrial Design laws, applicants domiciled outside Indonesia must appoint a registered Indonesian Intellectual Property Consultant—such as Angela Widodo Patent—to file applications, enter the PCT national phase, respond to Madrid Protocol provisional refusals, file oppositions, or record assignments and licenses.",
    },
    id: {
      question: "Apakah perusahaan asing atau pemohon luar negeri wajib menggunakan Konsultan HKI terdaftar di Indonesia?",
      answer:
        "Ya. Berdasarkan UU Paten, UU Merek, dan UU Desain Industri Indonesia, pemohon yang berdomisili di luar wilayah Negara Kesatuan Republik Indonesia wajib mengajukan permohonan, masuk fase nasional PCT, menanggapi usul penolakan Protokol Madrid, maupun mencatat lisensi melalui Konsultan Kekayaan Intelektual terdaftar di Indonesia seperti Angela Widodo Patent.",
    },
  },
  {
    slug: "foreign-documents-legalization",
    category: "foreign",
    en: {
      question: "Do Powers of Attorney or Declarations require notarization or apostille/legalization for Indonesian IP filings?",
      answer:
        "No. For standard trademark, patent, industrial design, and copyright filings before Indonesia's DGIP, simply signed Powers of Attorney and Declarations of Entitlement/Ownership are accepted without notarization, apostille, or consular legalization. Scanned copies allow immediate filing, with originals forwarded if requested for specific contentious proceedings.",
    },
    id: {
      question: "Apakah Surat Kuasa pendaftaran HKI memerlukan legalisasi notaris atau apostille?",
      answer:
        "Tidak. Untuk pendaftaran merek, paten, desain industri, maupun pencatatan hak cipta rutin di DJKI, Surat Kuasa dan Surat Pernyataan Kepemilikan cukup ditandatangani secara sederhana oleh pihak berwenang (tanpa notarisasi atau apostille). Untuk kebutuhan persidangan di Pengadilan Niaga, syarat legalisasi dokumen asing dapat berlaku dan akan kami pandu secara spesifik.",
    },
  },
  {
    slug: "pct-madrid-deadlines",
    category: "foreign",
    en: {
      question: "What are Indonesia's PCT National Phase and Madrid Protocol rules?",
      answer:
        "Indonesia's PCT National Phase deadline is 31 months from the earliest priority date (extendable by up to 12 months only in limited unintentional-delay cases with surcharge—timely 31-month entry is strongly advised). Indonesian translation of the patent specification is required. For Madrid Protocol designations naming Indonesia, local counsel is required to respond to any DGIP provisional refusal (within 30 working days) or third-party opposition.",
    },
    id: {
      question: "Bagaimana ketentuan masuk Fase Nasional PCT dan Protokol Madrid di Indonesia?",
      answer:
        "Batas waktu masuk Fase Nasional PCT di Indonesia adalah 31 bulan sejak tanggal prioritas paling awal dengan spesifikasi diterjemahkan ke Bahasa Indonesia. Untuk pendaftaran merek internasional melalui Protokol Madrid yang menunjuk Indonesia, Konsultan HKI lokal diwajibkan untuk menanggapi usul penolakan sementara DJKI (tenggat 30 hari kerja) maupun oposisi pihak ketiga.",
    },
  },
  {
    slug: "overseas-filing-indonesian-clients",
    category: "foreign",
    en: {
      question: "Can Angela Widodo Patent register our trademarks or patents outside Indonesia?",
      answer:
        "Yes. We coordinate overseas trademark, patent, and industrial design filings across ASEAN, Asia-Pacific, the European Union, the United States, and other jurisdictions—either via the Madrid Protocol / PCT systems or directly through our established global network of vetted foreign associate IP firms.",
    },
    id: {
      question: "Apakah Angela Widodo Patent dapat membantu mendaftarkan merek atau paten ke luar negeri?",
      answer:
        "Ya. Kami mendampingi pendaftaran merek, paten, dan desain industri perusahaan Indonesia ke berbagai negara (ASEAN, Asia Pasifik, Eropa, Amerika Serikat, dll.) baik melalui sistem Protokol Madrid / PCT maupun pendaftaran nasional langsung bersama jaringan firma konsultan HKI mitra kami di luar negeri.",
    },
  },
  {
    slug: "response-time-licensing",
    category: "general",
    en: {
      question: "How quickly does Angela Widodo Patent respond to inquiries, and do you handle BPOM or Investment licensing?",
      answer:
        "We commit to answering all domestic and international inquiries within 24 hours with accurate legal and fee information. Beyond full-spectrum IP services, our firm leverages 20+ years of Indonesian government relations to assist clients with Indonesian Investment Licensing (OSS-RBA / BKPM) and Food & Drug Licensing (BPOM).",
    },
    id: {
      question: "Seberapa cepat Angela Widodo Patent merespons pertanyaan, dan apakah melayani izin BPOM serta BKPM?",
      answer:
        "Kami berkomitmen menjawab seluruh pertanyaan klien lokal maupun asing dalam waktu maksimal 24 jam secara akurat dan transparan. Selain seluruh layanan HKI, kami juga memanfaatkan pengalaman 20+ tahun di bidang hubungan pemerintahan untuk mendampingi pengurusan Izin Investasi (OSS/BKPM) dan Izin Edar Makanan, Minuman, Kosmetik, serta Obat (BPOM).",
    },
  },
];
