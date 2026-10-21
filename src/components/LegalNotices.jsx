import legalContent from "../data/legalContent";
import { useLocale } from "../useLocale";

function NoticeSection({ id, title, intro, sections, draftLabel }) {
  return (
    <section className="section legal-section" id={id}>
      <div className="section-container legal-content">
        <span className="section-eyebrow"><span /> CREST TECHNOLOGIES</span>
        <h2>{title}</h2>
        <p className="legal-intro">{intro}</p>
        <div className="legal-draft-note" role="note">{draftLabel}</div>
        <div className="legal-sections">
          {sections.map(([heading, body]) => (
            <article className="legal-item" key={heading}>
              <h3>{heading}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LegalNotices() {
  const { locale } = useLocale();
  const copy = legalContent[locale];

  return (
    <>
      <NoticeSection id="privacy" title={copy.privacyTitle} intro={copy.privacyIntro} sections={copy.privacySections} draftLabel={copy.draftLabel} />
      <NoticeSection id="terms" title={copy.termsTitle} intro={copy.termsIntro} sections={copy.termsSections} draftLabel={copy.draftLabel} />
    </>
  );
}
