import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const SKILL_ICONS = {
  JavaScript: "/skills-imgs/Javascript.svg",
  Python: "/skills-imgs/Python.svg",
  "React.js": "/skills-imgs/React.svg",
  "Tailwind CSS": "/skills-imgs/Tailwind.svg",
  HTML5: "/skills-imgs/html.png",
  CSS3: "/skills-imgs/css-3.png",
  "Node.js": "/skills-imgs/Node.svg",
  MongoDB: "/skills-imgs/Mongo.svg",
  MySQL: "/skills-imgs/SQL.svg",
  Git: "/skills-imgs/Git.svg",
  GitHub: "/skills-imgs/github.png",
  Postman: "/skills-imgs/Postman.svg",
  "VS Code": "/skills-imgs/vscode.svg",
  "Express.js": "/skills-imgs/Express.svg",
  Mongoose: "/skills-imgs/Mongoose.js.svg",
  Redux: "/skills-imgs/Redux.svg",
  "TanStack Query": "/skills-imgs/tanstack-query.svg",
  "JWT authentication": "/skills-imgs/JWT.png",
};

/* Card with a soft highlight that follows the cursor */
export const BentoCard = ({ className = "", children, as: Tag = "div", ...rest }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      onMouseMove={onMove}
      className={`spotlight-card rounded-3xl p-7 md:p-8 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/* Every logo sits in the same 28px tile and is scaled with object-contain,
   so square, wide and tall artwork all fit without stretching. Skills with no
   logo get a matching tile with their initial, which keeps chips aligned. */
export const Chip = ({ name }) => {
  const icon = SKILL_ICONS[name];
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4 text-[15px] text-white transition hover:-translate-y-0.5 hover:border-brand/60">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f6ecdb]">
        {icon ? (
          <img
            src={icon}
            alt=""
            width="20"
            height="20"
            loading="lazy"
            decoding="async"
            className="h-[18px] w-[18px] object-contain"
          />
        ) : (
          <span
            aria-hidden="true"
            className="text-xs font-bold leading-none text-[#17100b]"
          >
            {name.charAt(0)}
          </span>
        )}
      </span>
      {name}
    </span>
  );
};

/* Scrolling ribbon. Pauses on hover and stops for reduced-motion users. */
export const Marquee = ({ items }) => {
  const reduce = useReducedMotion();
  return (
    <div className="marquee" aria-hidden="true">
      <div
        className="marquee-track"
        style={reduce ? { animation: "none" } : undefined}
      >
        {[...items, ...items].map((name, i) => (
          <Chip key={`${name}-${i}`} name={name} />
        ))}
      </div>
    </div>
  );
};

/* Number that counts up once when it scrolls into view */
export const CountUp = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};
