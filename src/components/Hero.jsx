import { ArrowDown, ArrowRight, Check, Code2, Layers3, Sparkles } from "lucide-react";
import { useLocale } from "../useLocale";

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid section-container">
        <div className="hero-copy">
          <div className="hero-text">
            <span className="hero-eyebrow"><span /> {t("hero.eyebrow")}</span>
            <h1>{t("hero.title")}</h1>
            <p>{t("hero.description")}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">{t("hero.start")} <ArrowRight size={17} /></a>
              <a className="button button-outline-light" href="#services">{t("hero.explore")} <ArrowDown size={16} /></a>
            </div>
            <div className="trust-points">
              {t("hero.points").map((point) => <span key={point}><Check size={15} /> {point}</span>)}
            </div>
          </div>
        </div>

        <div className="hero-visual" role="img" aria-label={t("hero.dashboardAlt")}>
          <div className="hero-grid-glow" />
          <div className="floating-label label-top"><span className="label-icon"><Sparkles size={15} /></span><span><b>{t("hero.made")}</b><small>{t("hero.thoughtful")}</small></span></div>
          <div className="dashboard-card">
            <div className="dashboard-header">
              <div className="dashboard-brand"><span className="dashboard-brand-icon"><Layers3 size={14} /></span><span>{t("hero.workspace")}</span></div>
              <div className="dashboard-dots"><i /><i /><i /></div>
            </div>
            <div className="dashboard-content">
              <div className="dashboard-welcome"><span>{t("hero.morning")}</span><b>{t("hero.next")}</b><small>{t("hero.view")}</small></div>
              <div className="dashboard-activity">
                <div className="activity-title"><span>{t("hero.activity")}</span><span className="activity-period">{t("hero.week")}⌄</span></div>
                <div className="activity-graph"><div className="graph-guides"><i /><i /><i /><i /></div><svg viewBox="0 0 440 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#4f8df7" stopOpacity=".22" /><stop offset="100%" stopColor="#4f8df7" stopOpacity="0" /></linearGradient></defs><path d="M0 94 C30 88 40 70 72 76 S114 94 144 61 189 69 217 52 252 65 285 36 332 55 354 31 398 36 440 9 V120 H0Z" fill="url(#chart-fill)" /><path d="M0 94 C30 88 40 70 72 76 S114 94 144 61 189 69 217 52 252 65 285 36 332 55 354 31 398 36 440 9" fill="none" stroke="#4e87ef" strokeWidth="3" strokeLinecap="round" /></svg></div>
                <div className="graph-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
              </div>
              <div className="dashboard-bottom">
                <div className="dashboard-progress"><div className="progress-ring"><span>78%</span></div><span><b>{t("hero.progress")}</b><small>{t("hero.moving")}</small></span></div>
                <div className="dashboard-code"><div className="code-top"><Code2 size={13} /><span>{t("hero.development")}</span><i /></div><div className="code-lines"><i /><i /><i /><i /></div></div>
              </div>
            </div>
          </div>
          <div className="floating-label label-bottom"><span className="status-pulse" /><span><b>{t("hero.built")}</b><small>{t("hero.grow")}</small></span></div>
          <div className="hero-visual-caption"><span /> {t("hero.caption")}</div>
        </div>
      </div>
    </section>
  );
}
