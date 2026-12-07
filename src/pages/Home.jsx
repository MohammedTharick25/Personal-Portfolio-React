import React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { BentoCard, CountUp, Marquee } from "../components/ui";

/* ================= CONTENT (edit here) ================= */

const INTERNSHIP = {
  role: "Full Stack Developer Intern",
  company: "TECH JOSE",
  location: "Remote / Chennai",
  period: "Apr 2026 – Nov 2026",
  months: 6,
  status: "Completed",
  stack: "MongoDB, Express, React, Node.js, JWT, Tailwind CSS",
  summary:
    "I built and shipped full-stack SaaS applications for clients, from the data model to the interface.",
  highlights: [
    "Built and deployed 2+ full-stack SaaS applications on the MERN stack.",
    "Designed JWT authentication and role-based access control.",
    "Cut API response latency by 25% by optimizing MongoDB schemas and queries.",
    "Resolved 50+ critical bugs and performance bottlenecks in deployed client apps.",
  ],
};

const PROJECTS = [
  {
    name: "Estatera",
    kind: "Real-estate platform",
    stack: "MERN, JWT, REST APIs, Tailwind",
    image: "/project-imgs/estatera-home-pic.png",
    text: "A property management platform with image uploads, secure sessions, and search and filtering that cut property discovery time by 40%.",
  },
  {
    name: "Solo Leveling System",
    kind: "Gamified productivity app",
    stack: "MERN, TanStack Query, Zustand, Socket.IO",
    image: "/project-imgs/solo-leveling.png",
    text: "Quests, habits, focus sessions and journaling with ranks, XP and achievements, plus AI-assisted daily quests and installable PWA support.",
  },
];

const RIBBON = [
  "React.js",
  "Node.js",
  "MongoDB",
  "JavaScript",
  "Tailwind CSS",
  "Redux",
  "Zustand",
  "TanStack Query",
  "Express.js",
  "Mongoose",
  "JWT authentication",
  "Python",
  "Git",
  "Postman",
];

const EMAIL = "mdtharick25@gmail.com";

/* ================= SEAL: six segments, one per month ================= */

const polar = (cx, cy, r, deg) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
};

const arc = (cx, cy, r, start, end) => {
  const [x1, y1] = polar(cx, cy, r, start);
  const [x2, y2] = polar(cx, cy, r, end);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

const MonthRing = ({ months, reduce }) => {
  const gap = 10;
  const span = 360 / months;
  const segments = Array.from({ length: months }, (_, i) =>
    arc(36, 36, 29, i * span + gap / 2, (i + 1) * span - gap / 2),
  );

  return (
    <svg
      viewBox="0 0 72 72"
      className="h-16 w-16 shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      {segments.map((d, i) => (
        <path
          key={`base-${i}`}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="5"
          strokeLinecap="round"
          className="text-white"
        />
      ))}
      {segments.map((d, i) => (
        <motion.path
          key={`fill-${i}`}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          className="text-brand"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            delay: reduce ? 0 : 1.2 + i * 0.2,
            duration: reduce ? 0 : 0.35,
            ease: "easeOut",
          }}
        />
      ))}
      <text
        x="36"
        y="44"
        textAnchor="middle"
        fontSize="24"
        fontWeight="700"
        fill="currentColor"
        className="font-display text-white"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {months}
      </text>
    </svg>
  );
};

/* ================= HOME ================= */

const ease = [0.22, 1, 0.36, 1];

const Home = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -50]);

  const lineReveal = (delay) => ({
    initial: reduce ? false : { y: "108%" },
    animate: { y: 0 },
    transition: { duration: reduce ? 0 : 0.9, delay: reduce ? 0 : delay, ease },
  });

  return (
    <div className="relative overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative isolate min-h-svh px-6 pb-24 pt-32 md:px-10 lg:pt-28">
        <div className="light-shafts -z-10" />
        <div className="dot-grid -z-10" />

        <div className="mx-auto grid min-h-[calc(100svh-14rem)] max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Text */}
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.1, duration: 0.6 }}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pl-4 pr-5 text-[15px] text-gray-200 backdrop-blur"
            >
              <span className="pulse-dot relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Open to full-time roles and freelance work
            </motion.p>

            <h1 className="text-[clamp(3.25rem,10.5vw,8.25rem)] font-extrabold leading-[0.92] tracking-[-0.035em]">
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span className="block" {...lineReveal(0.2)}>
                  Mohammed
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span className="block" {...lineReveal(0.35)}>
                  Tharick
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.8, duration: 0.7, ease }}
              className="mt-8 max-w-xl text-xl leading-relaxed text-gray-300"
            >
              I build web applications on the MERN stack, from the database
              schema to the interface. I hold a B.Sc. in Artificial
              Intelligence and recently completed a six-month full stack
              developer internship at {INTERNSHIP.company}.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.95, duration: 0.7, ease }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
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
              <Link
                to="/contact"
                className="border-b border-white/30 pb-0.5 font-medium text-white transition hover:border-brand hover:text-brand"
              >
                Get in touch
              </Link>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div style={{ y: portraitY }} className="relative mx-auto w-full max-w-md pb-8 lg:mr-0">
            {/* Offset arch outline, repeating the arch in the photograph */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 aspect-4/5 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl border border-brand/40"
            />

            <motion.div
              initial={
                reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }
              }
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: reduce ? 0 : 1.1, delay: reduce ? 0 : 0.2, ease }}
              className="relative aspect-4/5 overflow-hidden rounded-t-[999px] rounded-b-3xl bg-[#2a1d13]"
            >
              <picture>
                <source srcSet="/tharick-portrait.webp" type="image/webp" />
                <img
                  src="/tharick-portrait.jpg"
                  alt="Mohammed Tharick in a pinstripe suit and sunglasses, seated by a staircase in warm evening light"
                  width="900"
                  height="1350"
                  fetchpriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </picture>
            </motion.div>

            {/* Internship credential */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 1, duration: 0.7, ease }}
              className="absolute -bottom-0 left-4 right-4 flex items-center gap-4 rounded-2xl border border-white/15 bg-ink/85 p-3.5 pr-5 backdrop-blur-md sm:-left-8 sm:right-auto"
            >
              <MonthRing months={INTERNSHIP.months} reduce={reduce} />
              <div>
                <p className="text-sm font-semibold text-brand">
                  {INTERNSHIP.status}
                </p>
                <p className="max-w-52 text-[15px] leading-snug text-white">
                  {INTERNSHIP.months}-month Full Stack Developer Internship at {INTERNSHIP.company}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= STACK RIBBON ================= */}
      <section className="border-y border-white/10 py-6">
        <Marquee items={RIBBON} />
      </section>

      {/* ================= INTERNSHIP BENTO ================= */}
      <section className="relative px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Six months as a full stack developer intern at {INTERNSHIP.company}.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300">
            {INTERNSHIP.summary}
          </p>

          <div className="mt-12 grid gap-4 lg:grid-cols-6">
            {/* Main card */}
            <BentoCard className="flex flex-col lg:col-span-4 lg:row-span-2">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-medium text-emerald-300">
                  {INTERNSHIP.status}
                </span>
                <span className="text-gray-400">{INTERNSHIP.location}</span>
              </div>

              <h3 className="mt-8 text-5xl font-extrabold tracking-tight md:text-7xl">
                {INTERNSHIP.company}
              </h3>
              <p className="mt-3 text-xl text-gray-200">{INTERNSHIP.role}</p>

              <div className="mt-10">
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Apr 2026</span>
                  <span>Nov 2026</span>
                </div>
                <div className="mt-2 grid grid-cols-6 gap-1.5" aria-hidden="true">
                  {Array.from({ length: INTERNSHIP.months }, (_, i) => (
                    <span
                      key={i}
                      className="h-2.5 rounded-full bg-gradient-to-r from-brand-deep to-brand"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-auto pt-10 text-gray-300">
                <span className="text-gray-400">Stack: </span>
                {INTERNSHIP.stack}
              </p>
            </BentoCard>

            {/* Metrics */}
            <BentoCard className="lg:col-span-2">
              <p className="font-display text-6xl font-extrabold tracking-tight text-brand">
                <CountUp to={25} suffix="%" />
              </p>
              <p className="mt-3 text-gray-300">
                lower API response latency after optimizing MongoDB schemas and
                queries
              </p>
            </BentoCard>

            <BentoCard className="lg:col-span-2">
              <p className="font-display text-6xl font-extrabold tracking-tight text-brand">
                <CountUp to={50} suffix="+" />
              </p>
              <p className="mt-3 text-gray-300">
                critical bugs and performance bottlenecks resolved in deployed
                client apps
              </p>
            </BentoCard>

            <BentoCard className="lg:col-span-3">
              <p className="font-display text-6xl font-extrabold tracking-tight text-brand">
                <CountUp to={2} suffix="+" />
              </p>
              <p className="mt-3 text-gray-300">
                full-stack SaaS applications built and deployed on the MERN
                stack
              </p>
            </BentoCard>

            <BentoCard className="lg:col-span-3">
              <ShieldCheck className="text-brand" size={30} aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-bold tracking-tight">
                Secure by design
              </h3>
              <p className="mt-2 text-gray-300">
                JWT authentication and role-based access control across client
                applications.
              </p>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="relative border-t border-white/10 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Recent projects
            </h2>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-medium text-brand transition hover:text-brand-light"
            >
              View all projects <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            {PROJECTS.map((p, i) => (
              <Link
                key={p.name}
                to="/projects"
                className={`group relative block overflow-hidden rounded-3xl border border-white/10 bg-[#2a1d13] ${
                  i === 0 ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[26rem]">
                  <img
                    src={p.image}
                    alt={`${p.name} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p className="text-sm text-brand">{p.kind}</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                    {p.name}
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-gray-200">
                    {p.text}
                  </p>
                  <p className="mt-3 text-sm text-gray-300">{p.stack}</p>
                </div>
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition group-hover:bg-brand group-hover:text-ink">
                  <ArrowUpRight size={20} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLOSING ================= */}
      <section className="relative px-6 pb-24 md:px-10 md:pb-32">
        <BentoCard className="relative mx-auto max-w-6xl !p-10 md:!p-16">
          <div className="light-shafts" />
          <div className="relative">
            <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Have something you want built?
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-300">
              Tell me what you are working on and I will get back to you. I am
              also open to relocating.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/contact"
                className="rounded-full bg-brand px-7 py-3.5 font-semibold transition hover:bg-brand-light"
              >
                Send a message
              </Link>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 text-white transition hover:text-brand"
              >
                <Mail size={18} aria-hidden="true" />
                {EMAIL}
              </a>
            </div>
          </div>
        </BentoCard>
      </section>
    </div>
  );
};

export default Home;
