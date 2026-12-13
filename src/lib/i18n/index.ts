import { enDictionary } from "./en";
import { idDictionary } from "./id";
import type { Locale, SiteDictionary } from "./types";

export type { Locale, SiteDictionary };

export function getDictionary(locale: Locale): SiteDictionary {
  return locale === "id" ? idDictionary : enDictionary;
}
