import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { useLocale } from "../useLocale";

export function Hero() {
  const { t } = useLocale();
  const videoRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreferenceChange = (event) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        video.pause();
      } else {
        video.play().catch((error) => console.error("Hero background video playback failed:", error));
      }
    };

    if (motionPreference.matches) video.pause();
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    return () => motionPreference.removeEventListener("change", handleMotionPreferenceChange);
  }, []);

  return (
    <section className="hero-section" id="home">
      <video ref={videoRef} className="hero-background-video" autoPlay={!prefersReducedMotion} muted loop playsInline preload="metadata" poster="/programmer-coding-poster.jpg" aria-hidden="true" tabIndex="-1">
        <source src="/programmer-coding.mp4" type="video/mp4" />
      </video>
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

      </div>
    </section>
  );
}







