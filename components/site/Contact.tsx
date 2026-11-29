"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSite, Arrow } from "./ui";
import { CONTACT_EMAIL } from "@/lib/site-content";
import { SERVICES, type Service } from "@/lib/services";

type Status = "idle" | "loading" | "ok" | "err";

export default function Contact() {
  const { c, selectedService, setSelectedService } = useSite();
  const x = c.contact;
  const [form, setForm] = useState({ name: "", email: "", businessType: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access may be unavailable or denied.
    }
  }

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, service: selectedService || "other" }),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      setForm({ name: "", email: "", businessType: "", message: "", website: "" });
    } catch {
      setStatus("err");
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap split">
        <div>
          <p className="eyebrow reveal">{x.eyebrow}</p>
          <h2 className="display h-section reveal">
            {x.titleA} <em>{x.titleEm}</em>
          </h2>
          <p className="lead reveal">{x.lead}</p>
          <a className="contact-mail reveal" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <button className="btn" type="button" onClick={copyEmail} style={{ marginLeft: 12 }} aria-live="polite">
            {copied ? x.copied : x.copy}
          </button>
          <div className="contact-meta reveal">
            <span className="mono">{x.locationLabel}</span>
            <span>{x.location}</span>
          </div>
        </div>

        <form className="form reveal" onSubmit={submit}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-9999px",
              width: "1px",
              height: "1px",
              opacity: 0,
              overflow: "hidden",
              pointerEvents: "none",
            }}
          >
            <label htmlFor="f-website">Website</label>
            <input
              id="f-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={set}
            />
          </div>
          <div className="two">
            <div className="field">
              <label htmlFor="f-name">{x.name}</label>
              <input
                id="f-name"
                name="name"
                required
                maxLength={100}
                autoComplete="name"
                value={form.name}
                onChange={set}
              />
            </div>
            <div className="field">
              <label htmlFor="f-email">{x.email}</label>
              <input
                id="f-email"
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
                value={form.email}
                onChange={set}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-service">{x.service}</label>
            <select id="f-service" name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value as Service | "")}>
              <option value="">{x.select}</option>
              {SERVICES.map((service) => <option key={service} value={service}>{x.services[service]}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-business">{x.business}</label>
            <input
              id="f-business"
              name="businessType"
              maxLength={100}
              placeholder={x.businessPh}
              value={form.businessType}
              onChange={set}
            />
          </div>
          <div className="field">
            <label htmlFor="f-message">{x.message}</label>
            <textarea
              id="f-message"
              name="message"
              required
              maxLength={3000}
              placeholder={x.messagePh}
              value={form.message}
              onChange={set}
            />
          </div>
          <div>
            <button className="btn btn-primary" type="submit" disabled={status === "loading"}>
              {status === "loading" ? x.sending : x.submit} {status !== "loading" && <Arrow />}
            </button>
            <p className="form-status reply-note">{x.replyNote}</p>
          </div>
          <p className={`form-status ${status === "ok" ? "ok" : status === "err" ? "err" : ""}`} aria-live="polite">
            {status === "ok" ? x.sent : status === "err" ? x.error : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
