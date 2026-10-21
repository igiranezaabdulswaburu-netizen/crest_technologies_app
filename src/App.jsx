import { useState } from "react";
import {
  ArrowRight,
  Blocks,
  Check,
  ChevronUp,
  CircleHelp,
  Compass,
  Gauge,
  HeartHandshake,
  Layers3,
  Lightbulb,
  LockKeyhole,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { services } from "./data/services";
import { projects } from "./data/projects";
import { SiteHeader } from "./components/SiteHeader";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { ProjectInquiryForm } from "./components/ProjectInquiryForm";
import { LegalNotices } from "./components/LegalNotices";
import { Footer } from "./components/Footer";
import { getWhatsAppUrl } from "./data/company";
import { useLocale } from "./useLocale";
import "./App.css";

const processIcons = [Compass, Target, Layers3, Blocks, Rocket];
const reasonIcons = [Target, HeartHandshake, ShieldCheck, Gauge];

function BrandMark({ light = false }) {
  const { t } = useLocale();

  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#home" aria-label={t("nav.brandHome")}>
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 180 140" fill="none">
          <path d="M4 132 25 70 49 43 98 0 169 42 135 55 119 44 98 68 80 102 62 124 42 132H4Z" fill="currentColor" />
          <path d="m25 70 25-27 31-18-20 31-9 37-10 18-20 21H4l21-62Z" fill="currentColor" opacity=".72" />
          <path d="m98 0 71 42-34 13-18-11-19 24-16 30-20 26 23-43 13-39 18-27-32 25 14-40Z" fill="currentColor" opacity=".84" />
          <path d="m15 129 46-34 18-33 19-27 23 30 33 64h-23l-28-35-16-20-15 25-19 30H15Z" fill="var(--brand-cutout, #fff)" />
          <path d="m53 129 26-39 18-27 18 25-13 1-13 21-12 19H53Z" fill="currentColor" />
          <path d="m81 129 17-24 14-18 13 18 19 24H81Z" fill="currentColor" />
          <path d="m98 105 14-18 13 18-13-8-14 8Z" fill="var(--brand-cutout, #fff)" />
          <path d="M4 132h160" stroke="currentColor" strokeWidth="5" strokeLinecap="square" />
          <path d="m62 125 18 7m1-3 17 3m13-5 15 5" stroke="var(--brand-cutout, #fff)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-wordmark">
        <strong>CREST</strong>
        <small>TECHNOLOGIES</small>
      </span>
    </a>
  );
}

function About() {
  const { t } = useLocale();

  return (
    <section className="section about-section" id="about">
      <div className="section-container about-grid">
        <div className="about-copy">
          <span className="section-eyebrow"><span /> {t("about.eyebrow")}</span>
          <h2>{t("about.title")}</h2>
          <p className="section-lead">{t("about.lead")}</p>
          <p className="about-detail">{t("about.detail")}</p>
          <a className="text-link" href="#contact">
            {t("about.contact")} <ArrowRight size={17} />
          </a>
        </div>

        <div className="about-visual" role="img" aria-label={t("about.visual")}>
          <div className="about-orbit orbit-one" />
          <div className="about-orbit orbit-two" />
          <div className="about-core">
            <div className="about-core-mark"><Sparkles size={28} /></div>
            <span>{t("about.ideas")}</span>
          </div>
          <div className="about-node node-design">
            <span><Lightbulb size={17} /></span>
            <strong>{t("about.design")}</strong>
          </div>
          <div className="about-node node-build">
            <span><Blocks size={17} /></span>
            <strong>{t("about.software")}</strong>
          </div>
          <div className="about-node node-grow">
            <span><Gauge size={17} /></span>
            <strong>{t("about.growth")}</strong>
          </div>
          <div className="about-caption">
            <span className="caption-line" />
            <span>{t("about.caption")}</span>
          </div>
        </div>
      </div>

      <div className="section-container value-strip" aria-label={t("about.commitments")}>
        {t("about.values").map((value) => (
          <span key={value}><Check size={15} /> {value}</span>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const { t } = useLocale();
  const steps = t("process.steps");

  return (
    <section className="section process-section" id="process">
      <div className="section-container">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow"><span /> {t("process.eyebrow")}</span>
          <h2>{t("process.title")}</h2>
          <p>{t("process.lead")}</p>
        </div>
        <div className="process-grid">
          {steps.map(([title, description], index) => {
            const Icon = processIcons[index];
            return (
            <article className="process-card" key={title}>
              <div className="process-card-top">
                <span className="process-number">0{index + 1}</span>
                <span className="process-icon"><Icon size={19} /></span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          );})}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const { t } = useLocale();

  return (
    <section className="section portfolio-section" id="projects">
      <div className="section-container">
        <div className="section-heading portfolio-heading">
          <div>
            <span className="section-eyebrow"><span /> {t("portfolio.eyebrow")}</span>
            <h2>{t("portfolio.title")}</h2>
            <p>{t("portfolio.lead")}</p>
          </div>
          <span className="concept-disclaimer"><CircleHelp size={15} /> {t("portfolio.disclaimer")}</span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => {
            const [category, title, description, firstTag, secondTag] = t("portfolio.projects")[index];
            const Icon = project.icon;
            return (
              <article className={`project-card project-${project.tone}`} key={project.title}>
                <div className="project-art" aria-hidden="true">
                  <div className="project-window">
                    <div className="project-window-top"><i /><i /><i /><span>{title}</span></div>
                    <div className="project-window-body">
                      <div className="project-sidebar"><b /><i /><i /><i /></div>
                      <div className="project-mock-content">
                        <div className="mock-heading"><span /><b /></div>
                        <div className="mock-metrics"><i /><i /><i /></div>
                        <div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div>
                      </div>
                    </div>
                  </div>
                  <div className="project-art-icon"><Icon size={20} /></div>
                </div>
                <div className="project-copy">
                  <span className="project-category">{category}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="project-tags">
                    {[firstTag, secondTag].map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Packages() {
  const { t } = useLocale();

  return (
    <section className="section packages-section" id="packages">
      <div className="section-container">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow"><span /> {t("packages.eyebrow")}</span>
          <h2>{t("packages.title")}</h2>
          <p>{t("packages.lead")}</p>
        </div>
        <div className="package-grid">
          {t("packages.items").map(([title, description, ...deliverables]) => (
            <article className="package-card" key={title}>
              <span className="package-label">{t("packages.label")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {deliverables.map((deliverable) => <li key={deliverable}><Check size={15} />{deliverable}</li>)}
              </ul>
              <a className="text-link" href="#contact">{t("packages.request")} <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  const { t } = useLocale();
  const icons = [Check, HeartHandshake, ShieldCheck, Gauge];

  return (
    <section className="section trust-section">
      <div className="section-container">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow"><span /> {t("trust.eyebrow")}</span>
          <h2>{t("trust.title")}</h2>
          <p>{t("trust.lead")}</p>
        </div>
        <div className="trust-grid">
          {t("trust.points").map(([title, description], index) => {
            const Icon = icons[index];
            return (
              <article className="trust-card" key={title}>
                <span className="trust-icon"><Icon size={19} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
        <div className="testimonial-placeholder">
          <span className="testimonial-mark">“</span>
          <div>
            <strong>{t("trust.proof")}</strong>
            <p>{t("trust.quote")}</p>
            <small>{t("trust.note")}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const { t } = useLocale();

  return (
    <section className="section faq-section" id="faq">
      <div className="section-container faq-layout">
        <div className="faq-heading">
          <span className="section-eyebrow"><span /> {t("faq.eyebrow")}</span>
          <h2>{t("faq.title")}</h2>
        </div>
        <div className="faq-list">
          {t("faq.items").map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary>{question}<CircleHelp size={17} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyCrest() {
  const { t } = useLocale();

  return (
    <section className="section why-section" id="why-crest">
      <div className="section-container why-layout">
        <div className="why-intro">
          <span className="section-eyebrow"><span /> {t("why.eyebrow")}</span>
          <h2>{t("why.title")}</h2>
          <p>{t("why.lead")}</p>
          <a className="text-link" href="#contact">{t("why.contact")} <ArrowRight size={17} /></a>
        </div>
        <div className="reasons-grid">
          {t("why.reasons").map(([title, description], index) => {
            const Icon = reasonIcons[index];
            return (
            <article className="reason-card" key={title}>
              <span className="reason-icon"><Icon size={20} /></span>
              <span className="reason-index">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          );})}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  const { t } = useLocale();

  return (
    <section className="cta-section">
      <div className="cta-glow" />
      <div className="cta-inner">
        <div className="cta-icon"><LockKeyhole size={20} /></div>
        <div>
          <span className="section-eyebrow">{t("cta.eyebrow")}</span>
          <h2>{t("cta.title")}</h2>
          <p>{t("cta.lead")}</p>
        </div>
        <a className="button button-white" href="#contact">{t("cta.button")} <ArrowRight size={17} /></a>
      </div>
    </section>
  );
}

function App() {
  const [selectedService, setSelectedService] = useState("");
  const { t } = useLocale();

  const chooseService = (serviceId) => {
    setSelectedService(serviceId);
  };

  return (
    <>
      <SiteHeader BrandMark={BrandMark} />
      <main>
        <Hero />
        <Services onChooseService={chooseService} />
        <About />
        <Process />
        <Portfolio />
        <Packages />
        <Trust />
        <FAQ />
        <WhyCrest />
        <CallToAction />
        <ProjectInquiryForm
          services={services}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          whatsappUrl={getWhatsAppUrl(t("contact.whatsappMessage"))}
        />
        <LegalNotices />
      </main>
      <Footer
        BrandMark={BrandMark}
        services={services}
        whatsappUrl={getWhatsAppUrl(t("contact.whatsappMessage"))}
      />
      <a className="back-to-top" href="#home" aria-label={t("nav.home")}><ChevronUp size={19} /></a>
    </>
  );
}

export default App;
