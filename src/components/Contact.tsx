"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Github, Loader2, Mail, MapPin, Send } from "lucide-react";
import { ApiResponse, ContactInput } from "@/types";
import { validateContact } from "@/lib/utils";
import { profile } from "@/data/seed";
import SectionHeading from "./SectionHeading";

// LITERAL UNION for the form state
type FormStatus = "idle" | "sending" | "sent" | "error";

const emptyForm: ContactInput = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<ContactInput>(emptyForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string>("");

  function update(field: keyof ContactInput, value: string): void {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const [valid, message] = validateContact(form); // TUPLE
    if (!valid) {
      setError(message);
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as ApiResponse<{ id: string; total: number }>; // TYPE ASSERTION
      if (json.ok) {
        setStatus("sent");
        setForm(emptyForm);
      } else {
        setError(json.error);
        setStatus("error");
      }
    } catch {
      setError("Could not send your message. Please try again.");
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-body/50 focus:border-brand focus:ring-4 focus:ring-brand/10";

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          subtitle="Have a role, project or question? Send me a message and I'll get back to you."
        />

        <div className="grid overflow-hidden rounded-3xl border border-line shadow-sm lg:grid-cols-5">
          <div className="bg-ink p-8 text-white lg:col-span-2">
            <h3 className="text-xl font-bold text-white">Contact information</h3>
            <p className="mt-2 text-sm text-white/70">Fill in the form to start a conversation.</p>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent" /> {profile.email}
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-accent" /> {profile.location}
              </li>
              <li className="flex items-center gap-3">
                <Github size={18} className="text-accent" /> github.com/syed-bayzid
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5 bg-white p-8 lg:col-span-3">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Full name</span>
                <input className={inputClass} placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Email address</span>
                <input type="email" className={inputClass} placeholder="you@company.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Message</span>
              <textarea rows={5} className={inputClass} placeholder="Tell me about the role or project..." value={form.message} onChange={(e) => update("message", e.target.value)} />
            </label>

            {status === "error" && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {status === "sent" && (
              <p className="flex items-center gap-2 rounded-lg bg-accent-soft px-4 py-3 text-sm text-accent">
                <CheckCircle2 size={18} /> Thanks! Your message was saved. I&apos;ll reply soon.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
            >
              {status === "sending" ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
