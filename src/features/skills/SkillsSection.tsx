"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiExpress,
  SiFramer,
  SiGit,
  SiGooglegemini,
  SiGooglemarketingplatform,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenaigym,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { Container } from "@/components/common/Container";

type Category = "Frontend" | "Backend" | "Database" | "AI" | "Tools" | "Additional";

type TechId =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "framer"
  | "node"
  | "express"
  | "java"
  | "python"
  | "mongodb"
  | "mysql"
  | "ai"
  | "genai"
  | "git"
  | "docker"
  | "testing"
  | "marketing";

type Tech = {
  id: TechId;
  name: string;
  category: Category;
  icon: IconType;
  iconColor: string;
  experience: string;
  summary: string;
  usedIn: string[];
  focus: string;
  proficiency: 1 | 2 | 3 | 4 | 5;
  related: TechId[];
  layout: string;
  minHeight: string;
};

const CATEGORY_STYLES: Record<Category, { chip: string; glow: string }> = {
  Frontend: {
    chip: "border-sky-300/35 bg-sky-400/10 text-sky-100",
    glow: "group-hover:shadow-[0_18px_60px_rgba(56,189,248,0.2)]",
  },
  Backend: {
    chip: "border-violet-300/35 bg-violet-400/10 text-violet-100",
    glow: "group-hover:shadow-[0_18px_60px_rgba(167,139,250,0.2)]",
  },
  Database: {
    chip: "border-emerald-300/35 bg-emerald-400/10 text-emerald-100",
    glow: "group-hover:shadow-[0_18px_60px_rgba(16,185,129,0.2)]",
  },
  AI: {
    chip: "border-cyan-300/35 bg-cyan-400/10 text-cyan-100",
    glow: "group-hover:shadow-[0_18px_60px_rgba(34,211,238,0.2)]",
  },
  Tools: {
    chip: "border-orange-300/35 bg-orange-400/10 text-orange-100",
    glow: "group-hover:shadow-[0_18px_60px_rgba(251,146,60,0.2)]",
  },
  Additional: {
    chip: "border-slate-300/35 bg-slate-400/10 text-slate-100",
    glow: "group-hover:shadow-[0_18px_60px_rgba(148,163,184,0.2)]",
  },
};

const TECHS: Tech[] = [
  {
    id: "react",
    name: "React",
    category: "Frontend",
    icon: SiReact,
    iconColor: "#61DAFB",
    experience: "2024-Present",
    summary: "Modern library for building scalable and interactive user interfaces.",
    usedIn: ["Portfolio", "DKD Fruits", "CargoLoop"],
    focus: "Building highly interactive UI with Framer Motion and efficient rendering patterns.",
    proficiency: 5,
    related: ["nextjs", "typescript", "tailwind", "framer"],
    layout: "lg:col-span-6",
    minHeight: "lg:min-h-[240px]",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    iconColor: "#f8fafc",
    experience: "2024-Present",
    summary: "Production-ready framework for high-performance web applications.",
    usedIn: ["Portfolio", "CargoLoop", "Client Web Apps"],
    focus: "App Router architecture, streaming, and SEO-first experiences.",
    proficiency: 5,
    related: ["react", "typescript", "javascript"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    icon: SiTypescript,
    iconColor: "#3178C6",
    experience: "2024-Present",
    summary: "Type-safe development for robust and maintainable codebases.",
    usedIn: ["Portfolio", "CargoLoop", "Internal Tooling"],
    focus: "Strict typing, domain modeling, and reusable component contracts.",
    proficiency: 5,
    related: ["react", "nextjs", "tailwind"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend",
    icon: SiJavascript,
    iconColor: "#F7DF1E",
    experience: "2023-Present",
    summary: "Core scripting language powering browser and server runtime behavior.",
    usedIn: ["DKD Fruits", "CargoLoop", "UI Interactions"],
    focus: "Performance-minded logic and clean modular architecture.",
    proficiency: 5,
    related: ["react", "nextjs", "typescript"],
    layout: "lg:col-span-4",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    icon: SiTailwindcss,
    iconColor: "#38BDF8",
    experience: "2024-Present",
    summary: "Utility-first styling workflow for premium interfaces at speed.",
    usedIn: ["Portfolio", "CargoLoop", "Dashboard UI"],
    focus: "Consistent design systems and fluid responsive layouts.",
    proficiency: 5,
    related: ["react", "typescript", "framer"],
    layout: "lg:col-span-4",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "framer",
    name: "Framer Motion",
    category: "Frontend",
    icon: SiFramer,
    iconColor: "#8B5CF6",
    experience: "2024-Present",
    summary: "Motion framework for polished transitions and micro-interactions.",
    usedIn: ["Portfolio", "Landing Pages", "Product UIs"],
    focus: "Layout animations and subtle motion choreography.",
    proficiency: 4,
    related: ["react", "tailwind"],
    layout: "lg:col-span-4",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "node",
    name: "Node.js",
    category: "Backend",
    icon: SiNodedotjs,
    iconColor: "#5FA04E",
    experience: "2023-Present",
    summary: "Event-driven runtime for scalable APIs and backend services.",
    usedIn: ["CargoLoop", "Auth Services", "Automation APIs"],
    focus: "Service reliability, performance tuning, and API architecture.",
    proficiency: 5,
    related: ["express", "mongodb", "docker"],
    layout: "lg:col-span-4",
    minHeight: "lg:min-h-[230px]",
  },
  {
    id: "express",
    name: "Express",
    category: "Backend",
    icon: SiExpress,
    iconColor: "#f1f5f9",
    experience: "2023-Present",
    summary: "Minimal server framework for clean API design and middleware composition.",
    usedIn: ["CargoLoop", "Backend Services", "Integrations"],
    focus: "API security middleware and resilient error handling.",
    proficiency: 4,
    related: ["node", "mongodb", "docker"],
    layout: "lg:col-span-4",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "java",
    name: "Java",
    category: "Backend",
    icon: FaJava,
    iconColor: "#f97316",
    experience: "2022-Present",
    summary: "Strongly typed language for structured backend engineering.",
    usedIn: ["Academic Systems", "Backend Labs", "Core DS&A"],
    focus: "Clean architecture and scalable object-oriented design.",
    proficiency: 4,
    related: ["python"],
    layout: "lg:col-span-4",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "python",
    name: "Python",
    category: "Backend",
    icon: SiPython,
    iconColor: "#3776AB",
    experience: "2023-Present",
    summary: "Versatile language for automation, backend scripting, and AI workflows.",
    usedIn: ["AI Prototypes", "Utilities", "Data Workflows"],
    focus: "Automation and practical AI integrations.",
    proficiency: 4,
    related: ["ai", "genai"],
    layout: "lg:col-span-4",
    minHeight: "lg:min-h-[190px]",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    icon: SiMongodb,
    iconColor: "#47A248",
    experience: "2023-Present",
    summary: "Document database for flexible schemas and rapid iteration.",
    usedIn: ["CargoLoop", "Tracking Apps", "Content Systems"],
    focus: "Indexing strategy and query performance optimization.",
    proficiency: 4,
    related: ["node", "express", "docker"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Database",
    icon: SiMysql,
    iconColor: "#4479A1",
    experience: "2023-Present",
    summary: "Relational database for structured data and transactional integrity.",
    usedIn: ["Academic Projects", "Analytics Tools", "Operations Apps"],
    focus: "Schema design and optimized relational queries.",
    proficiency: 4,
    related: ["node"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
  {
    id: "ai",
    name: "AI",
    category: "AI",
    icon: SiOpenaigym,
    iconColor: "#22d3ee",
    experience: "2024-Present",
    summary: "Applied AI workflows for intelligent product capabilities.",
    usedIn: ["AI Features", "Prototype Assistants", "Workflow Tools"],
    focus: "Reliable prompt pipelines and outcome-driven AI integration.",
    proficiency: 4,
    related: ["python", "genai"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
  {
    id: "genai",
    name: "GenAI",
    category: "AI",
    icon: SiGooglegemini,
    iconColor: "#8B5CF6",
    experience: "2024-Present",
    summary: "Generative AI usage for content, ideation, and smart interaction layers.",
    usedIn: ["Concept Labs", "Assistive Workflows", "Prompt Systems"],
    focus: "Context quality, grounded output, and safe generation patterns.",
    proficiency: 4,
    related: ["python", "ai"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
  {
    id: "git",
    name: "Git",
    category: "Tools",
    icon: SiGit,
    iconColor: "#F05032",
    experience: "2022-Present",
    summary: "Version control discipline for safe collaboration and release quality.",
    usedIn: ["All Projects", "Team Workflows", "CI Pipelines"],
    focus: "Commit hygiene, branching strategy, and review quality.",
    proficiency: 5,
    related: ["docker"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Tools",
    icon: SiDocker,
    iconColor: "#2496ED",
    experience: "2023-Present",
    summary: "Containerization for consistent local-to-production environments.",
    usedIn: ["Service Deployments", "Local Stacks", "API Sandbox"],
    focus: "Lean container images and reproducible developer workflows.",
    proficiency: 4,
    related: ["node", "express", "mongodb"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
  {
    id: "testing",
    name: "Software Testing",
    category: "Additional",
    icon: SiTestinglibrary,
    iconColor: "#E33332",
    experience: "2023-Present",
    summary: "Testing practices to ship stable releases with confidence.",
    usedIn: ["Frontend Components", "API Modules", "Regression Checks"],
    focus: "Meaningful coverage and quality gates for production readiness.",
    proficiency: 4,
    related: ["react", "node"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    category: "Additional",
    icon: SiGooglemarketingplatform,
    iconColor: "#9ca3af",
    experience: "2023-Present",
    summary: "Growth-oriented practice bridging product engineering and business outcomes.",
    usedIn: ["Landing Pages", "Campaign Experiments", "Conversion Flows"],
    focus: "Data-informed messaging and product-led growth experimentation.",
    proficiency: 4,
    related: ["ai", "genai"],
    layout: "lg:col-span-3",
    minHeight: "lg:min-h-[185px]",
  },
];

const NOW_EXPLORING = [
  "Agentic AI",
  "LangChain",
  "LangGraph",
  "RAG",
  "MCP",
  "FastAPI",
  "Prompt Engineering",
  "LLMs",
  "AI Agents",
] as const;

function Stars({ value }: { value: Tech["proficiency"] }) {
  return (
    <span aria-label={`Proficiency ${value} out of 5`} className="tracking-[0.12em] text-sky-100/95">
      {"★★★★★".slice(0, value)}
      <span className="text-slate-500">{"★★★★★".slice(value)}</span>
    </span>
  );
}

type CarouselPosition = {
  x: string;
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
};

function getCarouselPosition(index: number, activeIndex: number, totalItems: number): CarouselPosition {
  if (totalItems <= 1) {
    return { x: "0%", y: 0, scale: 1, opacity: 1, zIndex: 10 };
  }

  if (totalItems === 2) {
    const isActive = index === activeIndex;
    return {
      x: isActive ? "calc(-1 * clamp(95px, 15.5vw, 198px))" : "clamp(95px, 15.5vw, 198px)",
      y: 0,
      scale: isActive ? 1 : 0.92,
      opacity: isActive ? 1 : 0.78,
      zIndex: isActive ? 10 : 8,
    };
  }

  const rawOffset = (index - activeIndex + totalItems) % totalItems;
  const offset = rawOffset > totalItems / 2 ? rawOffset - totalItems : rawOffset;

  if (totalItems === 3) {
    return {
      x: `${offset * 104}%`,
      y: offset === 0 ? 0 : 18,
      scale: offset === 0 ? 1 : 0.88,
      opacity: offset === 0 ? 1 : 0.72,
      zIndex: offset === 0 ? 10 : 8,
    };
  }

  if (totalItems === 4) {
    return {
      x: offset === 0 ? "0%" : offset < 0 ? "-104%" : offset === 1 ? "104%" : "120%",
      y: offset === 0 ? 0 : Math.abs(offset) === 1 ? 18 : 34,
      scale: offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.87 : 0.76,
      opacity: offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.7 : 0.38,
      zIndex: offset === 0 ? 10 : 7 - Math.abs(offset),
    };
  }

  const visibleOffset = Math.max(-2, Math.min(2, offset));
  return {
    x: `${visibleOffset * 106}%`,
    y: visibleOffset === 0 ? 0 : Math.abs(visibleOffset) === 1 ? 18 : 38,
    scale: visibleOffset === 0 ? 1 : Math.abs(visibleOffset) === 1 ? 0.88 : 0.76,
    opacity: Math.abs(offset) <= 2 ? (visibleOffset === 0 ? 1 : Math.abs(visibleOffset) === 1 ? 0.72 : 0.38) : 0,
    zIndex: visibleOffset === 0 ? 10 : 5 - Math.abs(visibleOffset),
  };
}

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<TechId | null>(null);
  const [expandedId, setExpandedId] = useState<TechId | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  const techMap = useMemo(() => {
    return TECHS.reduce<Record<TechId, Tech>>((acc, item) => {
      acc[item.id] = item;
      return acc;
    }, {} as Record<TechId, Tech>);
  }, []);

  const activeSet = useMemo(() => {
    if (!hoveredId) {
      return null;
    }
    const current = techMap[hoveredId];
    if (!current) {
      return null;
    }
    return new Set<TechId>([hoveredId, ...current.related]);
  }, [hoveredId, techMap]);

  const filteredTechs = useMemo(
    () => (selectedCategory === "All" ? TECHS : TECHS.filter((tech) => tech.category === selectedCategory)),
    [selectedCategory],
  );

  const moveCarousel = (direction: 1 | -1) => {
    setActiveIndex((current) => (current + direction + filteredTechs.length) % filteredTechs.length);
    setExpandedId(null);
  };

  const selectTechnology = (index: number) => {
    setActiveIndex(index);
    setExpandedId(null);
  };

  return (
    <section id="skills" className="scroll-mt-24 pt-4 pb-24 sm:pt-8 sm:pb-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.8)] pulse-dot" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/55">Always Learning</span>
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Engineering Stack</h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/65 sm:text-lg">
            The technologies, tools, and practices I use to build scalable web applications, AI-powered solutions, and modern digital experiences.
          </p>
        </motion.div>

        <motion.div
          ref={workspaceRef}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.04 }}
          className="tech-workspace relative mt-10 overflow-hidden rounded-[1.75rem] border border-slate-100/10 bg-slate-950/65 p-4 shadow-[0_24px_90px_rgba(2,6,23,0.5)] backdrop-blur-md sm:p-6"
          onMouseMove={(event) => {
            const el = event.currentTarget;
            const rect = el.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;
            el.style.setProperty("--sx", `${(x - 50) * 0.018}deg`);
            el.style.setProperty("--sy", `${(50 - y) * 0.018}deg`);
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.setProperty("--sx", "0deg");
            event.currentTarget.style.setProperty("--sy", "0deg");
          }}
          style={{
            transform: "perspective(1300px) rotateY(var(--sx,0deg)) rotateX(var(--sy,0deg))",
            transition: "transform 280ms ease-out",
          }}
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_20%,rgba(56,189,248,0.14),transparent_44%),radial-gradient(circle_at_85%_76%,rgba(59,130,246,0.1),transparent_46%)]" />
            <div className="absolute inset-0 opacity-50 subtle-grid" />
            <div className="absolute inset-0 opacity-30 noise-layer" />
            <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-sky-400/12 blur-3xl" />
            <div className="absolute right-0 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-cyan-300/10 blur-3xl" />
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={`particle-${i}`}
                className="absolute h-1 w-1 rounded-full bg-sky-100/70 floating-particle"
                style={{
                  left: `${(i * 17) % 96}%`,
                  top: `${(i * 23) % 94}%`,
                  animationDelay: `${(i % 6) * 0.5}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-20 mt-2 flex flex-wrap items-center justify-center gap-2 border-b border-slate-100/10 pb-5">
            {(["All", "Frontend", "Backend", "Database", "AI", "Tools", "Additional"] as const).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(0);
                  setExpandedId(null);
                }}
                className={`rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  selectedCategory === category
                    ? "border-sky-300/50 bg-sky-400/15 text-sky-100"
                    : "border-slate-100/12 bg-slate-950/35 text-slate-400 hover:border-sky-200/30 hover:text-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative z-20 mt-5 overflow-hidden px-0 py-2 sm:px-12">
            <button
              type="button"
              aria-label="Previous technology"
              onClick={() => moveCarousel(-1)}
              className="absolute left-1 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-100/15 bg-slate-950/75 text-lg text-slate-300 transition hover:border-sky-200/40 hover:text-sky-100 sm:left-0 sm:h-10 sm:w-10 sm:text-xl"
            >
              &#8592;
            </button>
            <button
              type="button"
              aria-label="Next technology"
              onClick={() => moveCarousel(1)}
              className="absolute right-1 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-100/15 bg-slate-950/75 text-lg text-slate-300 transition hover:border-sky-200/40 hover:text-sky-100 sm:right-0 sm:h-10 sm:w-10 sm:text-xl"
            >
              &#8594;
            </button>

            <div
              className="relative mx-auto h-79 w-full max-w-6xl touch-pan-y"
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") moveCarousel(-1);
                if (event.key === "ArrowRight") moveCarousel(1);
              }}
              tabIndex={0}
              role="region"
              aria-label="Technology carousel"
            >
              <AnimatePresence initial={false} mode="popLayout">
                {filteredTechs.map((tech, index) => {
                  const Icon = tech.icon;
                  const accent = CATEGORY_STYLES[tech.category];
                  const isHovered = hoveredId === tech.id;
                  const isExpanded = isHovered || expandedId === tech.id;
                  const dim = Boolean(activeSet && !activeSet.has(tech.id));
                  const position = getCarouselPosition(index, activeIndex, filteredTechs.length);

                  return (
                <motion.article
                  key={tech.id}
                  initial={false}
                  animate={position}
                  exit={{ opacity: 0, scale: 0.86, y: 20 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 28 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 350) {
                      moveCarousel(info.offset.x < 0 ? 1 : -1);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(tech.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onMouseMove={(event) => {
                    const el = event.currentTarget;
                    const rect = el.getBoundingClientRect();
                    const x = ((event.clientX - rect.left) / rect.width) * 100;
                    const y = ((event.clientY - rect.top) / rect.height) * 100;
                    el.style.setProperty("--mx", `${x}%`);
                    el.style.setProperty("--my", `${y}%`);
                  }}
                  onClick={() => {
                    if (index === activeIndex && window.innerWidth < 768) {
                      setExpandedId((current) => (current === tech.id ? null : tech.id));
                    } else {
                      selectTechnology(index);
                    }
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -8,
                          rotate: 1,
                          transition: { duration: 0.26, ease: "easeOut" },
                        }
                  }
                  className={`group absolute left-1/2 top-0 h-71.5 ${filteredTechs.length === 2 ? "w-[min(46vw,360px)]" : filteredTechs.length === 4 ? "w-[min(58vw,300px)]" : "w-[min(72vw,360px)]"} -translate-x-1/2 overflow-hidden rounded-2xl border bg-slate-900/45 p-4 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${accent.glow} ${
                    position.zIndex === 10 ? "border-sky-200/35 shadow-[0_20px_70px_rgba(56,189,248,0.14)]" : "border-slate-100/12"
                  } ${dim ? "opacity-45" : "opacity-100"}`}
                  style={{
                    transform: "translateZ(0)",
                    willChange: "transform, opacity",
                  }}
                >
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,0.18),transparent_48%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute inset-0 light-sheen opacity-40" />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-100/20 bg-slate-950/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                        <Icon
                          className={`h-6 w-6 transition-transform duration-300 ${isHovered ? "rotate-6" : "rotate-0"}`}
                          style={{ color: tech.iconColor }}
                        />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-slate-100 sm:text-base">{tech.name}</h3>
                        <span className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] ${accent.chip}`}>
                          {tech.category}
                        </span>
                      </div>
                    </div>

                  </div>

                  <motion.div layout className="relative z-10 mt-3 text-sm leading-relaxed text-slate-300">
                    <p>{tech.summary}</p>
                  </motion.div>

                  <motion.div
                    layout
                    initial={false}
                    animate={{
                      opacity: isExpanded ? 1 : 0,
                      maxHeight: isExpanded ? 220 : 0,
                      marginTop: isExpanded ? 12 : 0,
                    }}
                    transition={{ duration: 0.26, ease: "easeOut" }}
                    className="relative z-10 overflow-hidden text-sm"
                  >
                    <div className="border-t border-slate-100/10 pt-3 text-slate-300">
                      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Used in</p>
                      <p className="mt-1 text-slate-200">{tech.usedIn.join(" • ")}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-400">Current Focus</p>
                      <p className="mt-1 text-slate-200">{tech.focus}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-400">Proficiency</p>
                      <p className="mt-1">
                        <Stars value={tech.proficiency} />
                      </p>
                    </div>
                  </motion.div>
                </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5" aria-label="Technology pagination">
              {filteredTechs.map((tech, index) => (
                <button
                  key={tech.id}
                  type="button"
                  aria-label={`Show ${tech.name}`}
                  aria-current={index === activeIndex}
                  onClick={() => selectTechnology(index)}
                  className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-6 bg-sky-300" : "w-1.5 bg-slate-500/60 hover:bg-slate-300"}`}
                />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="relative z-20 mt-6 overflow-hidden rounded-2xl border border-slate-100/12 bg-slate-900/45 px-4 py-4 backdrop-blur-md sm:px-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-slate-100">Currently Exploring</h3>
              <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Continuous Growth</span>
            </div>

            <div className="marquee-wrap group overflow-hidden">
              <div className="marquee-track group-hover:[animation-play-state:paused]">
                {[...NOW_EXPLORING, ...NOW_EXPLORING].map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="mr-3 inline-flex rounded-full border border-sky-200/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-100/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      <style jsx>{`
        @keyframes pulseDot {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.9;
          }
          50% {
            transform: scale(1.12);
            opacity: 1;
          }
        }

        @keyframes particleFloat {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.2;
          }
          50% {
            transform: translate3d(0, -6px, 0);
            opacity: 0.8;
          }
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes sheen {
          0% {
            transform: translateX(-50%) translateY(0%);
            opacity: 0.18;
          }
          50% {
            transform: translateX(40%) translateY(-2%);
            opacity: 0.28;
          }
          100% {
            transform: translateX(-50%) translateY(0%);
            opacity: 0.18;
          }
        }

        .pulse-dot {
          animation: pulseDot 2s ease-in-out infinite;
        }

        .subtle-grid {
          background-image: linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
          background-size: 30px 30px;
        }

        .noise-layer {
          background-image: radial-gradient(rgba(255, 255, 255, 0.08) 0.4px, transparent 0.4px);
          background-size: 3px 3px;
        }

        .floating-particle {
          animation: particleFloat 4s ease-in-out infinite;
        }

        .marquee-track {
          display: inline-flex;
          white-space: nowrap;
          min-width: max-content;
          animation: marquee 24s linear infinite;
        }

        .light-sheen {
          background: linear-gradient(110deg, transparent 20%, rgba(255, 255, 255, 0.1) 48%, transparent 75%);
          animation: sheen 9s ease-in-out infinite;
          will-change: transform, opacity;
        }

        @media (prefers-reduced-motion: reduce) {
          .pulse-dot,
          .floating-particle,
          .marquee-track,
          .light-sheen {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
