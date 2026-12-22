import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getCopy, getWhatsAppUrl, localePath, type Locale } from "@/lib/i18n";

function BrazilFlag() {
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true">
      <rect width="28" height="20" fill="#009b3a" />
      <path d="M14 2.7 25 10 14 17.3 3 10Z" fill="#ffdf00" />
      <circle cx="14" cy="10" r="4.25" fill="#002776" />
      <path d="M10.2 9.3c2.5-.65 5.6-.15 7.7 1.25" fill="none" stroke="#fff" strokeWidth=".65" />
    </svg>
  );
}

function UnitedStatesFlag() {
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true">
      <rect width="28" height="20" fill="#fff" />
      <path d="M0 0h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28V7.7H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28v1.54H0zm0 3.08h28V20H0z" fill="#b22234" />
      <path d="M0 0h12v10.77H0z" fill="#3c3b6e" />
      <g fill="#fff">
        <circle cx="2" cy="1.8" r=".55" /><circle cx="6" cy="1.8" r=".55" /><circle cx="10" cy="1.8" r=".55" />
        <circle cx="2" cy="5.2" r=".55" /><circle cx="6" cy="5.2" r=".55" /><circle cx="10" cy="5.2" r=".55" />
        <circle cx="2" cy="8.6" r=".55" /><circle cx="6" cy="8.6" r=".55" /><circle cx="10" cy="8.6" r=".55" />
      </g>
    </svg>
  );
}

export function SiteHeader({ overlay = false, locale = "pt", currentPath = "/", whatsappHref }: { overlay?: boolean; locale?: Locale; currentPath?: string; whatsappHref?: string }) {
  const copy = getCopy(locale);
  const whatsappUrl = whatsappHref ?? getWhatsAppUrl(locale);
  return (
    <header className={`site-header ${overlay ? "site-header-overlay" : ""}`}>
      <div className="site-shell header-inner">
        <div className="brand-block">
          <Link href={localePath(locale, "/")} className="brand" aria-label="Pro-Tops">
            <img src="/media/logo-protops.png" alt="Pro-Tops" />
          </Link>
          <span className="brand-flags" role="img" aria-label="Brasil e Estados Unidos">
            <BrazilFlag />
            <UnitedStatesFlag />
          </span>
        </div>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <Link href={localePath(locale, "/#empresa")}>{copy.nav.company}</Link><Link href={localePath(locale, "/uberlandia")}>Uberlândia</Link><Link href={localePath(locale, "/araguari")}>Araguari</Link><Link href={localePath(locale, "/sacramento")}>Sacramento</Link><Link href={localePath(locale, "/capital-partners")}>{copy.nav.capital}</Link>
        </nav>
        <LanguageSwitcher locale={locale} currentPath={currentPath} />
        <Button asChild className="header-cta"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> {copy.nav.contact}</a></Button>
        <details className="mobile-nav">
          <summary aria-label={copy.nav.open}><Menu aria-hidden="true" /></summary>
          <nav aria-label="Navegação móvel">
            <Link href={localePath(locale, "/#empresa")}>{copy.nav.company}</Link><Link href={localePath(locale, "/uberlandia")}>Uberlândia</Link><Link href={localePath(locale, "/araguari")}>Araguari</Link><Link href={localePath(locale, "/sacramento")}>Sacramento</Link><Link href={localePath(locale, "/capital-partners")}>{copy.nav.capital}</Link><a href={whatsappUrl} target="_blank" rel="noreferrer">{copy.nav.contact}</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

