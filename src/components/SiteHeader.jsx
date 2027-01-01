import { useState } from "react";
import { ArrowUpRight, Globe2, Menu, X } from "lucide-react";
import { useLocale } from "../useLocale";

const links = [
  ["home", "#home"],
  ["about", "#about"],
  ["services", "#services"],
  ["process", "#process"],
  ["projects", "#projects"],
  ["packages", "#packages"],
  ["faq", "#faq"],
  ["contact", "#contact"],
];

export function SiteHeader({ BrandMark, authPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useLocale();
  const navigationLinks = authPage
    ? [["home", "/#home"], ["contact", "/#contact"]]
    : links;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark homeHref={authPage ? "/#home" : "#home"} />
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          className={`primary-navigation${menuOpen ? " navigation-open" : ""}`}
          id="primary-navigation"
          aria-label={t("nav.mainNavigation")}
        >
          {navigationLinks.map(([key, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{t(`nav.${key}`)}</a>
          ))}
          {authPage ? (
            <a href={window.location.pathname === "/sign-up" ? "/sign-in" : "/sign-up"} onClick={closeMenu}>
              {window.location.pathname === "/sign-up" ? t("nav.signIn") : t("nav.signUp")}
            </a>
          ) : (
            <a className="auth-nav-link auth-nav-signup" href="/sign-up">{t("nav.signUp")}</a>
          )}
          <label className="language-select">
            <Globe2 size={15} aria-hidden="true" />
            <span className="visually-hidden">{t("language")}</span>
            <select
              value={locale}
              aria-label={t("language")}
              onChange={(event) => setLocale(event.target.value)}
            >
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="rw">RW</option>
            </select>
          </label>
          <a className="button button-primary nav-cta" href={authPage ? "/#contact" : "#contact"} onClick={closeMenu}>
            {t("nav.quote")} <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}
