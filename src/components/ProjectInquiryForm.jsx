import { useState } from "react";
import { ArrowRight, Check, CircleHelp, Mail, MessageCircle, MessageSquareText, Send } from "lucide-react";
import { company } from "../data/company";
import { useLocale } from "../useLocale";

export function ProjectInquiryForm({ services, selectedService, onServiceChange, whatsappUrl }) {
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLocale();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (isSubmitting || !form.reportValidity()) return;

    setIsSubmitting(true);
    setFeedback("");

    try {
      const formData = new FormData(form);
      formData.set("_replyto", String(formData.get("email") ?? ""));
      formData.set("_subject", "New Crest Technologies project inquiry");

      const response = await fetch(company.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        setFeedbackType("error");
        setFeedback(`${t("contact.submitError")} (HTTP ${response.status})`);
        return;
      }

      form.reset();
      onServiceChange("");
      setFeedbackType("success");
      setFeedback(t("contact.submitSuccess"));
    } catch (error) {
      console.error("Project inquiry submission failed:", error);
      setFeedbackType("error");
      setFeedback(t("contact.networkError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="section-container contact-layout">
        <div className="contact-intro">
          <span className="section-eyebrow"><span /> {t("contact.eyebrow")}</span>
          <h2>{t("contact.title")}</h2>
          <p className="section-lead">{t("contact.lead")}</p>
          <div className="contact-note">
            <span className="contact-note-icon"><MessageSquareText size={20} /></span>
            <div><strong>{t("contact.noteTitle")}</strong><p>{t("contact.note")}</p></div>
          </div>
          <div className="contact-details">
            <span><Mail size={17} /> {t("contact.emailViaForm")}</span>
          </div>
          <div className="whatsapp-contact">
            {whatsappUrl ? (
              <a className="contact-whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={17} /> {t("contact.whatsappReady")}
              </a>
            ) : (
              <span className="contact-whatsapp-unavailable"><MessageCircle size={17} /> {t("contact.whatsappPending")}</span>
            )}
            {!whatsappUrl && <p>{t("contact.whatsappHint")}</p>}
          </div>
          <div className="contact-privacy"><CircleHelp size={16} /> {t("contact.privacy")}</div>
        </div>

        <form className="inquiry-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
          <div className="form-heading">
            <div><span className="form-step">{t("contact.formLabel")}</span><h3>{t("contact.formTitle")}</h3></div>
            <span className="form-lock"><Send size={17} /></span>
          </div>

          {feedback && (
            <div className={`form-feedback feedback-${feedbackType}`} role={feedbackType === "error" ? "alert" : "status"}>
              <CircleHelp size={18} /><span>{feedback}</span>
            </div>
          )}

          <div className="form-fields">
            <div className="field">
              <label htmlFor="full-name">{t("contact.fullName")} <span>*</span></label>
              <input id="full-name" name="fullName" type="text" autoComplete="name" placeholder={t("contact.yourName")} required />
            </div>
            <div className="field">
              <label htmlFor="email">{t("contact.email")} <span>*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder={t("contact.emailExample")} required />
            </div>
            <div className="field">
              <label htmlFor="phone">{t("contact.phone")} <small>{t("contact.optional")}</small></label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={t("contact.phoneExample")} />
            </div>
            <div className="field">
              <label htmlFor="company">{t("contact.company")} <small>{t("contact.optional")}</small></label>
              <input id="company" name="company" autoComplete="organization" placeholder={t("contact.companyExample")} />
            </div>
            <div className="field">
              <label htmlFor="service">{t("contact.service")} <span>*</span></label>
              <select
                id="service"
                name="service"
                value={selectedService}
                onChange={(event) => onServiceChange(event.target.value)}
                required
              >
                <option value="" disabled>{t("contact.selectService")}</option>
                {services.map((service) => <option value={service.id} key={service.id}>{t(`services.${service.id}`)[0]}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="project-type">{t("contact.projectType")} <span>*</span></label>
              <select id="project-type" name="projectType" defaultValue="" required>
                <option value="" disabled>{t("contact.selectProject")}</option>
                <option>{t("contact.newProduct")}</option>
                <option>{t("contact.improve")}</option>
                <option>{t("contact.ongoing")}</option>
                <option>{t("contact.consultation")}</option>
                <option>{t("contact.other")}</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="budget">{t("contact.budget")} <small>{t("contact.optional")}</small></label>
              <select id="budget" name="budget" defaultValue="">
                <option value="">{t("contact.chooseRange")}</option>
                <option>{t("contact.notSure")}</option>
                <option>{t("contact.budgetDiscuss")}</option>
                <option>{t("contact.budgetShare")}</option>
                <option>{t("contact.budgetPrivate")}</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="timeline">{t("contact.timeline")} <small>{t("contact.optional")}</small></label>
              <select id="timeline" name="timeline" defaultValue="">
                <option value="">{t("contact.chooseTimeline")}</option>
                <option>{t("contact.soon")}</option>
                <option>{t("contact.months13")}</option>
                <option>{t("contact.months36")}</option>
                <option>{t("contact.flexible")}</option>
              </select>
            </div>
            <div className="field field-full">
              <label htmlFor="description">{t("contact.description")} <span>*</span></label>
              <textarea id="description" name="description" rows="4" placeholder={t("contact.describePlaceholder")} required />
            </div>
            <fieldset className="field field-full contact-method">
              <legend>{t("contact.contactMethod")} <span>*</span></legend>
              <label className="radio-choice"><input type="radio" name="contactMethod" value="email" required /> {t("contact.emailChoice")}</label>
              <label className="radio-choice"><input type="radio" name="contactMethod" value="phone" /> {t("contact.phoneChoice")}</label>
              <label className="radio-choice"><input type="radio" name="contactMethod" value="either" /> {t("contact.either")}</label>
            </fieldset>
          </div>

          <label className="consent-check">
            <input type="checkbox" name="consent" required />
            <span className="custom-checkbox"><Check size={12} /></span>
            <span>{t("contact.consent")} <a href="#privacy">{t("contact.privacyLink")}</a> <b>*</b></span>
          </label>
          <button className="button button-primary submit-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? t("contact.submitting") : t("contact.submit")} <ArrowRight size={17} />
          </button>
          <p className="form-disclaimer">{t("contact.disclaimer")}</p>
        </form>
      </div>
    </section>
  );
}
