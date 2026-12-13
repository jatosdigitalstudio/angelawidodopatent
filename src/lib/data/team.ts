export interface PartnerProfile {
  slug: string;
  name: string;
  image: string;
  en: {
    role: string;
    shortBio: string;
    fullBio: string[];
    education: string[];
    credentials: string[];
    milestones: string[];
  };
  id: {
    role: string;
    shortBio: string;
    fullBio: string[];
    education: string[];
    credentials: string[];
    milestones: string[];
  };
}

export interface TechnicalSpecialist {
  name: string;
  en: {
    discipline: string;
    focus: string;
  };
  id: {
    discipline: string;
    focus: string;
  };
}

export interface TrademarkMember {
  name: string;
  en: {
    role: string;
    bio: string;
    milestones: string[];
  };
  id: {
    role: string;
    bio: string;
    milestones: string[];
  };
}

export const PARTNERS: PartnerProfile[] = [
  {
    slug: "imelda-angela",
    name: "Imelda Angela",
    image: "/images/team/imelda-angela.jpg",
    en: {
      role: "Senior Consultant & Co-Founder",
      shortBio:
        "Registered Indonesian IPR Consultant No. 110/2006 with nearly three decades of IP prosecution leadership, having previously co-founded AFFA Intellectual Property Rights and Indonesia Trusted Patent.",
      fullBio: [
        "Imelda Angela is a seasoned Indonesian Intellectual Property Consultant who has shaped IP practice in Jakarta since 1995. Prior to co-founding Angela Widodo Patent with Ir. W. Yogi Widodo, she served as Founding Partner of AFFA Intellectual Property Rights and Indonesia Trusted Patent.",
        "Graduating in Economics from the Indonesian Christian University (UKI, 1989–1994), she brings strategic business acumen, meticulous portfolio stewardship, and strong government-relations expertise to domestic businesses and international IP associates.",
      ],
      education: [
        "Bachelor of Economics — Universitas Kristen Indonesia (Indonesian Christian University), 1989–1994",
      ],
      credentials: [
        "Registered Indonesian IPR Consultant No. 110/2006 (DGIP / DJKI)",
        "Co-Founder, Angela Widodo Patent",
      ],
      milestones: [
        "Pacific Patent (1995–1999)",
        "Founding Partner, AFFA Intellectual Property Rights (1999–2010)",
        "Founding Partner, Indonesia Trusted Patent (2010–2021)",
        "Senior Consultant & Co-Founder, Angela Widodo Patent (2021–Present)",
      ],
    },
    id: {
      role: "Konsultan Senior & Pendiri",
      shortBio:
        "Konsultan HKI Terdaftar No. 110/2006 dengan pengalaman hampir tiga dekade di dunia HKI Indonesia, termasuk sebagai pendiri AFFA Intellectual Property Rights dan Indonesia Trusted Patent.",
      fullBio: [
        "Imelda Angela adalah Konsultan Kekayaan Intelektual senior yang berkiprah sejak tahun 1995. Sebelum mendirikan Angela Widodo Patent bersama Ir. W. Yogi Widodo, beliau merupakan Founding Partner di AFFA Intellectual Property Rights dan Indonesia Trusted Patent.",
        "Lulusan Fakultas Ekonomi Universitas Kristen Indonesia (UKI, 1989–1994), beliau memadukan pemahaman bisnis yang kuat, ketelitian manajemen portofolio, dan keahlian hubungan pemerintahan bagi klien domestik maupun mitra firma hukum luar negeri.",
      ],
      education: [
        "Sarjana Ekonomi — Universitas Kristen Indonesia (UKI), 1989–1994",
      ],
      credentials: [
        "Konsultan HKI Terdaftar No. 110/2006 (DJKI)",
        "Pendiri, Angela Widodo Patent",
      ],
      milestones: [
        "Pacific Patent (1995–1999)",
        "Founding Partner, AFFA Intellectual Property Rights (1999–2010)",
        "Founding Partner, Indonesia Trusted Patent (2010–2021)",
        "Konsultan Senior & Pendiri, Angela Widodo Patent (2021–Sekarang)",
      ],
    },
  },
  {
    slug: "yogi-widodo",
    name: "Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.",
    image: "/images/team/yogi-widodo.jpg",
    en: {
      role: "Managing Partner & Senior Advisor",
      shortBio:
        "Registered IP Consultant, PERADI Advocate, Mechanical Engineer, and LL.M. graduate (Florida, USA) with 20+ years across top Jakarta law firms, SOE manufacturing, Commercial Court advocacy, and IP teaching.",
      fullBio: [
        "Wiharto Yogi Widodo is the Managing Partner and Senior Advisor of Angela Widodo Patent, as well as the Founding and Managing Partner of Kantor Danoewirono Widodo & Partners (KDWP) Advocates.",
        "With over 20 years of legal and technical practice, he gained industrial and corporate legal experience at state-owned manufacturing enterprise PT Wijaya Karya and two premier Jakarta law firms—Lubis Santosa & Maulana and Soemadipradja & Taher.",
        "A rare multidisciplinary practitioner holding degrees in Mechanical Engineering, Law, Accountancy, and an American LL.M., Yogi is an active member of PERADI, AKHKI, and IIPS. He has lectured on IP Training Courses for Indonesian Police Investigators and serves as a permanent university lecturer in Jakarta.",
      ],
      education: [
        "Master of Laws (LL.M.) — Florida, United States",
        "Master of Accountancy (M.Ak.) — Jakarta, Indonesia",
        "Bachelor of Laws (S.H.) — Yogyakarta, Indonesia",
        "Bachelor of Mechanical Engineering (Ir.) — Yogyakarta, Indonesia",
      ],
      credentials: [
        "Registered Indonesian IP Consultant — AKHKI Member",
        "Licensed Indonesian Advocate — PERADI Member",
        "Member, Indonesian IP Society (IIPS)",
        "IP Training Lecturer for Police Investigators & Permanent University Lecturer in Jakarta",
      ],
      milestones: [
        "PT Wijaya Karya (State-Owned Manufacturing Enterprise)",
        "Lubis Santosa & Maulana (Jakarta Law Firm)",
        "Soemadipradja & Taher (Jakarta Law Firm)",
        "Founding & Managing Partner, Kantor Danoewirono Widodo & Partners (KDWP) Advocates",
        "Managing Partner & Senior Advisor, Angela Widodo Patent",
      ],
    },
    id: {
      role: "Managing Partner & Penasihat Senior",
      shortBio:
        "Konsultan HKI terdaftar, Advokat PERADI, Insinyur Teknik Mesin, serta peraih gelar LL.M. (Florida, AS) dan M.Ak. dengan 20+ tahun pengalaman di BUMN manufaktur dan firma hukum terkemuka Jakarta.",
      fullBio: [
        "Wiharto Yogi Widodo adalah Managing Partner dan Penasihat Senior Angela Widodo Patent, sekaligus Founding & Managing Partner Kantor Danoewirono Widodo & Partners (KDWP) Advocates.",
        "Berpengalaman lebih dari 20 tahun, beliau membangun reputasi hukum dan teknisnya di BUMN manufaktur PT Wijaya Karya serta dua firma hukum ternama Jakarta, yaitu Lubis Santosa & Maulana dan Soemadipradja & Taher.",
        "Memiliki kombinasi keilmuan langka—Teknik Mesin, Hukum, Akuntansi, dan Magister Hukum internasional (LL.M.)—Yogi aktif sebagai anggota PERADI, AKHKI, dan IIPS, kerap menjadi pengajar pada Pelatihan HKI bagi Penyidik Kepolisian, serta dosen tetap di sebuah universitas di Jakarta.",
      ],
      education: [
        "Master of Laws (LL.M.) — Florida, Amerika Serikat",
        "Magister Akuntansi (M.Ak.) — Jakarta, Indonesia",
        "Sarjana Hukum (S.H.) — Yogyakarta, Indonesia",
        "Sarjana Teknik Mesin (Ir.) — Yogyakarta, Indonesia",
      ],
      credentials: [
        "Konsultan HKI Terdaftar — Anggota AKHKI",
        "Advokat Terdaftar — Anggota PERADI",
        "Anggota Indonesian IP Society (IIPS)",
        "Pengajar Pelatihan HKI Penyidik Kepolisian & Dosen Tetap Universitas di Jakarta",
      ],
      milestones: [
        "PT Wijaya Karya (BUMN Industri Manufaktur)",
        "Lubis Santosa & Maulana (Firma Hukum Jakarta)",
        "Soemadipradja & Taher (Firma Hukum Jakarta)",
        "Founding & Managing Partner, Kantor Danoewirono Widodo & Partners (KDWP) Advocates",
        "Managing Partner & Penasihat Senior, Angela Widodo Patent",
      ],
    },
  },
];

export const TECHNICAL_SPECIALISTS: TechnicalSpecialist[] = [
  {
    name: "Setianto",
    en: {
      discipline: "Chemical & Electronics",
      focus:
        "Patent drafting, Indonesian technical translation, prior-art searches, and substantive examination support for chemical formulations, materials, and electronic systems.",
    },
    id: {
      discipline: "Kimia & Elektronika",
      focus:
        "Penyusunan spesifikasi paten, penerjemahan teknis, penelusuran prior-art, dan pemeriksaan substantif untuk formulasi kimia, material, dan sistem elektronika.",
    },
  },
  {
    name: "Waskita",
    en: {
      discipline: "Mechanical & Chemical",
      focus:
        "Mechanical apparatus, industrial machinery, process engineering, and chemical-mechanical patent & industrial design specifications.",
    },
    id: {
      discipline: "Mesin & Kimia",
      focus:
        "Spesifikasi paten dan desain industri untuk peralatan mekanik, permesinan industri, rekayasa proses, serta teknologi kimia-mekanik.",
    },
  },
  {
    name: "Purwantoro",
    en: {
      discipline: "Electronics",
      focus:
        "Semiconductors, telecommunications, consumer electronics, control systems, and Integrated Circuit Layout Design (DTLST) filings.",
    },
    id: {
      discipline: "Elektronika",
      focus:
        "Semikonduktor, telekomunikasi, perangkat elektronika, sistem kontrol, serta pendaftaran Desain Tata Letak Sirkuit Terpadu (DTLST).",
    },
  },
  {
    name: "Saputra Abdi",
    en: {
      discipline: "Biological Pharmacy",
      focus:
        "Biotechnology, pharmaceutical compounds, life sciences, biologics, plant variety protection, and BPOM technical alignment.",
    },
    id: {
      discipline: "Farmasi Biologi",
      focus:
        "Bioteknologi, senyawa farmasi, ilmu hayati, produk biologi, perlindungan varietas tanaman, serta keselarasan teknis perizinan BPOM.",
    },
  },
];

export const TRADEMARK_TEAM: TrademarkMember[] = [
  {
    name: "Vicky Dianta",
    en: {
      role: "Trademark Specialist",
      bio: "Graduated from Irracom Broadcasting School Bandung and Universitas Terbuka (UT) Jakarta. Built hands-on Indonesian trademark prosecution experience working alongside Imelda Angela at Indonesia Trusted Patent before joining Angela Widodo Patent.",
      milestones: [
        "Indonesia Trusted Patent (2017–2021)",
        "Angela Widodo Patent (2021–Present)",
      ],
    },
    id: {
      role: "Spesialis Merek",
      bio: "Lulusan Irracom Broadcasting School Bandung dan Universitas Terbuka (UT) Jakarta. Berpengalaman mendampingi pengurusan merek bersama Imelda Angela sejak di Indonesia Trusted Patent hingga bergabung di Angela Widodo Patent.",
      milestones: [
        "Indonesia Trusted Patent (2017–2021)",
        "Angela Widodo Patent (2021–Sekarang)",
      ],
    },
  },
  {
    name: "Latya Rachmania Aisha",
    en: {
      role: "Trademark & Legal Specialist",
      bio: "Law graduate from Trisakti University Jakarta with prior legal training across multiple Jakarta law firms before joining Ir. W. Yogi Widodo and the trademark practice at Angela Widodo Patent.",
      milestones: [
        "Legal Internships across Jakarta Law Firms",
        "Angela Widodo Patent (Present)",
      ],
    },
    id: {
      role: "Spesialis Merek & Hukum",
      bio: "Lulusan Fakultas Hukum Universitas Trisakti Jakarta dengan pengalaman magang hukum di beberapa firma hukum Jakarta sebelum bergabung bersama Ir. W. Yogi Widodo di Angela Widodo Patent.",
      milestones: [
        "Pengalaman Magang Hukum di Beberapa Firma Hukum Jakarta",
        "Angela Widodo Patent (Sekarang)",
      ],
    },
  },
];
