import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "./i18n/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function localizedPath(locale: Locale, path: string = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === "id") {
    return `/id${clean}`;
  }
  return clean || "/";
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const withoutId =
    pathname === "/id"
      ? "/"
      : pathname.startsWith("/id/")
        ? pathname.slice(3)
        : pathname;
  return localizedPath(targetLocale, withoutId);
}
