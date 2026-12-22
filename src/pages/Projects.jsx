import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, X, ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";

/* ================= PROJECT DATA ================= */

const projects = [
  {
    id: 1,
    title: "DevProof",
    category: "Full Stack",
    shortDesc: "GitHub-powered developer intelligence and repository quality analyzer.",
    longDesc:
      "A GitHub-powered developer intelligence platform that analyzes public repositories across documentation, organization, engineering practices, maintenance, and metadata to generate transparent, evidence-backed quality reports. Features interactive score simulation, portfolio aggregation charts, print-ready PDF exports, and shareable cloud-persisted report links.",
    img: "/project-imgs/DevProof.png",
    tags: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "GitHub API",
      "Cloudinary",
    ],
    git: "https://github.com/MohammedTharick25/DevProof",
    demo: "https://devproof-mkxa.onrender.com/",
  },
  {
    id: 2,
    title: "Estatera (Real Estate Platform)",
    category: "Full Stack",
    featured: true,
    shortDesc:
      "A full-stack real estate web application for browsing, listing, and managing properties.",
    longDesc:
      "Estatera is a full-stack MERN application for browsing, searching and managing property listings for sale or rent. It supports 100+ simulated listings with image uploads, JWT-based session management and property CRUD. Its search and filtering cut property discovery time by 40%.",
    img: "/project-imgs/estatera.png",
    tags: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    git: "https://github.com/MohammedTharick25/Real-Estate",
    demo: "https://estatera.onrender.com/",
  },
  {
    id: 3,
    title: "TaloSync (Job Portal)",
    category: "Full Stack",
    featured: true,
    shortDesc: "A job portal with real-time notifications and user management.",
    longDesc:
      "TaloSync is a full-stack job portal built with the MERN stack (MongoDB, Express, React, Node.js). It enables secure user authentication, job listing and search, and role-based features for job seekers and recruiters. Users can browse and apply for jobs, while recruiters can post and manage listings.",
    img: "/project-imgs/TaloSync.png",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Socket.IO",
    ],
    git: "https://github.com/MohammedTharick25/MERN-Stack-TaloSync-JobPortal-",
    demo: "https://talosync.onrender.com/",
  },
  {
    id: 4,
    title: "Facial Expression Recognition",
    category: "AI/ML",
    shortDesc: "A CNN-based emotion classifier using Python and OpenCV.",
    longDesc:
      "This project implements a Deep Learning model using Convolutional Neural Networks (CNN) to detect human faces and classify emotions into seven categories: Angry, Disgust, Fear, Happy, Sad, Surprise, and Neutral. It features a real-time webcam interface and high accuracy on the FER2013 dataset.",
    img: "/project-imgs/FER-img.png",
    tags: ["Python", "TensorFlow", "OpenCV", "CNN"],
    git: "https://github.com/MohammedTharick25/FER-Main-1",
    demo: "#",
  },
  {
    id: 5,
    title: "Solo Leveling System",
    category: "Full Stack",
    shortDesc: "Gamified productivity app inspired by the famous Manhwa.",
    longDesc:
      "A gamified productivity platform that combines quests, goals, habits, focus sessions, journaling and analytics with Hunter levels, ranks, XP, stats and achievements. It adds personalized AI-assisted daily quests and coaching, real-time updates, account controls and installable PWA support.",
    img: "/project-imgs/solo-leveling.png",
    tags: [
      "React",
      "Node.js",
      "MongoDB",
      "TanStack Query",
      "Zustand",
      "Socket.IO",
    ],
    git: "https://github.com/MohammedTharick25/Solo-Leveling-System",
    demo: "https://solo-leveling-system-frontend.onrender.com/",
  },
  {
    id: 6,
    title: "Weather App",
    category: "Frontend",
    shortDesc: "Real-time weather tracking with a sleek glassmorphism UI.",
    longDesc:
      "A high-performance weather dashboard that fetches data from OpenWeather API. It provides detailed forecasts, humidity levels, and wind speeds, all wrapped in a dynamic interface that changes background based on weather conditions.",
    img: "/project-imgs/weather-app-img.png",
    tags: ["React", "API", "Tailwind", "Framer Motion"],
    git: "https://github.com/MohammedTharick25/Weather-App",
    demo: "https://weather-app-cloudapi.netlify.app/",
  },
  {
    id: 7,
    title: "Personal Portfolio",
    category: "Frontend",
    shortDesc: "A responsive portfolio website showcasing projects and skills.",
    longDesc:
      "A modern, responsive portfolio website built with React and Tailwind CSS. It has page transitions, a working contact form and an AI chat assistant, and it is built to load fast and stay accessible.",
    img: "/project-imgs/React portfolio.png",
    tags: ["React", "Tailwind", "Framer Motion", "React Router"],
    git: "https://github.com/MohammedTharick25/Personal-Portfolio-React",
    demo: "https://mt-personal-portfolio.netlify.app/",
  },
  {
    id: 8,
    title: "Todo App",
    category: "Full Stack",
    shortDesc:
      "A responsive and feature-rich todo application built with React and Tailwind CSS.",
    longDesc:
      "A modern, responsive todo application built with React and Tailwind CSS. The app supports task creation, editing, deletion, and filtering.",
    img: "/project-imgs/mern todo app.png",
    tags: ["React", "Node", "MongoDB", "Express", "Tailwind"],
    git: "https://github.com/MohammedTharick25/MERN-Todo-App",
    demo: "https://mern-todo-app-n2cs.onrender.com/",
  },
];

/* ================= COMPONENT ================= */

const categories = ["All", "Full Stack", "Frontend", "AI/ML"];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState(null);

  /* Close the modal with Escape and lock page scroll while it is open */
  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e) => e.key === "Escape" && setSelectedProject(null);
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [selectedProject]);

  const filteredProjects = projects.filter((p) => {
    const matchCategory =
      activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag ? p.tags.includes(activeTag) : true;
    return matchCategory && matchSearch && matchTag;
  });

  const clearFilters = () => {
    setActiveCategory("All");
    setSearch("");
    setActiveTag(null);
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden px-6 pb-24 pt-32 md:px-10">
      <div className="light-shafts -z-10" />

      {/* HEADER */}
      <div className="mx-auto mb-12 max-w-6xl">
        <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
          Projects
        </h1>
        <p className="mt-4 max-w-xl text-lg text-gray-300">
          Full-stack products, a few frontend builds and one machine learning
          project. Select one to see the details and links.
        </p>
      </div>

      {/* CONTROLS */}
      <div className="mx-auto mb-10 flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-brand"
                  : "bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {activeTag && (
            <button
              onClick={() => setActiveTag(null)}
              className="inline-flex items-center gap-2 rounded-full border border-brand/50 px-3 py-1.5 text-sm text-brand"
              aria-label={`Remove ${activeTag} filter`}
            >
              {activeTag} <X size={14} aria-hidden="true" />
            </button>
          )}
          <label className="relative block w-full md:w-72">
            <span className="sr-only">Search projects</span>
            <Search
              size={18}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Search projects"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-white outline-none transition focus:border-brand/60"
            />
          </label>
        </div>
      </div>

      {/* PROJECT GRID */}
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-brand/50"
          >
            <button
              onClick={() => setSelectedProject(project)}
              className="block text-left"
              aria-label={`Open ${project.title}`}
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#2a1d13]">
                <img
                  src={project.img}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-6 pt-6">
                <h3 className="text-xl font-bold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {project.shortDesc}
                </p>
              </div>
            </button>

            <div className="mt-auto flex flex-wrap gap-2 px-6 pb-6 pt-4">
              {project.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className="rounded-full bg-brand/10 px-2.5 py-1 text-xs text-brand transition hover:bg-brand/20"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="mx-auto max-w-6xl py-16 text-center">
          <p className="text-lg text-gray-300">
            No projects match those filters.
          </p>
          <button
            onClick={clearFilters}
            className="mt-4 font-medium text-brand underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* ================= MODAL ================= */}

      {createPortal(
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[10050] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl rounded-2xl border border-white/10 bg-[#1f1610] shadow-2xl"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-3 top-3 z-20 rounded-full bg-black/70 p-2 text-white transition hover:bg-brand hover:text-ink"
              >
                <X size={20} />
              </button>

              {/* The whole card scrolls, so nothing is ever pushed off screen */}
              <div className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl sm:max-h-[calc(100dvh-3rem)]">
                {/* Full screenshot, never cropped */}
                <div className="flex items-center justify-center bg-black/50">
                  <img
                    src={selectedProject.img}
                    alt={`${selectedProject.title} screenshot`}
                    className="h-auto max-h-[52dvh] w-full object-contain"
                  />
                </div>

                <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
                  <div>
                    <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                      {selectedProject.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
                      {selectedProject.longDesc}
                    </p>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-brand/15 px-3 py-1 text-sm font-medium text-brand"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col gap-3">
                      {selectedProject.demo && selectedProject.demo !== "#" && (
                        <a
                          href={selectedProject.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 rounded-xl bg-brand py-3 font-bold transition hover:bg-brand-light"
                        >
                          <ExternalLink size={18} aria-hidden="true" />
                          Live demo
                        </a>
                      )}
                      <a
                        href={selectedProject.git}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/20 py-3 font-bold text-white transition hover:border-brand hover:text-brand"
                      >
                        <Github size={18} aria-hidden="true" />
                        View code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
      )}

      {/* CTA */}
      <div className="mx-auto mt-24 max-w-6xl border-t border-white/10 pt-12">
        <p className="text-gray-300">Want to build something together?</p>
        <Link
          to="/contact"
          className="mt-2 inline-flex items-center gap-2 text-3xl font-bold text-brand transition hover:text-brand-light"
        >
          Get in touch <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};

export default Projects;
