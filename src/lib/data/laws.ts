export interface LawMatrixRow {
  slug: string;
  en: {
    ipRight: string;
    statute: string;
    replaces?: string;
    term: string;
    highlights: string;
  };
  id: {
    ipRight: string;
    statute: string;
    replaces?: string;
    term: string;
    highlights: string;
  };
}

export const INDONESIAN_IP_LAWS: LawMatrixRow[] = [
  {
    slug: "patent",
    en: {
      ipRight: "Patents",
      statute: "Law No. 13/2016 · Amended by Law No. 65/2024",
      replaces: "Replaces Law 14/2001",
      term: "20 yrs · 10 yrs (Simple)",
      highlights: "12-mo grace period · PCT 31 mos · Annual Art. 20A report",
    },
    id: {
      ipRight: "Paten",
      statute: "UU No. 13/2016 · jo. UU No. 65/2024",
      replaces: "Menggantikan UU 14/2001",
      term: "20 thn · 10 thn (Sederhana)",
      highlights: "Grace period 12 bln · PCT 31 bln · Laporan Pasal 20A",
    },
  },
  {
    slug: "trademark",
    en: {
      ipRight: "Trademarks",
      statute: "Law No. 20/2016 · MK 144/2023 · MOL 5/2026",
      replaces: "Replaces Law 15/2001",
      term: "10 yrs (renewable)",
      highlights: "First-to-file · 5-yr non-use rule · Madrid Protocol",
    },
    id: {
      ipRight: "Merek",
      statute: "UU No. 20/2016 · MK 144/2023 · Permenkum 5/2026",
      replaces: "Menggantikan UU 15/2001",
      term: "10 thn (diperpanjang)",
      highlights: "First-to-file · Non-use 5 thn · Protokol Madrid",
    },
  },
  {
    slug: "copyright",
    en: {
      ipRight: "Copyright",
      statute: "Law No. 28 of 2014",
      replaces: "Replaces Law 19/2002",
      term: "Life + 70 yrs · 50 yrs (software)",
      highlights: "Automatic protection · Voluntary DGIP e-recordation",
    },
    id: {
      ipRight: "Hak Cipta",
      statute: "UU No. 28 Tahun 2014",
      replaces: "Menggantikan UU 19/2002",
      term: "Seumur hidup + 70 thn · 50 thn (software)",
      highlights: "Otomatis · Pencatatan sukarela e-Hak Cipta DJKI",
    },
  },
  {
    slug: "industrial-design",
    en: {
      ipRight: "Industrial Design",
      statute: "Law No. 31 of 2000",
      term: "10 yrs from filing",
      highlights: "Novel 2D/3D product aesthetics · 6-mo Paris priority",
    },
    id: {
      ipRight: "Desain Industri",
      statute: "UU No. 31 Tahun 2000",
      term: "10 thn sejak ajuan",
      highlights: "Estetika produk 2D/3D baru · Prioritas Paris 6 bln",
    },
  },
  {
    slug: "trade-secrets",
    en: {
      ipRight: "Trade Secrets",
      statute: "Law No. 30 of 2000",
      term: "Indefinite",
      highlights: "Confidential know-how · NDAs & DGIP license recordation",
    },
    id: {
      ipRight: "Rahasia Dagang",
      statute: "UU No. 30 Tahun 2000",
      term: "Tidak terbatas",
      highlights: "Know-how rahasia · NDA & pencatatan lisensi DJKI",
    },
  },
  {
    slug: "circuit-layout-rights",
    en: {
      ipRight: "Circuit Layouts",
      statute: "Law No. 32 of 2000",
      term: "10 yrs",
      highlights: "Original 3D IC/chip layouts · 2-yr commercial filing window",
    },
    id: {
      ipRight: "Sirkuit Terpadu",
      statute: "UU No. 32 Tahun 2000",
      term: "10 thn",
      highlights: "Rancangan 3D chip orisinal · Batas ajuan 2 thn",
    },
  },
  {
    slug: "plant-breeders-rights",
    en: {
      ipRight: "Plant Varieties",
      statute: "Law No. 29 of 2000",
      term: "20 yrs · 25 yrs (perennial)",
      highlights: "Administered by PVTPP · Novel, Distinct, Uniform, Stable",
    },
    id: {
      ipRight: "Varietas Tanaman",
      statute: "UU No. 29 Tahun 2000",
      term: "20 thn · 25 thn (tahunan)",
      highlights: "Dikelola PVTPP · Kriteria Baru, Unik, Seragam, Stabil",
    },
  },
];
