"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

const projects = [
  {
    title: "DKD Fruits",
    slug: "dkd-fruits",
    imageSrc: "/images/projects/dkdLogo.jpeg",
    description:
      "A digital ordering and inventory workflow for fresh produce distribution with fast catalog management.",
    tech: ["Next.js", "TypeScript", "Node.js"],
  },
  {
    title: "ArthaVerse",
    slug: "arthaverse",
    imageSrc: "/images/projects/arthaverse.png",
    description:
      "A modern finance insights platform designed to simplify planning, tracking, and decision-making.",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "SwasthaSetu",
    slug: "swasthya-setu",
    imageSrc: "/images/projects/swasta.png",
    description:
      "A healthcare coordination concept focused on accessible appointment workflows and patient engagement.",
    tech: ["Next.js", "MySQL", "Tailwind CSS"],
  },
  {
    title: "CargoLoop",
    slug: "cargoloop",
    imageSrc: "/images/projects/cargo.png",
    description:
      "A logistics visibility dashboard for shipment lifecycle tracking, operations analytics, and route updates.",
    tech: ["TypeScript", "Node.js", "Docker"],
  },
  {
    title: "S.A.F.E.",
    slug: "safe-ai",
    imageSrc: "/images/projects/safe-ai.png",
    description:
      "A safety-first incident response prototype with structured workflows and real-time alert orchestration.",
    tech: ["React", "Python", "AI"],
  },
] as const;

type StackPosition = {
  x: string;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
};

function getStackPosition(
  index: number,
  activeIndex: number,
  totalItems: number
): StackPosition {
  if (totalItems <= 1) {
    return {
      x: "0%",
      y: 0,
      scale: 1,
      rotate: 0,
      opacity: 1,
      zIndex: 10,
    };
  }

  const rawOffset = (index - activeIndex + totalItems) % totalItems;
  const offset =
    rawOffset > totalItems / 2 ? rawOffset - totalItems : rawOffset;

  if (totalItems === 2) {
    const isActive = offset === 0;

    return {
      x: isActive ? "-52%" : "52%",
      y: 10,
      scale: isActive ? 1 : 0.92,
      rotate: isActive ? 0 : 1.5,
      opacity: 1,
      zIndex: isActive ? 10 : 8,
    };
  }

  if (totalItems === 3) {
    return {
      x: `${offset * 86}%`,
      y: offset === 0 ? 0 : 30,
      scale: offset === 0 ? 1 : 0.88,
      rotate:
        offset === 0
          ? 0
          : offset < 0
            ? -3
            : 3,
      opacity: offset === 0 ? 1 : 0.78,
      zIndex: offset === 0 ? 10 : 8,
    };
  }

  if (totalItems === 4) {
    return {
      x:
        offset === 0
          ? "0%"
          : offset < 0
            ? "-88%"
            : offset === 1
              ? "88%"
              : "142%",
      y:
        offset === 0
          ? 0
          : Math.abs(offset) === 1
            ? 24
            : 44,
      scale:
        offset === 0
          ? 1
          : Math.abs(offset) === 1
            ? 0.88
            : 0.78,
      rotate:
        offset === 0
          ? 0
          : offset < 0
            ? -4
            : 4,
      opacity:
        offset === 0
          ? 1
          : Math.abs(offset) === 1
            ? 0.76
            : 0.5,
      zIndex:
        offset === 0
          ? 10
          : 7 - Math.abs(offset),
    };
  }

  const visibleOffset = Math.max(-2, Math.min(2, offset));

  return {
    x: `${visibleOffset * 78}%`,
    y:
      visibleOffset === 0
        ? 0
        : Math.abs(visibleOffset) === 1
          ? 28
          : 54,
    scale:
      visibleOffset === 0
        ? 1
        : Math.abs(visibleOffset) === 1
          ? 0.88
          : 0.76,
    rotate:
      visibleOffset === 0
        ? 0
        : visibleOffset < 0
          ? -5
          : 5,
    opacity:
      Math.abs(offset) <= 2
        ? visibleOffset === 0
          ? 1
          : Math.abs(visibleOffset) === 2
            ? 0.5
            : 0.78
        : 0,
    zIndex:
      visibleOffset === 0
        ? 10
        : 5 - Math.abs(visibleOffset),
  };
}

function ProjectImage({
  src,
  alt,
  contain = true,
}: {
  src: string;
  alt: string;
  contain?: boolean;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg border border-border/60 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),rgba(15,23,42,0.96)_72%)]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 82vw, 420px"
        className={`${
          contain
            ? "object-contain p-4 sm:p-5"
            : "object-cover"
        } relative z-10 transition-[filter,transform] duration-500 group-hover:scale-[1.02] group-hover:brightness-110`}
      />

      <span className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(2,6,23,0.28)_100%)]" />
    </div>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const moveStack = (direction: 1 | -1) => {
    setActiveIndex(
      (current) =>
        (current + direction + projects.length) %
        projects.length
    );
  };

  return (
    <section
      id="projects"
      className="scroll-mt-24 pt-4 pb-24 sm:pt-8 sm:pb-28"

    >
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Featured builds crafted for impact."
          description="A selection of product-focused engineering work spanning commerce, healthcare, finance, logistics, and safety systems."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/30 px-2 py-6 shadow-sm sm:px-10 sm:py-8"
        >
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => moveStack(-1)}
            className="absolute left-2 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-lg text-foreground/70 transition hover:border-foreground/40 hover:text-foreground sm:left-4"
          >
            &#8592;
          </button>

          <button
            type="button"
            aria-label="Next project"
            onClick={() => moveStack(1)}
            className="absolute right-2 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-lg text-foreground/70 transition hover:border-foreground/40 hover:text-foreground sm:right-4"
          >
            &#8594;
          </button>

          <div
            className="relative mx-auto h-122.5 w-full max-w-5xl touch-pan-y sm:h-130"
            role="region"
            aria-label="Featured projects carousel"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                moveStack(-1);
              }

              if (event.key === "ArrowRight") {
                moveStack(1);
              }
            }}
          >
            {projects.map((project, index) => {
              const position = getStackPosition(
                index,
                activeIndex,
                projects.length
              );

              return (
                <motion.article
                  key={project.title}
                  initial={false}
                  animate={position}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 275,
                          damping: 29,
                        }
                  }
                  drag="x"
                  dragConstraints={{
                    left: 0,
                    right: 0,
                  }}
                  dragElastic={0.16}
                  onDragEnd={(_, info) => {
                    if (
                      Math.abs(info.offset.x) > 48 ||
                      Math.abs(info.velocity.x) > 360
                    ) {
                      moveStack(
                        info.offset.x < 0 ? 1 : -1
                      );
                    }
                  }}
                  onClick={() => setActiveIndex(index)}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -6,
                          scale:
                            position.scale + 0.015,
                        }
                  }
                  style={{
                    transformStyle: "preserve-3d",
                    willChange:
                      "transform, opacity",
                  }}
                  className={`group absolute left-1/2 top-0 flex h-115 w-[min(82vw,420px)] -translate-x-1/2 flex-col rounded-2xl border bg-card p-4 shadow-sm transition-[border-color,box-shadow] duration-300 sm:h-122 ${
                    index === activeIndex
                      ? "border-foreground/25 shadow-[0_24px_80px_rgba(0,0,0,0.32)]"
                      : "border-border/80 hover:border-foreground/20 hover:shadow-lg"
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-border/70 bg-background">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{
                        duration: 0.4,
                        ease: "easeOut",
                      }}
                      className="aspect-16/10 w-full bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01))] p-4"
                    >
                      <ProjectImage
                        src={project.imageSrc}
                        alt={`${project.title} project visual`}
                        contain={
                          project.title !==
                            "CargoLoop" &&
                          project.title !==
                            "ArthaVerse"
                        }
                      />
                    </motion.div>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={`${project.title}-${tech}`}
                        className="rounded-md border border-border/70 bg-secondary px-2.5 py-1 text-xs text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex justify-center pt-4">
                    <a
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center justify-center rounded-md border border-border bg-card/60 px-3.5 py-2 text-xs font-medium text-foreground/70 transition hover:border-foreground/40 hover:bg-card/80 hover:text-foreground"
                    >
                      View Details
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div
            className="relative z-30 mt-2 flex items-center justify-center gap-2"
            aria-label="Project pagination"
          >
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                aria-label={`Show ${project.title}`}
                aria-current={
                  index === activeIndex
                }
                onClick={() =>
                  setActiveIndex(index)
                }
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-7 bg-foreground"
                    : "w-1.5 bg-foreground/30 hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}