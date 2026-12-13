export const SITE_CONFIG = {
  brandName: "Angela Widodo Patent",
  brandLockup: "ANGELA & WIDODO",
  brandSubtitle: "INTELLECTUAL PROPERTY CONSULTANT",
  domain: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.angelawidodo.com"
  ).replace(/\/$/, ""),
  email: "info@angelawidodopatent.com",
  phoneDisplay: "+62 812 1032 0656",
  phoneE164: "+6281210320656",
  whatsappNumber: "6281210320656",
  address: {
    street: "Jl. A.M. Sangaji No. 2C, Gedung Wira Griya",
    district: "Petojo Utara",
    postalCode: "10130",
    city: "Jakarta Pusat",
    region: "DKI Jakarta",
    country: "Indonesia",
    countryCode: "ID",
    full: "Jl. A.M. Sangaji No. 2C, Gedung Wira Griya, Petojo Utara 10130, Jakarta Pusat, Indonesia",
  },
  geo: {
    latitude: -6.1656,
    longitude: 106.8148,
  },
  social: {
    instagramHandle: "@angelawidodopatent",
    instagramUrl: "https://www.instagram.com/angelawidodopatent/",
    linkedinName: "Angela Widodo Patent",
    linkedinUrl: "https://www.linkedin.com/company/angela-widodo-patent/",
  },
  hours: {
    en: "Monday – Friday, 08:30 – 17:00 WIB (UTC+7)",
    id: "Senin – Jumat, 08.30 – 17.00 WIB (UTC+7)",
  },
  responseSlaHours: 24,
  yearsExperience: 20,
  credentials: [
    "Registered IPR Consultant No. 110/2006 (DGIP / DJKI)",
    "PERADI (Indonesian Advocates Association)",
    "AKHKI (Indonesian IP Consultants Association)",
    "IIPS (Indonesian IP Society)",
  ],
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
