import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowLeft, ArrowRight, House, LoaderCircle, MessageCircle, Send, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../../libs/api-routes";
import "./Chatbot.css";

const QUICK_PROMPTS = ["What services do you offer?", "What are your prices?", "Book a pickup", "Where is your shop?"];
const MAIN_MENU_MESSAGE = {
  role: "assistant",
  text: "Hi! I’m the Divine Laundry assistant. Ask me about services, prices, pickup or an order.",
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([MAIN_MENU_MESSAGE]);
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isSending]);

  async function sendMessage(value = draft) {
    const text = value.trim();
    if (!text || isSending) return;

    const conversation = messages.map(({ role, text: message }) => ({ role, text: message }));
    setMessages((current) => [...current, { role: "user", text }]);
    setDraft("");
    setIsSending(true);

    try {
      const result = await api.chat(text, conversation);
      setMessages((current) => [
        ...current,
        { role: "assistant", text: result.reply, redirect: result.redirect },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: `${error.message} You can also reach the team directly.`,
          redirect: { label: "Contact Support →", path: "/contact" },
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function goBack() {
    if (isSending || messages.length <= 1) return;
    setMessages((current) => current.slice(0, -2));
    setDraft("");
  }

  function goToMainMenu() {
    if (isSending) return;
    setMessages([MAIN_MENU_MESSAGE]);
    setDraft("");
  }

  return (
    <div className="chatbot-root">
      <AnimatePresence>
        {isOpen && (
          <Motion.section
            aria-label="Divine Laundry chat assistant"
            className="chatbot-panel"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <header className="chatbot-header">
              <img
                className="chatbot-logo"
                src="/divine-laundry-logo.png"
                alt="Divine Laundry"
              />
              <div>
                <p className="chatbot-title">Laundry assistant</p>
                <p className="chatbot-subtitle"><span /> Here to help</p>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
              >
                <X size={19} />
              </button>
            </header>

            <div className="chatbot-messages" aria-live="polite">
              {messages.map((message, index) => (
                <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                  <p>{message.text}</p>
                  {message.redirect && (
                    <button
                      type="button"
                      className="chat-redirect"
                      onClick={() => {
                        navigate(message.redirect.path);
                        setIsOpen(false);
                      }}
                    >
                      {message.redirect.label}<ArrowRight size={14} />
                    </button>
                  )}
                </div>
              ))}
              {isSending && (
                <div className="chat-message assistant chatbot-typing" aria-label="Assistant is typing">
                  <span /><span /><span />
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <nav className="chatbot-navigation" aria-label="Chat navigation">
              <button
                type="button"
                className="chatbot-nav-button"
                onClick={goBack}
                disabled={isSending || messages.length <= 1}
              >
                <ArrowLeft size={15} /> Back
              </button>
              <button
                type="button"
                className="chatbot-nav-button"
                onClick={goToMainMenu}
                disabled={isSending}
              >
                <House size={15} /> Main menu
              </button>
            </nav>

            {messages.length === 1 && (
              <div className="chatbot-prompts">
                {QUICK_PROMPTS.map((prompt) => (
                  <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <form
              className="chatbot-form"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <input
                aria-label="Message the assistant"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask us anything..."
                maxLength={2000}
                disabled={isSending}
              />
              <button type="submit" aria-label="Send message" disabled={isSending || !draft.trim()}>
                {isSending ? <LoaderCircle className="chatbot-spinner" size={18} /> : <Send size={17} />}
              </button>
            </form>
          </Motion.section>
        )}
      </AnimatePresence>
      <button
        type="button"
        className={`chatbot-trigger${isOpen ? " is-open" : ""}`}
        aria-label={isOpen ? "Close chat assistant" : "Chat with Divine Laundry"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={23} /> : <MessageCircle size={23} />}
      </button>
    </div>
  );
}
