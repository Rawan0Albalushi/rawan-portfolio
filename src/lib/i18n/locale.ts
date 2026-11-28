import type { Locale } from "@/types";

export const LOCALE_COOKIE = "rawan-portfolio-locale";
export const LOCALE_STORAGE_KEY = "rawan-portfolio-locale";
export const LOCALE_CHANGE_EVENT = "rawan-portfolio-locale-change";

export function parseLocale(value: string | null | undefined): Locale {
  return value === "ar" ? "ar" : "en";
}

export function localeDir(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function localeCookie(locale: Locale): string {
  const secure =
    typeof location !== "undefined" && location.protocol === "https:"
      ? "; Secure"
      : "";
  return `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

/**
 * Runs before paint. The server can only see the cookie, so this copies a
 * locale saved in localStorage into that cookie. If this response was rendered
 * in a different language, it hides the document until React paints the match.
 */
export const localeBootScript = `(function(){try{var k="${LOCALE_COOKIE}";var m=document.cookie.match(/(?:^|; )${LOCALE_COOKIE}=(en|ar)/);var c=m?m[1]:null;var s=null;try{s=localStorage.getItem(k);}catch(e){}if(s!=="en"&&s!=="ar")s=null;var l=s||c;if(l!=="en"&&l!=="ar")return;if(l!==c){document.cookie=k+"="+l+"; Path=/; Max-Age=31536000; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");}if(s!==l){try{localStorage.setItem(k,l);}catch(e){}}var html=document.documentElement;if(html.getAttribute("lang")!==l){html.setAttribute("data-locale-pending",l);}html.lang=l;html.dir=l==="ar"?"rtl":"ltr";}catch(e){}})();`;
