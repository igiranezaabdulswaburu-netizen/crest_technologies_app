import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  LogOut,
  Mail,
  UserRound,
} from "lucide-react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "@firebase/auth";
import { firebaseAuth, hasPartialFirebaseConfig, isFirebaseConfigured } from "../lib/firebase";
import { useLocale } from "../useLocale";

function getAuthErrorMessage(error, t) {
  const messages = {
    "auth/email-already-in-use": "auth.errorEmailInUse",
    "auth/invalid-credential": "auth.errorInvalidCredential",
    "auth/invalid-email": "auth.errorInvalidEmail",
    "auth/weak-password": "auth.errorWeakPassword",
    "auth/popup-closed-by-user": "auth.errorPopupClosed",
    "auth/unauthorized-domain": "auth.errorUnauthorizedDomain",
    "auth/too-many-requests": "auth.errorTooManyRequests",
  };
  return t(messages[error?.code] || "auth.requestError");
}

export function AuthPage({ mode }) {
  const { t } = useLocale();
  const isSignUp = mode === "sign-up";
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("error");
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(isFirebaseConfigured);
  const [isBusy, setIsBusy] = useState(false);
  const emailInput = useRef(null);

  useEffect(() => {
    if (!firebaseAuth) return undefined;
    return onAuthStateChanged(
      firebaseAuth,
      (currentUser) => {
        setUser(currentUser);
        setIsLoading(false);
      },
      (error) => {
        console.error("Firebase authentication state check failed:", error);
        setStatus(t("auth.requestError"));
        setStatusType("error");
        setIsLoading(false);
      },
    );
  }, [t]);

  function showFeedback(message, type = "error") {
    setStatus(message);
    setStatusType(type);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || !firebaseAuth) return;

    const formData = new FormData(form);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    if (isSignUp && password !== formData.get("confirmPassword")) {
      showFeedback(t("auth.passwordMismatch"));
      return;
    }

    setIsBusy(true);
    setStatus("");
    try {
      if (isSignUp) {
        const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
        await updateProfile(credential.user, { displayName: String(formData.get("name")).trim() });
        await sendEmailVerification(credential.user);
        showFeedback(t("auth.accountCreated"), "success");
      } else {
        await signInWithEmailAndPassword(firebaseAuth, email, password);
        showFeedback(t("auth.signedIn"), "success");
      }
    } catch (error) {
      console.error("Firebase email authentication failed:", error);
      showFeedback(getAuthErrorMessage(error, t));
    } finally {
      setIsBusy(false);
    }
  }

  async function handleGoogleSignIn() {
    if (!firebaseAuth) return;
    setIsBusy(true);
    setStatus("");
    try {
      await signInWithPopup(firebaseAuth, new GoogleAuthProvider());
      showFeedback(t("auth.signedIn"), "success");
    } catch (error) {
      console.error("Google sign-in failed:", error);
      showFeedback(getAuthErrorMessage(error, t));
    } finally {
      setIsBusy(false);
    }
  }

  async function handlePasswordReset() {
    const email = emailInput.current?.value.trim();
    if (!email) {
      showFeedback(t("auth.enterEmailFirst"));
      emailInput.current?.focus();
      return;
    }
    if (!firebaseAuth) return;

    setIsBusy(true);
    setStatus("");
    try {
      await sendPasswordResetEmail(firebaseAuth, email, {
        url: `${window.location.origin}/sign-in`,
      });
      showFeedback(t("auth.resetEmailSent"), "success");
    } catch (error) {
      console.error("Password reset request failed:", error);
      showFeedback(getAuthErrorMessage(error, t));
    } finally {
      setIsBusy(false);
    }
  }

  async function handleVerificationEmail() {
    if (!user) return;
    setIsBusy(true);
    setStatus("");
    try {
      await sendEmailVerification(user);
      showFeedback(t("auth.verificationSent"), "success");
    } catch (error) {
      console.error("Verification email request failed:", error);
      showFeedback(getAuthErrorMessage(error, t));
    } finally {
      setIsBusy(false);
    }
  }

  async function handleSignOut() {
    if (!firebaseAuth) return;
    setIsBusy(true);
    setStatus("");
    try {
      await signOut(firebaseAuth);
      showFeedback(t("auth.signedOut"), "success");
    } catch (error) {
      console.error("Sign-out failed:", error);
      showFeedback(getAuthErrorMessage(error, t));
    } finally {
      setIsBusy(false);
    }
  }

  const setupMessage = hasPartialFirebaseConfig
    ? t("auth.setupIncomplete")
    : !isFirebaseConfigured
      ? t("auth.setupRequired")
      : "";
  const feedback = status && (
    <p className={`auth-feedback feedback-${statusType}`} role={statusType === "error" ? "alert" : "status"} aria-live="polite">
      {status}
    </p>
  );

  return (
    <section className="auth-page">
      <div className="auth-decoration auth-decoration-one" aria-hidden="true" />
      <div className="auth-decoration auth-decoration-two" aria-hidden="true" />
      <div className="auth-layout">
        <aside className="auth-aside">
          <span className="auth-aside-eyebrow">{t("auth.asideEyebrow")}</span>
          <h1>{t("auth.asideTitle")}</h1>
          <p>{t("auth.asideDescription")}</p>
        </aside>

        <div className="auth-card">
          <div className="auth-card-heading">
            <span className="auth-card-icon"><UserRound size={19} aria-hidden="true" /></span>
            <span className="auth-step">{t("auth.backendPhase")}</span>
            <h2>{user ? t("auth.accountTitle") : isSignUp ? t("auth.signUpTitle") : t("auth.signInTitle")}</h2>
            <p>{user ? t("auth.accountDescription") : isSignUp ? t("auth.signUpDescription") : t("auth.signInDescription")}</p>
          </div>

          {setupMessage && (
            <div className="auth-notice" role="note">
              <span className="auth-notice-indicator" aria-hidden="true" />
              <p>{setupMessage}</p>
            </div>
          )}

          {isLoading ? (
            <p className="auth-loading" role="status">{t("auth.loading")}</p>
          ) : user ? (
            <div className="auth-account">
              <div className="auth-profile">
                <span className="auth-profile-avatar"><UserRound size={20} aria-hidden="true" /></span>
                <div>
                  <strong>{user.displayName || user.email}</strong>
                  <span>{user.email}</span>
                </div>
              </div>
              <p className="auth-account-note">{t("auth.profileNote")}</p>
              {!user.emailVerified && user.providerData.every(({ providerId }) => providerId === "password") && (
                <div className="auth-verification">
                  <p>{t("auth.verifyEmail")}</p>
                  <button className="auth-forgot" type="button" onClick={handleVerificationEmail} disabled={isBusy}>
                    {t("auth.resendVerification")}
                  </button>
                </div>
              )}
              {feedback}
              <button className="button button-primary auth-submit" type="button" onClick={handleSignOut} disabled={isBusy}>
                <LogOut size={16} /> {isBusy ? t("auth.working") : t("auth.signOut")}
              </button>
            </div>
          ) : (
            <>
              <button
                className="auth-google-button"
                type="button"
                onClick={handleGoogleSignIn}
                disabled={!firebaseAuth || isBusy}
              >
                <span className="auth-google-mark" aria-hidden="true">G</span>
                {t("auth.continueWithGoogle")}
              </button>
              <div className="auth-divider"><span>{t("auth.orEmail")}</span></div>

              <form className="auth-form" onSubmit={handleSubmit}>
                <fieldset className="auth-fields" disabled={!firebaseAuth || isBusy}>
                  {isSignUp && (
                    <label className="auth-field">
                      <span>{t("auth.name")}</span>
                      <span className="auth-input-wrap">
                        <UserRound size={16} aria-hidden="true" />
                        <input autoComplete="name" name="name" placeholder={t("auth.namePlaceholder")} required />
                      </span>
                    </label>
                  )}
                  <label className="auth-field">
                    <span>{t("auth.email")}</span>
                    <span className="auth-input-wrap">
                      <Mail size={16} aria-hidden="true" />
                      <input ref={emailInput} autoComplete="email" name="email" type="email" placeholder={t("auth.emailPlaceholder")} required />
                    </span>
                  </label>
                  <label className="auth-field">
                    <span>{t("auth.password")}</span>
                    <span className="auth-input-wrap">
                      <LockKeyhole size={16} aria-hidden="true" />
                      <input
                        autoComplete={isSignUp ? "new-password" : "current-password"}
                        minLength={8}
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder={t("auth.passwordPlaceholder")}
                        required
                      />
                      <button
                        className="auth-password-toggle"
                        type="button"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </span>
                  </label>
                  {isSignUp && (
                    <label className="auth-field">
                      <span>{t("auth.confirmPassword")}</span>
                      <span className="auth-input-wrap">
                        <LockKeyhole size={16} aria-hidden="true" />
                        <input
                          autoComplete="new-password"
                          minLength={8}
                          name="confirmPassword"
                          type={showPassword ? "text" : "password"}
                          placeholder={t("auth.confirmPasswordPlaceholder")}
                          required
                        />
                      </span>
                    </label>
                  )}
                </fieldset>
                {feedback}
                <button className="button button-primary auth-submit" type="submit" disabled={!firebaseAuth || isBusy}>
                  {isBusy ? t("auth.working") : isSignUp ? t("auth.createAccount") : t("auth.signIn")}
                  <ArrowRight size={16} />
                </button>
              </form>

              {!isSignUp && (
                <button className="auth-forgot" type="button" onClick={handlePasswordReset} disabled={!firebaseAuth || isBusy}>
                  {t("auth.forgotPassword")}
                </button>
              )}
              <p className="auth-switch">
                {isSignUp ? t("auth.haveAccount") : t("auth.noAccount")}{" "}
                <a href={isSignUp ? "/sign-in" : "/sign-up"}>
                  {isSignUp ? t("auth.signIn") : t("auth.signUp")}
                </a>
              </p>
            </>
          )}
          <a className="auth-back-link" href="/#home"><ArrowLeft size={15} /> {t("auth.backToWebsite")}</a>
        </div>
      </div>
    </section>
  );
}
