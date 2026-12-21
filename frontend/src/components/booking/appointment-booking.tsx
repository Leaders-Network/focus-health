"use client";
import { startTransition, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Arrow, Sparkle } from "@/components/ui/site-elements";
import SiteHeader from "@/components/layout/site-header";
type Visit = "Initial assessment" | "Follow-up visit";
const slots = ["9:00 am", "10:30 am", "1:00 pm", "3:30 pm"];
function weekdays(offset: number, baseTime: number) { const monday = new Date(baseTime); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7) + offset * 7); return Array.from({ length: 5 }, (_, i) => { const d = new Date(monday); d.setDate(monday.getDate() + i); return d; }); }
function Progress({ step }: { step: number }) { return <ol className="booking-progress">{["Visit", "Your details", "Sent"].map((label, i) => <li className={i + 1 < step ? "is-complete" : i + 1 === step ? "is-current" : ""} key={label}><span className="progress-marker">{i + 1 < step ? "✓" : i + 1}</span>{label}{i < 2 && <span className="progress-line" />}</li>)}</ol>; }
function Summary({ visit, date, time }: { visit: Visit; date: Date | null; time: string }) { return <section className="request-summary"><p className="summary-label">Your request</p><div className="summary-row"><span className="summary-icon">⌁</span><div><strong>{visit}</strong><span>Physiotherapy · {visit === "Initial assessment" ? "First visit" : "Follow-up"}</span></div></div><div className="summary-row"><span className="summary-icon">▦</span><div><strong>{date ? new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "long" }).format(date) : "Choose a preferred day"}</strong><span>Preferred time: {time}</span></div></div><div className="summary-notice">This is a request, not a confirmed appointment. The clinic will contact you to confirm availability.</div></section>; }
export default function AppointmentBooking() {
  const [step, setStep] = useState(1);
  const [visit, setVisit] = useState<Visit>("Initial assessment");
  const [weekOffset, setWeekOffset] = useState(0);
  const [baseTime, setBaseTime] = useState<number | null>(null);
  const week = useMemo(() => baseTime === null ? [] : weekdays(weekOffset, baseTime), [weekOffset, baseTime]);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("10:30 am");
  const [preview, setPreview] = useState(false);
  const month = week.length ? new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(week[0]) : "Available dates";

  useEffect(() => {
    startTransition(() => {
      const now = new Date();
      setBaseTime(now.getTime());
      setDate(weekdays(0, now.getTime())[1]);
    });
  }, []);

  const changeWeek = (delta: number) => {
    if (baseTime === null) return;
    const n = weekOffset + delta;
    const days = weekdays(n, baseTime);
    setWeekOffset(n);
    setDate(days[1]);
  };

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPreview(true);
    setStep(3);
  };
 return <div className="booking-page">
 <SiteHeader className="subpage-header" />
 <main className="booking-main"><div className="booking-intro"><Link className="booking-back" href="/">← &nbsp;Back to home</Link><p className="booking-eyebrow">Physiotherapy &amp; Rehabilitation</p><h1>{step===3?"Appointment request received":"Book an appointment"}</h1><p>{step===3?"Your preferred visit details are below.":"Choose a visit and preferred time. The clinic will confirm availability with you."}</p></div>
 {step<3?<div className="booking-columns"><section className="booking-card"><Progress step={step}/><hr/>{step===1?<div><h2>Choose your visit</h2><p className="booking-muted">Select a visit type and a preferred time.</p><div className="visit-options">{(["Initial assessment","Follow-up visit"] as Visit[]).map(v=><button key={v} type="button" className={"visit-option"+(visit===v?" selected":"")} onClick={()=>setVisit(v)}><span className="radio-mark">{visit===v?"✓":""}</span><span><strong>{v}</strong><small>{v==="Initial assessment"?"New to Focus Health":"Returning for ongoing care"}</small></span></button>)}</div>
 <div className="date-picker"><div className="date-picker-heading"><strong>{month}</strong><div><button type="button" onClick={()=>changeWeek(-1)} aria-label="Previous week" disabled={baseTime===null}>‹</button><button type="button" onClick={()=>changeWeek(1)} aria-label="Next week" disabled={baseTime===null}>›</button></div></div><div className="date-options">{week.length ? week.map(d=><button type="button" key={d.toISOString()} className={d.toDateString()===date?.toDateString()?"selected":""} onClick={()=>setDate(d)}><span>{new Intl.DateTimeFormat("en",{weekday:"short"}).format(d)}</span><strong>{d.getDate()}</strong></button>) : <span className="date-loading">Loading available dates…</span>}</div></div>
 <div className="time-picker"><p>Preferred time</p><div>{slots.map(s=><button type="button" key={s} className={time===s?"selected":""} onClick={()=>setTime(s)}>{time===s?"✓ ":""}{s}</button>)}</div></div><div className="booking-actions"><button className="booking-primary" onClick={()=>setStep(2)}>Continue to contact details <Arrow/></button></div></div>:<form onSubmit={send}><h2>Your contact details</h2><p className="booking-muted">Share your details so the clinic can follow up about your request.</p><div className="form-grid"><label>First name<input name="firstName" autoComplete="given-name" required/></label><label>Last name<input name="lastName" autoComplete="family-name" required/></label><label>Email address<input name="email" type="email" autoComplete="email" required/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required/></label><label className="form-full">Anything you’d like us to know? <span className="optional-label">Optional</span><textarea name="message" rows={3}/></label></div><p className="booking-privacy">Your details are only for following up on this appointment request.</p><div className="booking-actions booking-actions-split"><button className="booking-secondary" type="button" onClick={()=>setStep(1)}>← Back</button><button className="booking-primary" type="submit">Send appointment request <Arrow/></button></div></form>}</section>
 <aside className="booking-aside"><Summary visit={visit} date={date} time={time}/><section className="booking-help"><span className="help-icon"><Sparkle/></span><div><strong>Need help before booking?</strong><p>Ask our assistant for general information about your visit.</p><Link href="/assistant">Talk to the AI assistant <Arrow/></Link></div></section></aside></div>:<section className="booking-confirmation"><Progress step={3}/><hr/><div className="confirmation-check">✓</div><h2>{preview?"Your request preview is ready":"Appointment request received"}</h2><p className="booking-muted">Your preferred appointment details are shown below.</p><Summary visit={visit} date={date} time={time}/><p className="preview-warning"><strong>Preview only</strong><br/>This site isn’t connected to the clinic’s booking system yet. Your details were not sent and no appointment has been made.</p><button className="booking-secondary" onClick={()=>setStep(1)}>← Back to booking</button><Link className="booking-primary confirmation-home" href="/">Return to home <Arrow/></Link></section>}
 </main><footer className="booking-footer"><span>Focus Health Technology</span><span>Privacy policy · Contact the clinic</span></footer></div>;
}



