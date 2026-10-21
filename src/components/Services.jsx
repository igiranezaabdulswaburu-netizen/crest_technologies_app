import { ArrowRight } from "lucide-react";
import { services } from "../data/services";
import { useLocale } from "../useLocale";

export function Services({ onChooseService }) {
  const { t } = useLocale();

  return (
    <section className="section services-section" id="services">
      <div className="section-container">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow"><span /> {t("services.eyebrow")}</span>
            <h2>{t("services.title")}</h2>
            <p>{t("services.description")}</p>
          </div>
          <a className="text-link heading-link" href="#contact">{t("services.talk")} <ArrowRight size={16} /></a>
        </div>
        <div className="services-grid">
          {services.map(({ id, icon: Icon }) => {
            const [title, description] = t(`services.${id}`);
            return (
            <article className="service-card" key={id}>
              <div className="service-icon"><Icon size={21} strokeWidth={1.8} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a
                className="service-link"
                href="#contact"
                onClick={() => onChooseService(id)}
                aria-label={`${t("services.request")}: ${title}`}
              >
                {t("services.request")} <ArrowRight size={15} />
              </a>
            </article>
          );})}
        </div>
      </div>
    </section>
  );
}
