"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/common/Container";

type Experience = "user" | "admin";

interface Screenshot {
  title: string;
  description: string;
  image: string;
}

const userScreenshots: Screenshot[] = [
  {
    title: "Patient Health Dashboard",
    description:
      "A patient-focused dashboard providing quick access to symptom reporting, consultations, prescriptions, nearby pharmacies, health profile, and the AI symptom checker.",
    image: "/images/projects/swasthya-setu/hs.jpeg",
  },
  {
    title: "AI Health Assistant",
    description:
      "An AI-powered symptom assistant that analyzes reported symptoms, provides an initial health assessment, suggests home-care guidance, and highlights when medical attention may be required.",
    image: "/images/projects/swasthya-setu/ai.jpeg",
  },
  {
    title: "Healthcare Role & Login Portal",
    description:
      "A centralized entry point allowing patients, health workers, doctors, pharmacists, and administrators to access their respective healthcare portals.",
    image: "/images/projects/swasthya-setu/ls.jpeg",
  },
];

const adminScreenshots: Screenshot[] = [
  {
    title: "Admin Analytics Dashboard",
    description:
      "Monitor system-wide healthcare metrics including villages covered, consultations, health workers, pharmacies, patients, AI outbreak predictions, and government health reports.",
    image: "/images/projects/swasthya-setu/aa.jpeg",
  },
  {
    title: "Disease Trends",
    description:
      "Analyze monthly disease patterns across villages and compare disease burden across categories using visual trend and distribution charts.",
    image: "/images/projects/swasthya-setu/dt.jpeg",
  },
  {
    title: "Admin Panel Login",
    description:
      "Secure system administrator access for managing users, registrations, health analytics, disease monitoring, and platform operations.",
    image: "/images/projects/swasthya-setu/al.jpeg",
  },
  {
    title: "Healthcare Administration",
    description:
      "Centralized administrative functionality for managing the SwasthyaSetu rural healthcare network and monitoring healthcare operations.",
    image: "/images/projects/swasthya-setu/r.jpeg",
  },
];

const userFeatures = [
  "Patient dashboard",
  "Symptom reporting",
  "AI symptom checker",
  "AI health assistant",
  "Multilingual support",
  "English, Hindi & Marathi",
  "Voice-first symptom reporting",
  "Offline-first workflow",
  "Offline data synchronization",
  "Doctor consultations",
  "Prescription management",
  "Nearby pharmacy discovery",
  "Health profile",
  "Healthcare history",
];

const adminFeatures = [
  "Admin dashboard",
  "System-wide health analytics",
  "Village monitoring",
  "Disease trend analysis",
  "Disease burden analysis",
  "AI outbreak prediction",
  "Outbreak alerts",
  "User verification",
  "Doctor registration approval",
  "Pharmacy registration approval",
  "Government health reports",
  "Weekly health reports",
  "District data export",
  "Outbreak report generation",
];

const technologies = {
  frontend: ["React", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express"],
  database: ["MongoDB"],
  ai: ["AI Symptom Analysis", "Outbreak Prediction"],
  healthcare: ["Patient Portal", "Doctor Portal", "Pharmacy Portal"],
  other: ["Multilingual Support", "Offline Sync", "Health Analytics"],
};

export function SwasthyaSetuDetails() {
  const prefersReducedMotion = useReducedMotion();
  const [experience, setExperience] = useState<Experience>("user");
  const [currentScreenshot, setCurrentScreenshot] = useState(0);

  const screenshots =
    experience === "user" ? userScreenshots : adminScreenshots;

  const features =
    experience === "user" ? userFeatures : adminFeatures;

  const handleNextScreenshot = () => {
    setCurrentScreenshot(
      (prev) => (prev + 1) % screenshots.length
    );
  };

  const handlePrevScreenshot = () => {
    setCurrentScreenshot(
      (prev) =>
        (prev - 1 + screenshots.length) % screenshots.length
    );
  };

  const handleToggleExperience = (exp: Experience) => {
    setExperience(exp);
    setCurrentScreenshot(0);
  };

  const slideVariants = {
    enter: { opacity: 0, x: 20 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Back Button */}
      <section className="border-b border-border/30 py-3 sm:py-4">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-3.5 py-2 text-sm font-medium text-foreground/80 transition hover:border-foreground/40 hover:bg-card/80 hover:text-foreground"
            >
              <span aria-hidden="true">←</span>
              Back to Projects
            </Link>
          </motion.div>
        </Container>
      </section>

      {/* Hero */}
      <section className="border-b border-border/30 py-10 sm:py-12">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid items-center gap-8 lg:grid-cols-[1fr_260px]"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/50">
                SWASTHYASETU
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Rural Healthcare & AI Health Assistance Platform
              </h1>

              <p className="mt-5 text-base leading-relaxed text-foreground/70 sm:text-lg">
                A digital rural healthcare platform connecting patients,
                health workers, doctors, pharmacies, and administrators
                while providing AI-powered symptom assistance, disease
                monitoring, and healthcare analytics.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
                  FULL-STACK HEALTHCARE WEB APPLICATION
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-border/60 bg-card/30 p-4 sm:h-52 sm:w-52">
<Image
  src="/images/projects/swasta.png"
  alt="SwasthyaSetu logo"
  fill
  className="object-contain p-3"
  sizes="208px"
/>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Project Overview */}
      <section className="border-b border-border/30 py-12 sm:py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">
              Project Overview
            </h2>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground">
                    Problem
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    Rural communities can face difficulties accessing
                    healthcare services, reporting symptoms, finding
                    nearby pharmacies, consulting healthcare professionals,
                    and monitoring disease patterns across villages.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    Solution
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    SwasthyaSetu provides a connected rural healthcare
                    ecosystem where patients can report symptoms and
                    access healthcare services, while administrators
                    monitor villages, disease trends, outbreaks, and
                    system-wide healthcare activity.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border/60 bg-card/40">
                  <Image
                    src="/images/projects/swasthya-setu/hs.jpeg"
                    alt="SwasthyaSetu project overview"
                    fill
                    className="object-contain p-3"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Experience Toggle */}
      <section className="border-b border-border/30 py-10 sm:py-12">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center">
              <div className="inline-flex rounded-lg border border-border/60 bg-card/30 p-1">
                {(["user", "admin"] as const).map((exp) => (
                  <button
                    key={exp}
                    onClick={() => handleToggleExperience(exp)}
                    className={`rounded-md px-5 py-2 text-xs font-medium transition-all duration-300 ${
                      experience === exp
                        ? "bg-foreground text-background shadow-sm"
                        : "text-foreground/60 hover:text-foreground/80"
                    }`}
                  >
                    {exp === "user"
                      ? "User Experience"
                      : "Admin Experience"}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={experience}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-5 text-center"
              >
                {experience === "user" && (
                  <p className="mx-auto max-w-2xl text-xs leading-relaxed text-foreground/70 sm:text-sm">
                    The patient-facing side of SwasthyaSetu helps rural
                    users report symptoms, access consultations and
                    prescriptions, find nearby pharmacies, and receive
                    AI-assisted health guidance.
                  </p>
                )}

                {experience === "admin" && (
                  <p className="mx-auto max-w-2xl text-xs leading-relaxed text-foreground/70 sm:text-sm">
                    The administration side provides centralized
                    monitoring of rural healthcare activity, disease
                    trends, outbreaks, users, registrations, and
                    government health reporting.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      {/* Screenshot Showcase */}
      <section className="border-b border-border/30 py-12 sm:py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mx-auto max-w-4xl">
<div className="relative mx-auto max-w-4xl px-10 sm:px-14">

  {/* Previous Arrow */}
  <button
    onClick={handlePrevScreenshot}
    className="absolute left-0 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-card/80 text-sm text-foreground/70 backdrop-blur-sm transition hover:border-foreground/40 hover:bg-card hover:text-foreground sm:h-10 sm:w-10"
    aria-label="Previous screenshot"
  >
    ←
  </button>

  {/* Screenshot */}
  <div className="relative aspect-video overflow-hidden rounded-xl border border-border/60 bg-card/40">
    <AnimatePresence mode="wait">
      <motion.div
        key={`${experience}-${currentScreenshot}`}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 0.4,
                ease: "easeInOut",
              }
        }
        className="relative h-full w-full"
      >
        <Image
          src={screenshots[currentScreenshot].image}
          alt={screenshots[currentScreenshot].title}
          fill
          className="object-contain p-3 sm:p-4"
          sizes="(max-width: 768px) 100vw, 56vw"
          priority
        />
      </motion.div>
    </AnimatePresence>
  </div>

  {/* Next Arrow */}
  <button
    onClick={handleNextScreenshot}
    className="absolute right-0 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-card/80 text-sm text-foreground/70 backdrop-blur-sm transition hover:border-foreground/40 hover:bg-card hover:text-foreground sm:h-10 sm:w-10"
    aria-label="Next screenshot"
  >
    →
  </button>

</div>

              <div className="mt-6 text-center">
                <h3 className="text-lg font-semibold text-foreground">
                  {screenshots[currentScreenshot].title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-foreground/65 sm:text-sm">
                  {
                    screenshots[currentScreenshot]
                      .description
                  }
                </p>
              </div>
<div className="mt-6 flex items-center justify-center gap-1.5">
  {screenshots.map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentScreenshot(index)}
      aria-label={`Go to screenshot ${index + 1}`}
      className={`rounded-full transition-all ${
        index === currentScreenshot
          ? "h-1.5 w-6 bg-foreground"
          : "h-1.5 w-1.5 bg-foreground/30 hover:bg-foreground/60"
      }`}
    />
  ))}
</div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Workflow */}
      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">
              Workflow
            </h2>

            {experience === "user" && (
              <div className="mt-6 space-y-3">
                {[
                  {
                    step: "1",
                    title: "Patient Access",
                    text: "Access the patient portal and view personal health information.",
                  },
                  {
                    step: "2",
                    title: "Report Symptoms",
                    text: "Describe symptoms through the symptom reporting workflow.",
                  },
                  {
                    step: "3",
                    title: "AI Health Assistance",
                    text: "Receive an AI-assisted initial assessment and healthcare guidance.",
                  },
                  {
                    step: "4",
                    title: "Healthcare Consultation",
                    text: "Connect with healthcare professionals for further consultation and treatment.",
                  },
                  {
                    step: "5",
                    title: "Prescription & Pharmacy",
                    text: "Access prescriptions and find nearby pharmacies for medicines.",
                  },
                ].map((item, index) => (
                  <div key={item.step}>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                          {item.step}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-foreground">
                          {item.title}
                        </h3>

                        <p className="mt-0.5 text-xs text-foreground/60">
                          {item.text}
                        </p>
                      </div>
                    </div>

                    {index < 4 && (
                      <div className="ml-4 hidden h-2 border-l border-border/30 sm:block" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {experience === "admin" && (
              <div className="mt-6 space-y-3">
                {[
                  {
                    step: "1",
                    title: "System Dashboard",
                    text: "Monitor villages, consultations, healthcare workers, pharmacies, and patients.",
                  },
                  {
                    step: "2",
                    title: "Health Analytics",
                    text: "Analyze system-wide healthcare activity and village-level metrics.",
                  },
                  {
                    step: "3",
                    title: "Disease Monitoring",
                    text: "Track disease trends and disease burden across healthcare categories.",
                  },
                  {
                    step: "4",
                    title: "Outbreak Detection",
                    text: "Use AI-powered outbreak predictions and monitor potential health risks.",
                  },
                  {
                    step: "5",
                    title: "Health Reporting",
                    text: "Generate weekly, district, and outbreak-related reports for authorities.",
                  },
                ].map((item, index) => (
                  <div key={item.step}>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                          {item.step}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-foreground">
                          {item.title}
                        </h3>

                        <p className="mt-0.5 text-xs text-foreground/60">
                          {item.text}
                        </p>
                      </div>
                    </div>

                    {index < 4 && (
                      <div className="ml-4 hidden h-2 border-l border-border/30 sm:block" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </Container>
      </section>

      {/* Features */}
      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">
              Key Features
            </h2>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-lg border border-border/60 bg-card/30 px-3 py-2"
                >
                  <p className="text-xs text-foreground/80">
                    • {feature}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Technology Stack */}
      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">
              Technology Stack
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                  Frontend
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.frontend.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                  Backend
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.backend.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                  Database
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.database.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                  AI / Intelligence
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.ai.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                  Healthcare
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.healthcare.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                  Other
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.other.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Bottom Navigation */}
      <section className="py-10 sm:py-12">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-3.5 py-2 text-sm font-medium text-foreground/80 transition hover:border-foreground/40 hover:bg-card/80 hover:text-foreground"
            >
              <span aria-hidden="true">←</span>
              Back to Projects
            </Link>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}