"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Arrow, Sparkle } from "@/components/ui/site-elements";
import SiteHeader from "@/components/layout/site-header";

type ChatMessage = { role: "assistant" | "user"; text: string };
const suggestions = [
  "What happens at my first visit?",
  "Can you help me request an appointment?",
  "What services do you offer?",
];

function responseFor(question: string) {
  const text = question.toLowerCase();
  if (text.includes("first visit") || text.includes("first appointment")) return "At a first visit, a physiotherapist may ask about your goals and what you would like support with, then discuss an assessment and possible next steps. Your clinician can explain what is appropriate for you.";
  if (text.includes("appointment") || text.includes("book") || text.includes("request")) return "You can choose a preferred visit and time on our appointment page. The clinic will follow up to confirm availability. A request is not a confirmed appointment.";
  if (text.includes("service") || text.includes("offer")) return "Focus Health offers physiotherapy and rehabilitation support, including pain management, physical and sports rehabilitation, manual therapy and therapeutic exercises. Ask the clinic which options fit your needs.";
  return "I can share general information about physiotherapy, the first visit, our services or requesting an appointment. I can’t assess symptoms or provide a diagnosis. What would you like to know?";
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { role: "user", text: trimmed }, { role: "assistant", text: responseFor(trimmed) }]);
    setQuestion("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(question);
  }

  return <div className="booking-page assistant-page">
    <SiteHeader className="subpage-header" />

    <main className="assistant-main">
      <div className="assistant-page-intro">
        <h1>Focus Health Assistant</h1>
        <p>Get general information and find your next step.</p>
      </div>

      <div className="assistant-workspace">
        <section className="assistant-chat-panel" aria-label="Focus Health assistant chat">
          <header className="assistant-chat-header"><span className="assistant-brand-mark"><Sparkle /></span><div><strong>Focus Health Assistant</strong><small>General information · Preview</small></div><span className="assistant-status"><i /> Ready</span></header>
          <div className="assistant-chat-body" aria-live="polite">
            <p className="assistant-chat-kicker">{messages.length ? "CONVERSATION" : "START HERE"}</p>
            <div className="assistant-message"><span className="assistant-brand-mark small"><Sparkle /></span><p>{messages.length ? "How else can I help with general information?" : "Hi! I can help you learn about physiotherapy, prepare for a first visit, or find out how to request an appointment."}</p></div>
            {messages.map((message, index) => <div className={"assistant-message " + message.role} key={index}>{message.role === "assistant" && <span className="assistant-brand-mark small"><Sparkle /></span>}<p>{message.text}</p></div>)}
            {!messages.length && <div className="assistant-suggestions"><strong>Try asking</strong>{suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => send(suggestion)}><Sparkle />{suggestion}<span>›</span></button>)}</div>}
          </div>
          <form className="assistant-composer" onSubmit={handleSubmit}>
            <div className="assistant-input-row"><input aria-label="Type a message" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Type a message…" /><button type="submit" aria-label="Send message" disabled={!question.trim()}><Arrow /></button></div>
            <p>Avoid sharing personal or sensitive information.</p>
          </form>
        </section>

        <aside className="assistant-guidance">
          <p className="summary-label">Before you chat</p>
          <h2>How I can help</h2>
          <div className="guidance-item"><span>✳</span><div><strong>General guidance</strong><p>Learn about physiotherapy and what to expect at an appointment.</p></div></div>
          <div className="guidance-item"><span>▦</span><div><strong>Booking support</strong><p>Find out how to request a visit with the clinic.</p></div></div>
          <div className="guidance-disclaimer"><span>ⓘ</span><p>The AI assistant does not diagnose or replace a physiotherapist. For urgent concerns, contact a qualified health professional.</p></div>
          <Link className="guidance-book" href="/appointment">Book an appointment <Arrow /></Link>
        </aside>
      </div>
    </main>
    <footer className="booking-footer"><span>Focus Health Technology</span><span>Privacy policy · Contact the clinic</span></footer>
  </div>;
}

