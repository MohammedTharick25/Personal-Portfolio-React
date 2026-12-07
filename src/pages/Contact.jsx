import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  Instagram,
  Linkedin,
  Github,
  Copy,
  Check,
  FileDown,
  CircleCheck,
  CircleAlert,
} from "lucide-react";
import { BentoCard } from "../components/ui";

const EMAIL = "mdtharick25@gmail.com";

const SOCIALS = [
  {
    icon: Github,
    link: "https://github.com/MohammedTharick25",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    link: "https://www.linkedin.com/mdtharick/",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    link: "https://www.instagram.com/md_tharick22/",
    label: "Instagram",
  },
];

const TOPICS = ["Full-time role", "Freelance project", "Something else"];

const fieldClass =
  "peer w-full rounded-xl border border-white/10 bg-white/5 px-4 pb-2.5 pt-6 text-white outline-none transition placeholder-transparent focus:border-brand focus:bg-white/[0.07]";
const labelClass =
  "pointer-events-none absolute left-4 top-4 origin-left text-gray-400 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

/* Live local time in Chennai */
const useChennaiTime = () => {
  const format = () =>
    new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
};

function Contact() {
  const reduce = useReducedMotion();
  const time = useChennaiTime();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [count, setCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus(null);

    const {
      VITE_EMAILJS_SERVICE_ID,
      VITE_EMAILJS_TEMPLATE_ID,
      VITE_EMAILJS_PUBLIC_KEY,
    } = import.meta.env;

    if (
      !VITE_EMAILJS_SERVICE_ID ||
      !VITE_EMAILJS_TEMPLATE_ID ||
      !VITE_EMAILJS_PUBLIC_KEY
    ) {
      setStatus("configuration-error");
      return;
    }

    const data = new FormData(form);
    const params = {
      user_name: data.get("user_name"),
      user_email: data.get("user_email"),
      subject: data.get("subject"),
      message: `${data.get("message")}\n\nEnquiry type: ${topic}`,
    };

    try {
      setLoading(true);
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        params,
        VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      form.reset();
      setCount(0);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <div className="relative isolate min-h-screen overflow-hidden px-6 pb-24 pt-32 md:px-10">
      <div className="light-shafts -z-10" />
      <div className="dot-grid -z-10" />

      <div className="mx-auto max-w-6xl">
        {/* ===== Header ===== */}
        <motion.div {...rise(0)}>
          <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
            Let’s talk
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300">
            I am open to full-time roles and freelance projects. Send a
            message and I will get back to you.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ===== Left: info cards ===== */}
          <motion.div {...rise(0.1)} className="grid content-start gap-4">
            {/* Availability */}
            <BentoCard className="!p-6">
              <div className="flex items-center gap-3">
                <span className="pulse-dot relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <p className="font-medium text-white">Available now</p>
              </div>
              <p className="mt-2 text-gray-300">
                Full Stack Developer, recently finished a six-month internship
                at TECH JOSE. Willing to relocate.
              </p>
            </BentoCard>

            {/* Email */}
            <BentoCard className="!p-6">
              <div className="flex items-center gap-3 text-brand">
                <Mail size={20} aria-hidden="true" />
                <span className="font-medium">Email</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all text-lg font-semibold text-white transition hover:text-brand"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-gray-200 transition hover:border-brand hover:text-brand"
                >
                  {copied ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </BentoCard>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Location */}
              <BentoCard className="!p-6">
                <div className="flex items-center gap-3 text-brand">
                  <MapPin size={20} aria-hidden="true" />
                  <span className="font-medium">Location</span>
                </div>
                <p className="mt-3 text-lg font-semibold text-white">
                  Chennai, India
                </p>
                <p className="text-gray-400">{time} local time</p>
              </BentoCard>

              {/* Resume */}
              <BentoCard
                as="a"
                href="/Tharick_Resume.pdf"
                download="Mohammed-Tharick-Resume.pdf"
                className="!p-6 block"
              >
                <div className="flex items-center gap-3 text-brand">
                  <FileDown size={20} aria-hidden="true" />
                  <span className="font-medium">Résumé</span>
                </div>
                <p className="mt-3 text-lg font-semibold text-white">
                  Download PDF
                </p>
                <p className="text-gray-400">PDF, opens as a download</p>
              </BentoCard>
            </div>

            {/* Socials */}
            <BentoCard className="!p-6">
              <p className="font-medium text-white">Find me online</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {SOCIALS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-gray-200 transition hover:-translate-y-0.5 hover:border-brand hover:text-brand"
                    >
                      <Icon size={18} aria-hidden="true" />
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </BentoCard>
          </motion.div>

          {/* ===== Right: form ===== */}
          <motion.div
            {...rise(0.2)}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur md:p-9"
          >
            <form onSubmit={sendEmail} className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <h2 className="text-2xl font-bold tracking-tight">
                  Send a message
                </h2>
                <p className="mt-2 text-gray-400">
                  What would you like to talk about?
                </p>
                <div
                  className="mt-4 flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label="Enquiry type"
                >
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={topic === t}
                      onClick={() => setTopic(t)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        topic === t
                          ? "bg-brand"
                          : "border border-white/15 text-gray-300 hover:border-brand/60"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <input
                  id="contact-name"
                  type="text"
                  name="user_name"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  className={fieldClass}
                />
                <label htmlFor="contact-name" className={labelClass}>
                  Full name
                </label>
              </div>

              <div className="relative">
                <input
                  id="contact-email"
                  type="email"
                  name="user_email"
                  required
                  autoComplete="email"
                  placeholder="Email address"
                  className={fieldClass}
                />
                <label htmlFor="contact-email" className={labelClass}>
                  Email address
                </label>
              </div>

              <div className="relative sm:col-span-2">
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  required
                  maxLength="120"
                  placeholder="Subject"
                  className={fieldClass}
                />
                <label htmlFor="contact-subject" className={labelClass}>
                  Subject
                </label>
              </div>

              <div className="relative sm:col-span-2">
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  required
                  maxLength="5000"
                  placeholder="Your message"
                  onChange={(e) => setCount(e.target.value.length)}
                  className={`${fieldClass} resize-none`}
                />
                <label htmlFor="contact-message" className={labelClass}>
                  Your message
                </label>
                <span className="absolute bottom-3 right-4 text-xs text-gray-500">
                  {count}/5000
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-3 rounded-xl bg-brand py-4 font-bold transition hover:bg-brand-light disabled:opacity-70 sm:col-span-2"
              >
                {loading ? "Sending" : "Send message"}
                {!loading && <Send size={18} aria-hidden="true" />}
              </button>

              {status === "success" && (
                <p
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-200 sm:col-span-2"
                >
                  <CircleCheck size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  Message sent. I will reply to your email soon.
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-red-200 sm:col-span-2"
                >
                  <CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    The message did not send. Try again, or email me at{" "}
                    <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
                      {EMAIL}
                    </a>
                    .
                  </span>
                </p>
              )}

              {status === "configuration-error" && (
                <p
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-red-200 sm:col-span-2"
                >
                  <CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    The contact form is not set up yet. Email me directly at{" "}
                    <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
                      {EMAIL}
                    </a>
                    .
                  </span>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
