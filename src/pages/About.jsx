import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Plane,
  BookOpen,
  Heart,
  Utensils,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Award,
  BadgeCheck,
  Languages,
} from "lucide-react";
import { Link } from "react-router-dom";
import { BentoCard, Chip, Marquee } from "../components/ui";

/* ================= CONTENT (edit here) ================= */

const SKILLS = [
  {
    group: "Frontend",
    span: "lg:col-span-4",
    items: [
      "React.js",
      "Redux",
      "Zustand",
      "TanStack Query",
      "Context API",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Responsive design",
    ],
  },
  {
    group: "Languages",
    span: "lg:col-span-2",
    items: ["JavaScript", "Python"],
  },
  {
    group: "Backend",
    span: "lg:col-span-3",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT authentication",
      "Middleware",
    ],
  },
  {
    group: "Database",
    span: "lg:col-span-3",
    items: ["MongoDB", "Mongoose", "MySQL"],
  },
  {
    group: "Tools and platforms",
    span: "lg:col-span-6",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vercel",
      "Render",
      "Agile/Scrum",
    ],
  },
];

const RIBBON = [
  "JavaScript",
  "React.js",
  "Node.js",
  "MongoDB",
  "Tailwind CSS",
  "Redux",
  "Zustand",
  "TanStack Query",
  "Express.js",
  "Mongoose",
  "JWT authentication",
  "Python",
  "MySQL",
  "Git",
  "Postman",
];

const LANGUAGES = [
  { name: "Tamil", level: "Native", dots: 5 },
  { name: "English", level: "Professional", dots: 4 },
  { name: "Hindi", level: "Conversational", dots: 3 },
];

const OUTSIDE = [
  { icon: Plane, text: "Exploring new places" },
  { icon: BookOpen, text: "Reading tech blogs" },
  { icon: Heart, text: "Community volunteering" },
  { icon: Utensils, text: "Cooking and trying new food" },
];

const ease = [0.22, 1, 0.36, 1];

/* ================= ABOUT ================= */

const About = () => {
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate overflow-hidden px-6 pb-24 pt-32 md:px-10">
      <div className="light-shafts -z-10" />

      {/* ================= INTRO ================= */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
            About me
          </h1>

          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-gray-300">
            <p>
              I am Mohammed Tharick, a full stack developer from Kalpakkam,
              near Chennai. I studied Artificial Intelligence at university,
              then spent April to November 2026 as a Full Stack Developer
              Intern at TECH JOSE, building MERN applications for clients.
            </p>
            <p>
              I like work that people actually use: REST APIs, secure
              authentication and responsive interfaces that hold up as an
              application grows. I am also interested in generative AI
              integration, open source and technical writing.
            </p>
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {OUTSIDE.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.text}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <Icon size={18} className="text-brand" aria-hidden="true" />
                  {item.text}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              to="/projects"
              className="rounded-full bg-brand px-7 py-3.5 font-semibold transition hover:bg-brand-light"
            >
              View projects
            </Link>
            <a
              href="/Tharick_Resume.pdf"
              download="Mohammed-Tharick-Resume.pdf"
              className="border-b border-white/30 pb-0.5 font-medium text-white transition hover:border-brand hover:text-brand"
            >
              Download résumé
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-sm pb-4">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 aspect-[3/4] translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl border border-brand/40"
          />
          <motion.div
            initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: reduce ? 0 : 1, ease }}
            className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-[#2a1d13]"
          >
            <picture>
              <source srcSet="/tharick-portrait.webp" type="image/webp" />
              <img
                src="/tharick-portrait.jpg"
                alt="Mohammed Tharick in a pinstripe suit, resting an arm on a stair railing"
                width="900"
                height="1350"
                decoding="async"
                className="h-full w-full object-cover object-[50%_40%]"
              />
            </picture>
          </motion.div>
        </div>
      </section>

      {/* ================= BACKGROUND (bento) ================= */}
      <section className="mx-auto mt-28 max-w-6xl md:mt-36">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Background
        </h2>
        <p className="mt-3 max-w-xl text-lg text-gray-300">
          Where I studied, where I worked and what I bring to a team.
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-6">
          {/* Experience */}
          <BentoCard className="lg:col-span-4">
            <div className="flex items-center gap-3 text-brand">
              <Briefcase size={20} aria-hidden="true" />
              <span className="font-medium">Experience</span>
            </div>
            <h3 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
              TECH JOSE
            </h3>
            <p className="mt-2 text-xl text-gray-200">
              Full Stack Developer Intern
            </p>
            <p className="mt-1 text-gray-400">Remote / Chennai</p>

            <div className="mt-8">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Apr 2026</span>
                <span>Nov 2026</span>
              </div>
              <div className="mt-2 grid grid-cols-6 gap-1.5" aria-hidden="true">
                {Array.from({ length: 6 }, (_, i) => (
                  <span
                    key={i}
                    className="h-2 rounded-full bg-gradient-to-r from-brand-deep to-brand"
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-gray-300">
                Completed. Built and deployed 2+ MERN SaaS applications.
              </p>
            </div>
          </BentoCard>

          {/* Education */}
          <BentoCard className="lg:col-span-2">
            <div className="flex items-center gap-3 text-brand">
              <GraduationCap size={20} aria-hidden="true" />
              <span className="font-medium">Education</span>
            </div>
            <h3 className="mt-5 text-3xl font-extrabold tracking-tight">
              B.Sc. in Artificial Intelligence
            </h3>
            <p className="mt-3 text-gray-300">
              Dhanalakshmi Srinivasan Arts and Science College
            </p>
            <p className="mt-1 text-gray-400">2022 – 2025</p>
          </BentoCard>

          {/* Certifications */}
          <BentoCard className="lg:col-span-3">
            <div className="flex items-center gap-3 text-brand">
              <Award size={20} aria-hidden="true" />
              <span className="font-medium">Certifications</span>
            </div>
            <ul className="mt-5 space-y-4">
              {[
                "MongoDB Certified Developer",
                "freeCodeCamp Front End Development Libraries",
              ].map((c) => (
                <li key={c} className="flex items-start gap-3 text-lg text-white">
                  <BadgeCheck
                    size={22}
                    className="mt-0.5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* Languages */}
          <BentoCard className="lg:col-span-3">
            <div className="flex items-center gap-3 text-brand">
              <Languages size={20} aria-hidden="true" />
              <span className="font-medium">Languages</span>
            </div>
            <ul className="mt-5 space-y-4">
              {LANGUAGES.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-4">
                  <span className="text-lg text-white">
                    {l.name}{" "}
                    <span className="text-gray-400">{l.level}</span>
                  </span>
                  <span className="flex gap-1.5" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        className={`h-2 w-2 rounded-full ${i < l.dots ? "bg-brand" : "bg-white/15"}`}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </BentoCard>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="mx-auto mt-24 max-w-6xl md:mt-32">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Skills
        </h2>
        <p className="mt-3 max-w-xl text-lg text-gray-300">
          The stack I use day to day, from the interface to the database.
        </p>

        <div className="mt-10">
          <Marquee items={RIBBON} />
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-6">
          {SKILLS.map((g) => (
            <BentoCard key={g.group} className={g.span}>
              <h3 className="text-lg font-semibold text-brand">{g.group}</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {g.items.map((name) => (
                  <li key={name}>
                    <Chip name={name} />
                  </li>
                ))}
              </ul>
            </BentoCard>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto mt-24 max-w-6xl border-t border-white/10 pt-12 md:mt-32">
        <p className="text-gray-300">Want to see what I have built?</p>
        <Link
          to="/projects"
          className="mt-2 inline-flex items-center gap-2 text-3xl font-bold text-brand transition hover:text-brand-light"
        >
          View my projects <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
};

export default About;
