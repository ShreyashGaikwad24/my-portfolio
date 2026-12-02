"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

const certificates = [
  {
    title: "AI Tools Workshop",
    issuer: "be10x",
    year: "2026",
    image: "/certificates/images/ai-tools.jpg",
    pdf: "/certificates/pdfs/ai-tools.pdf",
    description:
      "Hands-on workshop covering AI productivity tools, ChatGPT workflows, automation techniques, and modern AI-assisted work practices.",
    skills: ["AI Tools", "ChatGPT", "Automation", "Productivity"],
  },
  {
    title: "Generative AI",
    issuer: "Google",
    year: "2026",
    image: "/certificates/images/gen-ai.jpg",
    pdf: "/certificates/pdfs/gen-ai.pdf",
    description:
      "Developed practical knowledge of Generative AI, prompt engineering, Large Language Models, and responsible AI practices.",
    skills: ["Generative AI", "Prompt Engineering", "LLMs", "Google AI"],
  },
  {
    title: "SQL + Python",
    issuer: "Coding Ninjas",
    year: "2025",
    image: "/certificates/images/sql-python.jpg",
    pdf: "/certificates/pdfs/sql-python.pdf",
    description:
      "Completed interview preparation covering SQL querying, Python programming, data manipulation, and logical problem solving.",
    skills: ["SQL", "Python", "Problem Solving", "Interview Prep"],
  },
  {
    title: "International UAI Hackathon",
    issuer: "Universal AI",
    year: "2026",
    image: "/certificates/images/uai-hackathon.jpg",
    pdf: "/certificates/pdfs/uai-hackathon.pdf",
    description:
      "Participated in an international AI hackathon focused on innovative AI-powered solutions, teamwork, and rapid product development.",
    skills: ["Hackathon", "Artificial Intelligence", "Innovation", "Teamwork"],
  },
  {
    title: "VishwaNova National Level Hackathon",
    issuer: "VishwaNova",
    year: "2026",
    image: "/certificates/images/vishwanova.jpg",
    pdf: "/certificates/pdfs/vishwanova.pdf",
    description:
      "Participated in a national-level AI hackathon, collaborating on real-world AI solutions and practical software engineering challenges.",
    skills: ["AI", "Hackathon", "Software Engineering", "Innovation"],
  },
] as const;

type CertificatePosition = {
  x: string;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
};

function getCertificatePosition(index: number, activeIndex: number, totalItems: number): CertificatePosition {
  if (totalItems <= 1) {
    return { x: "0%", y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 10 };
  }

  const rawOffset = (index - activeIndex + totalItems) % totalItems;
  const offset = rawOffset > totalItems / 2 ? rawOffset - totalItems : rawOffset;

  if (totalItems === 2) {
    const isActive = offset === 0;
    return {
      x: isActive ? "-52%" : "52%",
      y: 10,
      scale: isActive ? 1 : 0.92,
      rotate: isActive ? 0 : 2,
      opacity: 1,
      zIndex: isActive ? 10 : 8,
    };
  }

  const visibleOffset = Math.max(-2, Math.min(2, offset));
  return {
    x: `${visibleOffset * 78}%`,
    y: visibleOffset === 0 ? 0 : Math.abs(visibleOffset) === 1 ? 28 : 52,
    scale: visibleOffset === 0 ? 1 : Math.abs(visibleOffset) === 1 ? 0.9 : 0.8,
    rotate: visibleOffset === 0 ? 0 : visibleOffset < 0 ? -4 : 4,
    opacity: Math.abs(offset) <= 2 ? (visibleOffset === 0 ? 1 : Math.abs(visibleOffset) === 1 ? 0.76 : 0.48) : 0,
    zIndex: visibleOffset === 0 ? 10 : 6 - Math.abs(visibleOffset),
  };
}

export function CertificatesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openModal = (index: number) => setActiveIndex(index);
  const closeModal = () => setActiveIndex(null);
  const next = () => setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % certificates.length));
  const previous = () => setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + certificates.length) % certificates.length));
  const moveCarousel = (direction: 1 | -1) => {
    setCarouselIndex((current) => (current + direction + certificates.length) % certificates.length);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  const active = activeIndex !== null ? certificates[activeIndex] : null;

  return (
    <section id="certificates" className="scroll-mt-24 pt-0 pb-24 sm:pt-4 sm:pb-28">
      <Container>
        <SectionHeading
          eyebrow="Certificates"
          title="Continuous learning, validated with credentials."
          description="A curated gallery of certifications and hackathon milestones that reflect practical progress in AI and software engineering."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/30 px-2 py-6 shadow-sm sm:px-10 sm:py-8"
        >
          <button
            type="button"
            aria-label="Previous certificate"
            onClick={() => moveCarousel(-1)}
            className="absolute left-2 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-lg text-foreground/70 transition hover:border-foreground/40 hover:text-foreground sm:left-4"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next certificate"
            onClick={() => moveCarousel(1)}
            className="absolute right-2 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-lg text-foreground/70 transition hover:border-foreground/40 hover:text-foreground sm:right-4"
          >
            <ChevronRight size={18} />
          </button>

          <div
            className="relative mx-auto h-130 w-full max-w-5xl touch-pan-y overflow-hidden"
            role="region"
            aria-label="Certificates carousel"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") moveCarousel(-1);
              if (event.key === "ArrowRight") moveCarousel(1);
            }}
          >
          {certificates.map((certificate, index) => {
            const position = getCertificatePosition(index, carouselIndex, certificates.length);

            return (
            <motion.article
              key={certificate.title}
              initial={false}
              animate={{
                x: position.x,
                y: position.y,
                scale: position.scale,
                rotate: position.rotate,
                opacity: position.opacity,
                zIndex: position.zIndex,
              }}
              transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 275, damping: 29 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 48 || Math.abs(info.velocity.x) > 360) {
                  moveCarousel(info.offset.x < 0 ? 1 : -1);
                }
              }}
              whileHover={{ y: -7, rotateX: 2, rotateY: -2 }}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => openModal(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openModal(index);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group absolute left-1/2 top-0 h-115 w-[min(82vw,520px)] -translate-x-1/2 cursor-pointer rounded-2xl border bg-card p-4 shadow-sm transition-all duration-300 sm:h-122 ${
                index === carouselIndex
                  ? "border-foreground/30 shadow-[0_24px_75px_rgba(0,0,0,0.34)]"
                  : "border-border/80 hover:border-foreground/35 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
              }`}
            >
              <div className="overflow-hidden rounded-xl border border-border/70 bg-background">
                <motion.div whileHover={{ scale: 1.04 }} transition={{ duration: 0.4, ease: "easeOut" }} className="relative aspect-16/10">
                  <Image src={certificate.image} alt={certificate.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                </motion.div>
              </div>

              <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-foreground/50">{certificate.year}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{certificate.title}</h3>
              <p className="mt-1 text-sm text-foreground/65">Issued by {certificate.issuer}</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/60">{certificate.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {certificate.skills.map((skill) => (
                  <span key={`${certificate.title}-${skill}`} className="rounded-md border border-border/70 bg-secondary px-2.5 py-1 text-xs text-foreground/80">
                    {skill}
                  </span>
                ))}
              </div>

              <motion.button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  openModal(index);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                className="mt-5 inline-flex items-center rounded-md border border-border bg-foreground px-3 py-2 text-xs font-medium text-background shadow-sm transition-shadow hover:shadow-md"
              >
                View Certificate
              </motion.button>
            </motion.article>
            );
          })}
          </div>

          <div className="relative z-30 mt-2 flex items-center justify-center gap-2" aria-label="Certificate pagination">
            {certificates.map((certificate, index) => (
              <button
                key={certificate.title}
                type="button"
                aria-label={`Show ${certificate.title}`}
                aria-current={index === carouselIndex}
                onClick={() => setCarouselIndex(index)}
                className={`h-1.5 rounded-full transition-all ${index === carouselIndex ? "w-7 bg-foreground" : "w-1.5 bg-foreground/30 hover:bg-foreground/60"}`}
              />
            ))}
          </div>
        </motion.div>

        <AnimatePresence>
          {active ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-70 flex items-center justify-center bg-black/70 p-4 backdrop-blur-lg"
              onClick={closeModal}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
                onClick={(event) => event.stopPropagation()}
                className="relative w-full max-w-5xl rounded-2xl border border-border/80 bg-card p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:p-6"
              >
                <button
                  type="button"
                  aria-label="Close certificate modal"
                  onClick={closeModal}
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground/80 transition-colors hover:text-foreground"
                >
                  <X size={16} />
                </button>

                <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
                  <div className="overflow-hidden rounded-xl border border-border/70 bg-background">
                    <div className="relative aspect-16/10 w-full">
                      <Image src={active.image} alt={active.title} fill className="object-contain bg-black/20" sizes="(max-width: 1024px) 100vw, 60vw" />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <p className="text-xs uppercase tracking-[0.16em] text-foreground/50">{active.year}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{active.title}</h3>
                    <p className="mt-1 text-sm text-foreground/65">Issued by {active.issuer}</p>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/60">{active.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {active.skills.map((skill) => (
                        <span key={`${active.title}-${skill}`} className="rounded-md border border-border/70 bg-secondary px-2.5 py-1 text-xs text-foreground/80">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      <button
                        type="button"
                        onClick={previous}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <ChevronLeft size={14} />
                        Previous
                      </button>

                      <button
                        type="button"
                        onClick={next}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        Next
                        <ChevronRight size={14} />
                      </button>

                      <a
                        href={active.pdf}
                        download
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-foreground px-3 py-2 text-xs font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <Download size={14} />
                        Download PDF
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Container>
    </section>
  );
}
