import { ebGaramond, plusJakartaSans } from "@/lib/fonts";
import { getDictionary, type Locale } from "@/lib/i18n";
import { buildOrganizationSchema, buildWebsiteSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { PageLoader } from "@/components/motion/PageLoader";
import { ScrollProgressBar } from "@/components/motion/Reveal";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

interface SiteShellProps {
  locale: Locale;
  children: React.ReactNode;
}

export function SiteShell({ locale, children }: SiteShellProps) {
  const dict = getDictionary(locale);

  return (
    <html
      lang={dict.htmlLang}
      className={`${ebGaramond.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#161D2B] antialiased">
        <JsonLd data={[buildOrganizationSchema(locale), buildWebsiteSchema(locale)]} />
        <PageLoader />
        <ScrollProgressBar />
        <SmoothScrollProvider>
          <Navbar dict={dict} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer dict={dict} />
          <WhatsAppFloat
            tooltip={dict.whatsappFloat.tooltip}
            ariaLabel={dict.whatsappFloat.ariaLabel}
            prefillMessage={dict.whatsappFloat.prefillMessage}
          />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
