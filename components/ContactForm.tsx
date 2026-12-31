"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

// Interactive contact form that submits messages to POST /api/contact.
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !data.success) {
        setStatus("error");
        setFeedback(
          data.error || "Something went wrong. Please try again later."
        );
        return;
      }

      setStatus("success");
      setFeedback("Message sent! I'll get back to you soon.");
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Unable to send right now. Please use the email link.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="form-field">
          <span>Name *</span>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label className="form-field">
          <span>Email *</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label className="form-field">
          <span>Phone</span>
          <input
            type="tel"
            name="phone"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>

        <label className="form-field">
          <span>Subject *</span>
          <input
            type="text"
            name="subject"
            placeholder="What's this about?"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </label>
      </div>

      <label className="form-field">
        <span>Message *</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell me about the role, project, or idea..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </label>

      {feedback ? (
        <p
          className={`form-feedback ${
            status === "success" ? "form-feedback-success" : "form-feedback-error"
          }`}
          role="status"
        >
          {status === "success" ? <CheckCircle2 size={15} /> : null}
          {feedback}
        </p>
      ) : null}

      <button
        type="submit"
        className="button button-primary form-submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <>
            Sending...
            <Loader2 size={15} className="spin-icon" />
          </>
        ) : (
          <>
            Send message
            <Send size={15} />
          </>
        )}
      </button>
    </form>
  );
}
