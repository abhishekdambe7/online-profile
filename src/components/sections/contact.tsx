"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Globe, Mail, Send } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/validators";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactValues) {
    setStatus("sending");
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) {
        setStatus("error");
        setFeedback(
          result.error ||
            "Could not send your message. Please email me directly.",
        );
        return;
      }
      setStatus("success");
      setFeedback("Thanks - your message has been received.");
      reset();
    } catch {
      setStatus("error");
      setFeedback("Could not send your message. Please email me directly.");
    }
  }

  return (
    <section id="contact" className="section-shell">
      <Reveal>
        <p className="eyebrow">07 / Contact</p>
        <div className="mt-4 grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <h2 className="section-title">
              Let&apos;s build something scalable.
            </h2>
            <p className="text-muted mt-5 max-w-md text-sm leading-7">
              Open to React.js, TypeScript, and frontend opportunities in Mumbai
              or remotely.
            </p>
            <div className="mt-7 space-y-3">
              <a href={`mailto:${profile.email}`} className="contact-link">
                <Mail size={17} />
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <Globe size={17} />
                LinkedIn profile
              </a>
            </div>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="surface-card"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="field">
                <span>Name</span>
                <input
                  {...register("name")}
                  placeholder="Your name"
                  autoComplete="name"
                />
                {errors.name && <small>{errors.name.message}</small>}
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                {errors.email && <small>{errors.email.message}</small>}
              </label>
            </div>
            <label className="field mt-4">
              <span>Message</span>
              <textarea
                {...register("message")}
                rows={5}
                placeholder="Tell me about the role or project."
              />
              {errors.message && <small>{errors.message.message}</small>}
            </label>
            <div className="hidden" aria-hidden="true">
              <label>
                Website
                <input
                  {...register("website")}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-muted text-sm" role="status">
                {feedback}
              </p>
              <button
                type="submit"
                className="button-primary"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send message"}{" "}
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
