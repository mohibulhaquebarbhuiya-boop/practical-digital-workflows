"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ChevronDown, Info, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Button } from "./Button";

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Question");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedbackState, setFeedbackState] = useState<
    "idle" | "unconfigured" | "submitted" | "error"
  >("idle");
  const [submitting, setSubmitting] = useState(false);

  const hasEndpoint = Boolean(SITE_CONFIG.CONTACT_FORM_ENDPOINT);
  const hasEmail = Boolean(SITE_CONFIG.contactEmail);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!topic.trim()) {
      nextErrors.topic = "Please select an inquiry topic.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message =
        "Please enter a brief message (at least 10 characters).";
    }
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!hasEndpoint) {
      setFeedbackState("unconfigured");
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(SITE_CONFIG.CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });
      if (!response.ok) {
        setFeedbackState("error");
        return;
      }
      setFeedbackState("submitted");
      setName("");
      setCompany("");
      setEmail("");
      setMessage("");
    } catch {
      setFeedbackState("error");
    } finally {
      setSubmitting(false);
    }
  }

  const mailtoHref = hasEmail
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
        `[${topic}] Inquiry from ${name || "Website Visitor"}`
      )}&body=${encodeURIComponent(
        `Name: ${name}\nCompany: ${company || "N/A"}\nReply Email: ${email}\n\n${message}`
      )}`
    : "";

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Direct contact details column */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-50">
            Direct Business Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Reach out with questions about our digital products, workflow usage,
            refund inquiries, or the Free Website &amp; Online Marketing
            Checkup.
          </p>

          <div className="mt-6 rounded-xl border border-slate-700/80 bg-[#0c1524] p-4">
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Business Email
                </p>
                {hasEmail ? (
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="mt-1 inline-block text-sm font-semibold text-blue-400 underline underline-offset-4 hover:text-blue-300"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-slate-300">
                    [Contact Email Placeholder — Configure{" "}
                    <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-xs text-slate-200">
                      contactEmail
                    </code>{" "}
                    in{" "}
                    <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-xs text-slate-200">
                      src/config/site.ts
                    </code>
                    ]
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm text-slate-300">
            <p className="font-semibold text-slate-100">Helpful Quick Links</p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products/"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  All Digital Products
                </Link>
              </li>
              <li>
                <Link
                  href="/15-ai-marketing-workflows/"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  15 AI Marketing Workflows for HVAC Companies ($9)
                </Link>
              </li>
              <li>
                <Link
                  href="/free-workflows/"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  2 Free AI Marketing Workflows for HVAC Companies
                </Link>
              </li>
              <li>
                <Link
                  href="/faq/"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy/"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  Digital Product Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact form column */}
      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-50">
            Send an Inquiry
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Complete the form below to validate your inquiry details.{" "}
            {!hasEndpoint &&
              "Note: Automated form delivery is not yet connected in this static build."}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-200"
                >
                  Your Name <span className="text-red-400">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className="mt-1.5 block w-full rounded-lg border border-slate-700 bg-[#0b1322] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  placeholder="Jordan Miller"
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-sm font-medium text-slate-200"
                >
                  Business Name{" "}
                  <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1.5 block w-full rounded-lg border border-slate-700 bg-[#0b1322] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  placeholder="Your Business LLC"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-200"
                >
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className="mt-1.5 block w-full rounded-lg border border-slate-700 bg-[#0b1322] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  placeholder="you@yourcompany.com"
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-slate-200"
                >
                  Topic <span className="text-red-400">*</span>
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="contact-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    aria-invalid={Boolean(errors.topic)}
                    className="custom-select h-[42px] w-full appearance-none truncate rounded-lg border border-slate-700 bg-[#0b1322] py-2.5 pl-3.5 pr-10 text-sm text-slate-100 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="General Question">General Question</option>
                    <option value="15 AI Marketing Workflows ($9)">
                      15 AI Marketing Workflows for HVAC Companies ($9)
                    </option>
                    <option value="2 Free AI Marketing Workflows">
                      2 Free AI Marketing Workflows for HVAC Companies
                    </option>
                    <option value="Free Website & Online Marketing Checkup">
                      Free Website &amp; Online Marketing Checkup
                    </option>
                    <option value="Refund or Order Support">
                      Refund or Order Support
                    </option>
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-[1px] right-[1px] flex items-center rounded-r-[7px] bg-gradient-to-l from-[#0b1322] via-[#0b1322]/95 to-transparent pl-6 pr-3 text-slate-400"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-200"
              >
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className="mt-1.5 block w-full rounded-lg border border-slate-700 bg-[#0b1322] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                placeholder="Tell us how we can help..."
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1.5 text-xs text-red-400"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" variant="primary" disabled={submitting}>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? "Sending..." : "Submit Inquiry"}</span>
              </Button>
            </div>

            {feedbackState === "unconfigured" && (
              <div
                role="status"
                className="rounded-xl border border-amber-800/70 bg-amber-950/40 p-4 text-sm text-amber-200"
              >
                <div className="flex items-start gap-2.5">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <p className="font-semibold text-amber-100">
                      Form Endpoint Not Yet Configured
                    </p>
                    <p>
                      Your message details passed validation, but no backend
                      form endpoint (
                      <code className="rounded bg-amber-900/60 px-1 py-0.5 font-mono text-xs text-amber-100">
                        CONTACT_FORM_ENDPOINT
                      </code>
                      ) is connected yet, so nothing was transmitted.
                    </p>
                    {hasEmail && (
                      <p>
                        <a
                          href={mailtoHref}
                          className="font-semibold underline underline-offset-2"
                        >
                          Open your email app to send to{" "}
                          {SITE_CONFIG.contactEmail}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {feedbackState === "submitted" && (
              <div
                role="status"
                className="rounded-xl border border-emerald-800/70 bg-emerald-950/40 p-4 text-sm text-emerald-200"
              >
                <p className="font-semibold text-emerald-100">
                  Inquiry received.
                </p>
                <p className="mt-1">
                  Thank you for reaching out. We will review your message and
                  follow up via email.
                </p>
              </div>
            )}

            {feedbackState === "error" && (
              <div
                role="alert"
                className="rounded-xl border border-red-800/70 bg-red-950/40 p-4 text-sm text-red-200"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-red-100">
                      Unable to send right now
                    </p>
                    <p className="mt-1">
                      The configured form endpoint returned an error. Please try
                      again later.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
