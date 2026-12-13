"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";
import type { SiteDictionary } from "@/lib/i18n/types";
import { cn, localizedPath, switchLocalePath } from "@/lib/utils";

interface NavbarProps {
  dict: SiteDictionary;
}

export function Navbar({ dict }: NavbarProps) {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const locale = dict.locale;
  const targetLocale = locale === "en" ? "id" : "en";
  const switchedHref = switchLocalePath(pathname, targetLocale);
  const homeHref = localizedPath(locale, "/");
  const contactHref = localizedPath(locale, "/contact");
  const whatsappUrl = getWhatsAppUrl(dict.ctaBanner.whatsappPrefill);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    const target = localizedPath(locale, href);
    if (href === "/") return pathname === target;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:rounded-md focus:bg-[#0D1F45] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {dict.nav.skipToContent}
      </a>

      {/* Top Executive Utility Bar */}
      <div className="hidden border-b border-white/10 bg-[#0D1F45] text-xs text-slate-200 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#2CB34A]" aria-hidden="true" />
              <span className="font-medium">{dict.hero.responseBadge}</span>
            </span>
            <a
              href={`tel:${SITE_CONFIG.phoneE164}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F2EA49]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F2EA49]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F2EA49]"
            >
              <Mail className="h-3.5 w-3.5 text-[#F2EA49]" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-300">
              IPR No. 110/2006 · PERADI · AKHKI · IIPS
            </span>
            <Link
              href={switchedHref}
              hrefLang={targetLocale}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white transition-colors hover:border-[#2CB34A] hover:bg-[#2CB34A]/20"
              aria-label={`Switch language to ${dict.nav.switchLabel}`}
            >
              <Globe className="h-3 w-3 text-[#2CB34A]" aria-hidden="true" />
              <span>
                {locale === "en" ? "EN" : "ID"} → {dict.nav.switchShort}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        aria-label={locale === "id" ? "Navigasi Utama" : "Primary Navigation"}
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md"
            : "border-slate-200/70 bg-white"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-3.5">
          <Link
            href={homeHref}
            className="group inline-flex items-center rounded-lg focus-visible:outline-offset-4"
            aria-label={SITE_CONFIG.brandName}
          >
            <BrandLockup variant="dark" compact />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {dict.nav.items.map((item) => {
              const targetHref = localizedPath(locale, item.href);
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={targetHref}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "text-[#2859A5]"
                      : "text-slate-700 hover:bg-slate-50 hover:text-[#2859A5]"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-3 bottom-0.5 left-3 h-[2.5px] rounded-full bg-[#2CB34A]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1B7D33]/25 bg-[#2CB34A]/10 px-3.5 py-2 text-sm font-semibold text-[#16652A] transition-colors hover:bg-[#2CB34A]/20"
            >
              <MessageCircle className="h-4 w-4 text-[#1B7D33]" aria-hidden="true" />
              <span>{dict.nav.whatsappLabel}</span>
            </a>
            <Link
              href={contactHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2859A5] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1E4484]"
            >
              <span>{dict.nav.ctaConsultation}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href={switchedHref}
              hrefLang={targetLocale}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-[#0D1F45]"
              aria-label={`Switch language to ${dict.nav.switchLabel}`}
            >
              <Globe className="h-3.5 w-3.5 text-[#2859A5]" aria-hidden="true" />
              <span>{dict.nav.switchShort}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0D1F45] transition-colors hover:bg-slate-50 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
            >
              <div className="space-y-1 px-4 pt-3 pb-5">
                {dict.nav.items.map((item) => {
                  const targetHref = localizedPath(locale, item.href);
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={targetHref}
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-semibold transition-colors",
                        active
                          ? "bg-[#2859A5]/8 text-[#2859A5]"
                          : "text-slate-700 hover:bg-slate-50"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          className="h-2 w-2 rounded-full bg-[#2CB34A]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
                  <Link
                    href={contactHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#2859A5] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <span>{dict.nav.ctaConsultation}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#1B7D33]/30 bg-[#2CB34A]/10 px-4 py-2.5 text-sm font-semibold text-[#16652A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
