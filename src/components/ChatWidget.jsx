import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, Send, Trash2, X } from "lucide-react";
import { useLocale } from "../useLocale";

const HISTORY_STORAGE_KEY = "crest-assistant-history-v1";
const MAX_HISTORY_MESSAGES = 100;

function loadConversationHistory() {
  try {
    const storedMessages = JSON.parse(window.localStorage.getItem(HISTORY_STORAGE_KEY) || "[]");
    if (!Array.isArray(storedMessages)) return [];

    return storedMessages
      .filter((message) => message && ["user", "assistant"].includes(message.role) && typeof message.text === "string")
      .map((message) => {
        const action = message.action;
        const hasSafeAction = action
          && typeof action.href === "string"
          && typeof action.label === "string"
          && (
            (action.href.startsWith("/") && !action.href.startsWith("//"))
            || action.href.startsWith("https://www.google.com/maps/")
          );
        return {
          role: message.role,
          text: message.text,
          ...(hasSafeAction ? {
            action: {
              href: action.href,
              label: action.label,
              ...(action.external === true ? { external: true } : {}),
            },
          } : {}),
        };
      })
      .slice(-MAX_HISTORY_MESSAGES);
  } catch {
    return [];
  }
}

function getNavigationAction(message) {
  const normalizedMessage = message
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (/\b(location|address|where (are|is) (crest|the office)|find you|map|coordinates|aho mukorera|aho muri|adresse|localisation|ou (etes|est)|carte)\b/.test(normalizedMessage)) {
    return {
      href: "https://www.google.com/maps/search/?api=1&query=-2.140889%2C30.084556",
      label: "chat.openMap",
      external: true,
    };
  }

  const asksToNavigate = /\b(open|go to|take me to|navigate to|show me|visit|help me|i want to|i'd like to|ouvre|ouvrir|aller a|emmene-moi|montre-moi|va a|fungura|nyereka|nereke|njyana|jya kuri|ndashaka|je veux)\b/.test(normalizedMessage);
  if (!asksToNavigate) return null;

  if (/\b(sign up|signup|register|create an? account|inscription|creer un compte|kwiyandikisha)\b/.test(normalizedMessage)) {
    return { href: "/sign-up", label: "nav.signUp" };
  }
  if (/\b(log ?in|sign in|signin|connexion|connecter|kwinjira)\b/.test(normalizedMessage)) {
    return { href: "/sign-in", label: "nav.signIn" };
  }

  const destinations = [
    ["home", /\b(home|accueil|ahabanza)\b/],
    ["about", /\b(about|a propos|company|entreprise)\b/],
    ["services", /\b(services?|serivisi)\b/],
    ["process", /\b(process|workflow|methode|how we work)\b/],
    ["projects", /\b(projects?|portfolio|projets)\b/],
    ["packages", /\b(packages?|offers?|offres)\b/],
    ["faq", /\b(faq|questions)\b/],
    ["contact", /\b(contact|reach the team)\b/],
  ];
  const destination = destinations.find(([, pattern]) => pattern.test(normalizedMessage));
  return destination ? { href: `/#${destination[0]}`, label: `nav.${destination[0]}` } : null;
}

export function ChatWidget() {
  const { t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(loadConversationHistory);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const toggleRef = useRef(null);
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: isSending ? "auto" : "smooth", block: "end" });
  }, [messages, isSending]);

  useEffect(() => {
    const saveTimeout = window.setTimeout(() => {
      try {
        window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(messages.slice(-MAX_HISTORY_MESSAGES)));
      } catch {
        // Chat remains usable when browser storage is unavailable or full.
      }
    }, 200);
    return () => window.clearTimeout(saveTimeout);
  }, [messages]);

  function clearHistory() {
    setMessages([]);
    setError("");
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // The visible conversation is still cleared if browser storage is unavailable.
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || isSending) return;

    const previousMessages = messages;
    setMessages((current) => [...current, { role: "user", text: message }]);
    setDraft("");
    setError("");

    const navigationAction = getNavigationAction(message);
    if (navigationAction) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: navigationAction.external ? t("chat.locationIntro") : t("chat.opening"),
          action: navigationAction,
        },
      ]);
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: previousMessages.slice(-12).map(({ role, text }) => ({
            role: role === "assistant" ? "model" : "user",
            text,
          })),
        }),
      });
      if (!response.ok) {
        const responseBody = await response.text();
        let result;
        try {
          result = responseBody ? JSON.parse(responseBody) : null;
        } catch {
          throw new Error(t("chat.invalidResponse"));
        }
        if (!result || typeof result !== "object" || Array.isArray(result)) {
          throw new Error(t("chat.invalidResponse"));
        }
        throw new Error(result.error || t("chat.error"));
      }
      if (!response.body) throw new Error(t("chat.invalidResponse"));

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let pending = "";
      let reply = "";
      let hasAssistantMessage = false;
      let lastRenderAt = 0;
      const renderReply = () => {
        setMessages((current) => {
          const withoutStreamingReply = current.at(-1)?.role === "assistant"
            ? current.slice(0, -1)
            : current;
          return [...withoutStreamingReply, { role: "assistant", text: reply }];
        });
      };
      const processLine = (line) => {
        if (!line.trim()) return;
        let result;
        try {
          result = JSON.parse(line);
        } catch {
          throw new Error(t("chat.invalidResponse"));
        }
        if (!result || typeof result !== "object" || Array.isArray(result)) {
          throw new Error(t("chat.invalidResponse"));
        }
        if (typeof result.error === "string") throw new Error(result.error);
        if (typeof result.text !== "string") throw new Error(t("chat.invalidResponse"));
        reply += result.text;
        if (result.text) {
          hasAssistantMessage = true;
          const now = performance.now();
          if (now - lastRenderAt >= 50) {
            lastRenderAt = now;
            renderReply();
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        pending += decoder.decode(value, { stream: !done });
        const lines = pending.split("\n");
        pending = lines.pop() || "";
        lines.forEach(processLine);
        if (done) break;
      }
      if (pending) processLine(pending);
      if (!hasAssistantMessage) throw new Error(t("chat.error"));
      renderReply();
    } catch (requestError) {
      console.error("Chat request failed:", requestError);
      setError(requestError instanceof Error && requestError.message
        ? requestError.message
        : t("chat.error"));
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="chat-widget">
      {isOpen && (
        <section className="chat-panel" id="crest-chat-panel" role="dialog" aria-labelledby="chat-title">
          <div className="chat-panel-header">
            <span className="chat-bot-icon"><Bot size={19} aria-hidden="true" /></span>
            <div>
              <h2 id="chat-title">{t("chat.title")}</h2>
              <span className="chat-availability">{t("chat.status")}</span>
            </div>
            <button
              className="chat-close"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t("chat.close")}
            >
              <X size={18} />
            </button>
          </div>
          <div className="chat-panel-content">
            {messages.length > 0 && (
              <button className="chat-history-clear" type="button" onClick={clearHistory}>
                <Trash2 size={13} aria-hidden="true" /> {t("chat.clearHistory")}
              </button>
            )}
            <div className="chat-messages" aria-live="polite" aria-relevant="additions text">
              <div className="chat-message chat-assistant-message">
                <span className="chat-message-icon"><Bot size={15} aria-hidden="true" /></span>
                <p>{t("chat.welcome")}</p>
              </div>
              {messages.map((item, index) => (
                <div className={`chat-message${item.role === "user" ? " chat-user-message" : " chat-assistant-message"}`} key={`${item.role}-${index}`}>
                  {item.role === "assistant" && <span className="chat-message-icon"><Bot size={15} aria-hidden="true" /></span>}
                  <p>
                    {item.text}
                    {item.action && (
                      <a
                        className="chat-action-link"
                        href={item.action.href}
                        target={item.action.external ? "_blank" : undefined}
                        rel={item.action.external ? "noreferrer" : undefined}
                        onClick={() => setIsOpen(false)}
                      >
                        {t(item.action.label)} <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </p>
                </div>
              ))}
              {isSending && <p className="chat-typing" role="status">{t("chat.sending")}</p>}
              {error && <p className="chat-error" role="alert">{error}</p>}
              <div ref={messageEndRef} />
            </div>
            <form className="chat-form" onSubmit={handleSubmit}>
              <label className="visually-hidden" htmlFor="chat-message">{t("chat.messageLabel")}</label>
              <input
                id="chat-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={1200}
                placeholder={t("chat.placeholder")}
                autoComplete="off"
                disabled={isSending}
              />
              <button type="submit" aria-label={t("chat.send")} disabled={!draft.trim() || isSending}>
                <Send size={17} />
              </button>
            </form>
            <a className="chat-contact-link" href="#contact" onClick={() => setIsOpen(false)}>
              {t("chat.contact")} <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      )}
      <button
        ref={toggleRef}
        className="chat-toggle"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? t("chat.close") : t("chat.open")}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "crest-chat-panel" : undefined}
      >
        {isOpen ? <X size={21} /> : <Bot size={21} />}
        <span>{isOpen ? t("chat.close") : t("chat.open")}</span>
      </button>
    </div>
  );
}
