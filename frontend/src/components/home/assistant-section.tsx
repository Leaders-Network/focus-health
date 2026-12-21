import Image from "next/image";
import { Arrow, Sparkle } from "@/components/ui/site-elements";
import { replies } from "@/lib/home-data";

export default function AssistantSection() {
  return (
<section className="assistant-section" id="assistant">
        <div className="assistant-layout section-container">
          <div className="assistant-intro">
            <p className="eyebrow eyebrow-dark"><span /> AI Assistant</p>
            <h2>Not sure where to<br />start?</h2>
            <p>Answer guided questions, share what’s concerning you and get general information before you request an appointment.</p>
            <a className="button button-white" href="/assistant"><Sparkle /> Start a Conversation</a>
            <p className="assistant-note"><span>ⓘ</span> The AI assistant does not diagnose or replace a physiotherapist.</p>
          </div>
          <div className="chat-card" id="assistant-chat">
            <div className="chat-header"><Image className="chat-logo" src="/brand/brand-mark-light.png" alt="" width={270} height={270} /><div><strong>Focus Health Assistant</strong><small>Example Conversation · Not Live</small></div></div>
            <div className="chat-history">
              <div className="chat-desktop">
                <p className="chat-bubble">Hi, what would you like help with today?</p>
                <div className="chat-options"><span>Pain or stiffness</span><span>Recovering from injury</span></div>
              </div>
              <div className="chat-mobile">
                <p className="chat-bubble">Hi, I’m the Focus Health Assistant. What would you like help with?</p>
                <p className="chat-bubble chat-user">I’m recovering from an injury.</p>
                <p className="chat-bubble">What would you like to ask before booking?</p>
                <p className="suggested-label">Suggested Replies</p>
                <div className="suggested-replies">{replies.map((reply) => <div key={reply}>{reply}<span>›</span></div>)}</div>
              </div>
            </div>
            <div className="chat-input"><span>Type a message...</span><button aria-label="Send message"><svg viewBox="0 0 20 20" fill="none"><path d="m3 10 13-6-4.5 13-2.2-5L3 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m9.3 12 6.7-8" stroke="currentColor" strokeWidth="1.5"/></svg></button></div>
          </div>
        </div>
      </section>
  );
}

