import { useState } from "react";
import {
	ArrowRight,
	BarChart3,
	Check,
	ChevronDown,
	Code2,
	Compass,
	Layers3,
	Lightbulb,
	Palette,
	Rocket,
	ShieldCheck,
	Sparkles,
	Workflow,
} from "lucide-react";
import "./App.css";
import { AdminUsersPage } from "./components/AdminUsersPage";
import { AuthPage } from "./components/AuthPage";
import { ChatWidget } from "./components/ChatWidget";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { LegalNotices } from "./components/LegalNotices";
import { ProjectInquiryForm } from "./components/ProjectInquiryForm";
import { Services } from "./components/Services";
import { SiteHeader } from "./components/SiteHeader";
import { getWhatsAppUrl } from "./data/company";
import { projects } from "./data/projects";
import { services } from "./data/services";
import { useLocale } from "./useLocale";

const processIcons = [Compass, Layers3, Palette, Code2, Rocket];
const trustIcons = [Lightbulb, Workflow, ShieldCheck, Sparkles];

function BrandMark({ light = false, homeHref = "#home" }) {
	const { t } = useLocale();

	return (
		<a className={`brand${light ? " brand-light" : ""}`} href={homeHref} aria-label={t("nav.brandHome")}>
			<span className="brand-symbol" aria-hidden="true">
				<svg viewBox="0 0 320 220" fill="none">
					<path
						className="brand-mark-navy"
						d="M80 73L128 121H105L80 97L42 135L80 174L104 150H128L80 198L18 135Z"
					/>
					<path
						className="brand-mark-cyan"
						d="M151 17L207 73L190 90L163 63V198L140 177V63L112 90L95 73Z"
					/>
					<path
						className="brand-mark-cyan"
						d="M224 74L283 134L220 198L203 180L251 134L208 91Z"
					/>
				</svg>
			</span>
			<span className="brand-wordmark"><strong>CREST</strong><small>TECHNOLOGIES</small></span>
		</a>
	);
}

function AboutSection() {
	const { t } = useLocale();
	const values = t("about.values");

	return (
		<section className="section about-section" id="about">
			<div className="section-container">
				<div className="about-grid">
					<div className="about-copy">
						<span className="section-eyebrow"><span /> {t("about.eyebrow")}</span>
						<h2>{t("about.title")}</h2>
						<p className="section-lead">{t("about.lead")}</p>
						<p className="about-detail">{t("about.detail")}</p>
						<a className="text-link" href="#contact">{t("about.contact")} <ArrowRight size={16} /></a>
						<div className="value-strip" aria-label={t("about.commitments")}>
							{values.slice(0, 3).map((value) => <span key={value}><Check size={14} />{value}</span>)}
						</div>
					</div>
					<div className="about-visual" role="img" aria-label={t("about.visual")}>
						<span className="about-orbit" />
						<span className="about-orbit orbit-two" />
						<div className="about-core"><span className="about-core-mark"><Sparkles size={24} /></span><span>{t("about.ideas")}</span></div>
						<div className="about-node node-design"><span><Palette size={14} /></span><strong>{t("about.design")}</strong></div>
						<div className="about-node node-build"><span><Code2 size={14} /></span><strong>{t("about.software")}</strong></div>
						<div className="about-node node-grow"><span><BarChart3 size={14} /></span><strong>{t("about.growth")}</strong></div>
						<div className="about-caption"><span className="caption-line" />{t("about.caption")}</div>
					</div>
				</div>
				<div className="value-strip">
					{values.slice(3).map((value) => <span key={value}><Check size={14} />{value}</span>)}
				</div>
			</div>
		</section>
	);
}

function ProcessSection() {
	const { t } = useLocale();

	return (
		<section className="section process-section" id="process">
			<div className="section-container">
				<div className="section-heading centered-heading">
					<div>
						<span className="section-eyebrow"><span /> {t("process.eyebrow")}</span>
						<h2>{t("process.title")}</h2>
						<p>{t("process.lead")}</p>
					</div>
				</div>
				<div className="process-grid">
					{t("process.steps").map(([title, description], index) => {
						const Icon = processIcons[index];
						return (
							<article className="process-card" key={title}>
								<div className="process-card-top"><span className="process-number">0{index + 1}</span><span className="process-icon"><Icon size={18} /></span></div>
								<h3>{title}</h3><p>{description}</p>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}

function PortfolioSection() {
	const { t } = useLocale();
	const portfolioProjects = t("portfolio.projects");

	return (
		<section className="section portfolio-section" id="projects">
			<div className="section-container">
				<div className="section-heading portfolio-heading">
					<div>
						<span className="section-eyebrow"><span /> {t("portfolio.eyebrow")}</span>
						<h2>{t("portfolio.title")}</h2>
						<p>{t("portfolio.lead")}</p>
					</div>
					<span className="concept-disclaimer">{t("portfolio.disclaimer")}</span>
				</div>
				<div className="portfolio-grid">
					{projects.map(({ icon: Icon, tone }, index) => {
						const [category, title, description, ...tags] = portfolioProjects[index];
						return (
							<article className="project-card" key={title}>
								<div className={`project-art project-${tone}`}>
									<div className="project-window">
										<div className="project-window-top"><i /><i /><i /><span>{title}</span></div>
										<div className="project-window-body">
											<div className="project-sidebar"><b /><i /><i /><i /><i /></div>
											<div className="project-mock-content">
												<div className="mock-heading"><span /><b /></div>
												<div className="mock-metrics"><i /><i /><i /></div>
												<div className="mock-chart">{Array.from({ length: 7 }, (_, bar) => <span key={bar} />)}</div>
											</div>
										</div>
									</div>
									<span className="project-art-icon"><Icon size={18} /></span>
								</div>
								<div className="project-copy">
									<span className="project-category">{category}</span>
									<h3>{title}</h3><p>{description}</p>
									<div className="project-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
								</div>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}

function PackagesSection() {
	const { t } = useLocale();

	return (
		<section className="section packages-section" id="packages">
			<div className="section-container">
				<div className="section-heading centered-heading">
					<div>
						<span className="section-eyebrow"><span /> {t("packages.eyebrow")}</span>
						<h2>{t("packages.title")}</h2>
						<p>{t("packages.lead")}</p>
					</div>
				</div>
				<div className="package-grid">
					{t("packages.items").map(([title, description, ...features]) => (
						<article className="package-card" key={title}>
							<span className="package-label">{t("packages.label")}</span>
							<h3>{title}</h3><p>{description}</p>
							<ul>{features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
							<a className="text-link" href="#contact">{t("packages.request")} <ArrowRight size={15} /></a>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

function TrustSection() {
	const { t } = useLocale();

	return (
		<section className="section trust-section">
			<div className="section-container">
				<div className="section-heading">
					<div>
						<span className="section-eyebrow"><span /> {t("trust.eyebrow")}</span>
						<h2>{t("trust.title")}</h2>
						<p>{t("trust.lead")}</p>
					</div>
				</div>
				<div className="trust-grid">
					{t("trust.points").map(([title, description], index) => {
						const Icon = trustIcons[index];
						return <article className="trust-card" key={title}><span className="trust-icon"><Icon size={18} /></span><h3>{title}</h3><p>{description}</p></article>;
					})}
				</div>
				<div className="testimonial-placeholder">
					<span className="testimonial-mark">“</span>
					<div><strong>{t("trust.proof")}</strong><p>{t("trust.quote")}</p><small>{t("trust.note")}</small></div>
				</div>
			</div>
		</section>
	);
}

function FaqSection() {
	const { t } = useLocale();

	return (
		<section className="section faq-section" id="faq">
			<div className="section-container faq-layout">
				<div className="faq-heading"><span className="section-eyebrow"><span /> {t("faq.eyebrow")}</span><h2>{t("faq.title")}</h2></div>
				<div className="faq-list">
					{t("faq.items").map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<ChevronDown size={17} /></summary><p>{answer}</p></details>)}
				</div>
			</div>
		</section>
	);
}

function LandingPage() {
	const { t } = useLocale();
	const [selectedService, setSelectedService] = useState("");
	const whatsappUrl = getWhatsAppUrl(t("contact.whatsappMessage"));

	return (
		<>
			<SiteHeader BrandMark={BrandMark} />
			<main>
				<Hero />
				<AboutSection />
				<Services onChooseService={setSelectedService} />
				<ProcessSection />
				<PortfolioSection />
				<PackagesSection />
				<TrustSection />
				<FaqSection />
				<ProjectInquiryForm services={services} selectedService={selectedService} onServiceChange={setSelectedService} whatsappUrl={whatsappUrl} />
				<LegalNotices />
			</main>
			<Footer BrandMark={BrandMark} services={services} whatsappUrl={whatsappUrl} />
			<ChatWidget />
		</>
	);
}

export default function App() {
	const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

	if (pathname === "/sign-in" || pathname === "/sign-up") {
		return <><SiteHeader BrandMark={BrandMark} authPage /><AuthPage mode={pathname.slice(1)} /><ChatWidget /></>;
	}

	if (pathname === "/admin/users") {
		return <><SiteHeader BrandMark={BrandMark} authPage /><AdminUsersPage /><ChatWidget /></>;
	}

	return <LandingPage />;
}