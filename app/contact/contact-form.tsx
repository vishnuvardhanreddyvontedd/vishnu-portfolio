"use client";

import { useState } from "react";
import { ArrowUpRight } from "../components/icons";

const CONTACT_EMAIL = "vishnuvonteddu@gmail.com";

export function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildMailtoUrl = () => {
    const subject = `Portfolio Inquiry from ${formData.name.trim() || "Visitor"}`;
    const body = `${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    setStatusMessage("");

    try {
      const directWeb3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
      const submitViaWeb3Forms = async (accessKey: string) => {
        const senderName = formData.name.trim();
        const senderEmail = formData.email.trim();
        const payload = new FormData();
        payload.append("access_key", accessKey);
        payload.append("name", senderName);
        payload.append("email", senderEmail);
        payload.append("message", formData.message.trim());
        payload.append("subject", `New Portfolio Message from ${senderName}`);
        payload.append("from_name", "Portfolio Contact Form");
        payload.append("replyto", senderEmail);

        const web3ClientRes = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: payload,
        });

        const web3ClientData = (await web3ClientRes.json().catch(() => null)) as
          | { success?: boolean; message?: string }
          | null;

        return { ok: web3ClientRes.ok && Boolean(web3ClientData?.success), message: web3ClientData?.message };
      };

      // Direct single-hop Web3Forms submission skips server round-trip for faster delivery
      if (directWeb3FormsKey) {
        const directResult = await submitViaWeb3Forms(directWeb3FormsKey);
        if (directResult.ok) {
          setStatus("success");
          setFormData({ name: "", email: "", message: "" });
          return;
        }
      }

      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const apiData = (await apiRes.json()) as {
        ok?: boolean;
        useWeb3FormsClient?: boolean;
        accessKey?: string;
        fallbackMailto?: boolean;
        error?: string;
      };

      if (apiRes.ok && apiData.ok && apiData.useWeb3FormsClient && apiData.accessKey) {
        const relayResult = await submitViaWeb3Forms(apiData.accessKey);
        if (relayResult.ok) {
          setStatus("success");
          setFormData({ name: "", email: "", message: "" });
          return;
        }

        setStatusMessage(
          relayResult.message ||
            "Could not reach email relay. You can still send via your email app below.",
        );
        setStatus("fallback");
        return;
      }

      if (apiRes.ok && apiData.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        return;
      }

      if (apiData.fallbackMailto) {
        setStatusMessage(
          apiData.error ||
            "Direct delivery is temporarily unavailable. Open your email app to send this pre-filled message.",
        );
        setStatus("fallback");
        return;
      }

      setStatusMessage(apiData.error || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setStatusMessage("Network error while sending. You can send directly via your email app below.");
      setStatus("fallback");
    }
  };

  if (status === "fallback") {
    return (
      <div className="form-success-state" style={{ textAlign: "left" }}>
        <h3 style={{ marginBottom: "8px" }}>Send directly via your email app</h3>
        <p style={{ margin: "0 0 18px", maxWidth: "none" }}>{statusMessage}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <a href={buildMailtoUrl()} className="button button-primary">
            Open in Email App <ArrowUpRight />
          </a>
          <button type="button" onClick={handleCopyEmail} className="button button-quiet">
            {copiedEmail ? "Copied vishnuvonteddu@gmail.com" : "Copy Email Address"}
          </button>
          <button type="button" onClick={() => setStatus("idle")} className="button button-quiet">
            Edit Message
          </button>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="form-success-state">
        <div className="success-icon">✓</div>
        <h3>Message sent!</h3>
        <p>Thank you for reaching out. I will get back to you as soon as possible, usually within 24 hours.</p>
        <button 
          onClick={() => setStatus("idle")} 
          className="button button-quiet" 
          style={{ marginTop: "20px" }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          className={errors.name ? "input-error" : ""}
          value={formData.name}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: "" });
          }}
          placeholder="John Doe"
          required
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          className={errors.email ? "input-error" : ""}
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: "" });
          }}
          placeholder="john@example.com"
          required
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={5}
          className={errors.message ? "input-error" : ""}
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: "" });
          }}
          placeholder="Tell me about your project..."
          required
        />
        {errors.message && <span className="error-text">{errors.message}</span>}
      </div>

      {status === "error" && (
        <span className="error-text" style={{ textAlign: "center" }}>
          {statusMessage || "Something went wrong. Please try again."}
        </span>
      )}

      <button 
        type="submit" 
        disabled={status === "submitting"} 
        className="button button-primary"
        style={{ width: "100%", marginTop: "8px" }}
      >
        {status === "submitting" ? "Sending..." : "Send Message"} <ArrowUpRight />
      </button>
    </form>
  );
}
