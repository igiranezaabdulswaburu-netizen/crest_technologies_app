import { ArrowUpRight } from "lucide-react";
import { useLocale } from "../useLocale";

const footerYear = new Date().getFullYear();
const socialLinks = [
  { href: "https://www.instagram.com/thecrestech/", label: "Instagram" },
];

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ BrandMark, services, whatsappUrl }) {
  const { t } = useLocale();

  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-main">
          <div className="footer-company">
            <BrandMark light />
            <p>{t("footer.description")}</p>
            <div className="footer-socials" aria-label={t("footer.socialLabel") || "Company social profile"}>
              {socialLinks.map(({ href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                  <InstagramIcon />
                </a>
              ))}
            </div>
          </div>
          <div className="footer-column">
            <h3>{t("footer.explore")}</h3>
            <a href="#about">{t("nav.about")}</a>
            <a href="#services">{t("nav.services")}</a>
            <a href="#process">{t("nav.process")}</a>
            <a href="#projects">{t("nav.projects")}</a>
            <a href="#packages">{t("nav.packages")}</a>
            <a href="#faq">{t("nav.faq")}</a>
            <a href="#contact">{t("nav.contact")}</a>
          </div>
          <div className="footer-column footer-services">
            <h3>{t("nav.services")}</h3>
            {services.map(({ id }) => <a href="#contact" key={id}>{t(`services.${id}`)[0]}</a>)}
          </div>
          <div className="footer-column footer-contact">
            <h3>{t("footer.getInTouch")}</h3>
            <p>{t("footer.invite")}</p>
            <a className="footer-contact-link" href="#contact">{t("footer.start")} <ArrowUpRight size={14} /></a>
            {whatsappUrl && (
              <a className="footer-contact-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                {t("contact.whatsappReady")} <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {footerYear} Crest Technologies. {t("footer.allRights")}</span>
          <span className="footer-placeholder-links"><a href="#privacy">{t("footer.privacy")}</a><a href="#terms">{t("footer.terms")}</a></span>
          <span className="footer-made">{t("footer.made")} <span>✳</span></span>
        </div>
      </div>
    </footer>
  );
}
