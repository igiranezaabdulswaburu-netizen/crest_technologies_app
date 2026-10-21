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

export function SiteHeader({ BrandMark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useLocale();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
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
          {links.map(([key, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{t(`nav.${key}`)}</a>
          ))}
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
          <a className="button button-primary nav-cta" href="#contact" onClick={closeMenu}>
            {t("nav.quote")} <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}
