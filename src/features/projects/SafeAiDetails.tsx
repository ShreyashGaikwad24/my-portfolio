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
    title: "Executive Safety Dashboard",
    description:
      "A real-time command dashboard providing an overview of plant safety, critical risk indicators, active workers, permits, open incidents, AI recommendations, recent alerts, and overall plant health.",
    image: "/images/projects/safe-ai/sdb.png",
  },
  {
    title: "Digital Twin",
    description:
      "A real-time digital representation of the industrial plant showing zones, workers, sensors, risk levels, active alerts, plant health, and live operational conditions.",
    image: "/images/projects/safe-ai/udt.png",
  },
  {
    title: "AI Situation Room",
    description:
      "AI-powered risk exploration that combines plant data, sensor readings, historical incidents, risk contributors, pattern matching, explanations, forecasts, and recommended safety actions.",
    image: "/images/projects/safe-ai/ast.png",
  },
  {
    title: "Decision Simulation",
    description:
      "A what-if analysis environment that allows safety teams to simulate operational changes and compare predicted risk, incident probability, affected workers, downtime, and potential financial loss.",
    image: "/images/projects/safe-ai/ds.png",
  },
  {
    title: "Emergency Mode",
    description:
      "A critical incident response interface providing a live emergency map, incident details, impact assessment, evacuation status, sensor readings, emergency timeline, response actions, emergency contacts, and time-to-critical-impact monitoring.",
    image: "/images/projects/safe-ai/sd.png",
  },
];

const adminScreenshots: Screenshot[] = [
  {
    title: "Admin Executive Dashboard",
    description:
      "A centralized administration dashboard for monitoring incidents, active alerts, permits, users, AI analyses, generated reports, system health, recent activity, and overall platform performance.",
    image: "/images/projects/safe-ai/admind.png",
  },
  {
    title: "Analytics & Insights",
    description:
      "System-wide safety analytics covering incident trends, severity distribution, risk scores, incident locations, response times, permit analytics, AI insights, and operational data summaries.",
    image: "/images/projects/safe-ai/adar.png",
  },
  {
    title: "Incident & Alert Management",
    description:
      "A centralized incident management interface for monitoring, triaging, assigning, tracking, and resolving safety incidents and alerts based on severity, source, location, and status.",
    image: "/images/projects/safe-ai/ainm.png",
  },
  {
    title: "User Management",
    description:
      "Administrative user management with user records, roles, departments, account status, activity, MFA status, filtering, registration monitoring, and administrative actions.",
    image: "/images/projects/safe-ai/adum.png",
  },
];

const userFeatures = [
  "Real-time executive safety dashboard",
  "Critical Risk Index (CRI)",
  "Predictive Risk Index (PRI)",
  "Exposure Risk Index (ERI)",
  "Overall plant health monitoring",
  "Digital plant twin",
  "Zone-based risk visualization",
  "Live sensor monitoring",
  "AI risk analysis",
  "AI pattern matching",
  "Historical incident comparison",
  "AI risk explanation",
  "AI recommended actions",
  "Risk forecasting",
  "What-if decision simulation",
  "Risk reduction analysis",
  "Emergency response mode",
  "Live emergency map",
  "Evacuation status monitoring",
  "Emergency response actions",
];

const adminFeatures = [
  "Executive administration dashboard",
  "Platform-wide incident monitoring",
  "Active alert monitoring",
  "Permit monitoring",
  "User management",
  "Role-based access management",
  "Incident management",
  "Incident severity tracking",
  "Incident status management",
  "Incident assignment",
  "Analytics & insights",
  "Risk trend analysis",
  "Incident trend analysis",
  "AI insights monitoring",
  "Response time analytics",
  "Permit analytics",
  "System health monitoring",
  "Reports and data summaries",
  "Recent activity monitoring",
  "Platform administration",
];

const technologies = {
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "REST APIs"],
  database: ["MongoDB"],
  ai: ["AI Risk Analysis", "Risk Prediction", "AI Recommendations"],
  visualization: ["Digital Twin", "Risk Heatmaps", "Data Visualization"],
  security: ["Role-Based Access", "Authentication", "MFA"],
};

export function SafeAiDetails() {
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
    enter: {
      opacity: 0,
      x: 20,
    },
    center: {
      opacity: 1,
      x: 0,
    },
    exit: {
      opacity: 0,
      x: -20,
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Back */}
      <section className="border-b border-border/30 py-3 sm:py-4">
        <Container>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-3.5 py-2 text-sm font-medium text-foreground/80 transition hover:border-foreground/40 hover:bg-card/80 hover:text-foreground"
          >
            <span aria-hidden="true">←</span>
            Back to Projects
          </Link>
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
                SAFE-AI
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Smart AI-Powered Industrial Safety & Emergency Management System
              </h1>

              <p className="mt-5 text-base leading-relaxed text-foreground/70 sm:text-lg">
                An intelligent industrial safety platform that combines
                real-time monitoring, digital twin visualization, AI-powered
                risk analysis, decision simulation, incident management,
                and emergency response into one unified system.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
                  AI-POWERED INDUSTRIAL SAFETY PLATFORM
                </span>

                <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
                  REAL-TIME RISK INTELLIGENCE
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
                  src="/images/projects/safe-ai.png"
                  alt="SAFE-AI logo"
                  fill
                  className="object-contain p-3"
                  sizes="208px"
                />
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Overview */}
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

              <div className="space-y-5">

                <div>
                  <h3 className="font-semibold text-foreground">
                    Problem
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    Industrial environments generate large amounts of
                    operational and safety data through sensors, incidents,
                    permits, workers, and equipment. Traditional monitoring
                    makes it difficult to understand risk in real time,
                    predict dangerous situations, and coordinate emergency
                    response quickly.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    Solution
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    SAFE-AI combines real-time plant monitoring, digital twin
                    visualization, AI risk intelligence, what-if simulation,
                    incident management, analytics, and emergency response
                    tools into a centralized safety platform.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    Core Idea
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    Instead of simply displaying safety data, SAFE-AI helps
                    safety teams understand what is happening, why the risk
                    exists, what could happen next, and what actions can
                    reduce the risk.
                  </p>
                </div>

              </div>

              <div className="flex items-center justify-center">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/60 bg-card/40">
                  <Image
                    src="/images/projects/safe-ai/sdb.png"
                    alt="SAFE-AI Executive Dashboard"
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

            </div>
          </motion.div>
        </Container>
      </section>

      {/* User / Admin Toggle */}
      <section className="border-b border-border/30 py-10 sm:py-12">
        <Container>
          <div className="flex items-center justify-center">

            <div className="inline-flex rounded-lg border border-border/60 bg-card/30 p-1">

              <button
                onClick={() => handleToggleExperience("user")}
                className={`rounded-md px-5 py-2 text-xs font-medium transition-all duration-300 ${
                  experience === "user"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground/60 hover:text-foreground/80"
                }`}
              >
                Safety Operations
              </button>

              <button
                onClick={() => handleToggleExperience("admin")}
                className={`rounded-md px-5 py-2 text-xs font-medium transition-all duration-300 ${
                  experience === "admin"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground/60 hover:text-foreground/80"
                }`}
              >
                Administration
              </button>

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

              {experience === "user" ? (
                <p className="mx-auto max-w-2xl text-xs leading-relaxed text-foreground/70 sm:text-sm">
                  The safety operations side provides real-time visibility
                  into plant conditions, AI risk intelligence, digital twin
                  visualization, decision simulation, and emergency response.
                </p>
              ) : (
                <p className="mx-auto max-w-2xl text-xs leading-relaxed text-foreground/70 sm:text-sm">
                  The administration side provides centralized monitoring
                  of users, incidents, alerts, analytics, permits, reports,
                  system activity, and platform operations.
                </p>
              )}

            </motion.div>

          </AnimatePresence>
        </Container>
      </section>

      {/* Screenshots */}
      <section className="border-b border-border/30 py-12 sm:py-16">
        <Container>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="mx-auto max-w-6xl">

<div className="relative mx-auto max-w-6xl px-10 sm:px-14">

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
          className="object-contain p-1 sm:p-2"
          sizes="(max-width: 768px) 100vw, 75vw"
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

                <p className="mx-auto mt-2 max-w-3xl text-xs leading-relaxed text-foreground/65 sm:text-sm">
                  {screenshots[currentScreenshot].description}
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

            {experience === "user" ? (
              <div className="mt-6 space-y-3">

                {[
                  {
                    step: "1",
                    title: "Monitor",
                    text: "Collect and visualize plant conditions, workers, sensors, permits, and operational safety data.",
                  },
                  {
                    step: "2",
                    title: "Understand Risk",
                    text: "Use AI-powered risk analysis, risk contributors, historical patterns, and real-time sensor data to identify dangerous situations.",
                  },
                  {
                    step: "3",
                    title: "Predict",
                    text: "Forecast potential incidents and understand how current conditions may develop over time.",
                  },
                  {
                    step: "4",
                    title: "Simulate",
                    text: "Test operational changes using what-if analysis and compare predicted outcomes before taking action.",
                  },
                  {
                    step: "5",
                    title: "Respond",
                    text: "Activate emergency response workflows, monitor evacuation, coordinate teams, and track critical incidents.",
                  },
                ].map((item, index) => (
                  <div key={item.step}>

                    <div className="flex items-start gap-3">

                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                        {item.step}
                      </span>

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
            ) : (
              <div className="mt-6 space-y-3">

                {[
                  {
                    step: "1",
                    title: "Platform Monitoring",
                    text: "Monitor incidents, alerts, permits, users, AI analyses, and overall system activity.",
                  },
                  {
                    step: "2",
                    title: "Incident Management",
                    text: "Review, assign, prioritize, track, and resolve safety incidents.",
                  },
                  {
                    step: "3",
                    title: "Analytics",
                    text: "Analyze incident trends, risk scores, severity, response times, locations, and system performance.",
                  },
                  {
                    step: "4",
                    title: "User Administration",
                    text: "Manage users, roles, departments, account status, access, and security information.",
                  },
                  {
                    step: "5",
                    title: "Reporting & Oversight",
                    text: "Use reports, insights, system health, and activity monitoring to support platform-wide safety operations.",
                  },
                ].map((item, index) => (
                  <div key={item.step}>

                    <div className="flex items-start gap-3">

                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                        {item.step}
                      </span>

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
            whileInView={{ opacity: 1, y: 0 }}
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

      {/* Technology */}
      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h2 className="text-xl font-semibold text-foreground">
              Technology Stack
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-3">

              {Object.entries(technologies).map(
                ([category, items]) => (
                  <div key={category}>

                    <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                      {category}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-2">

                      {items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                  </div>
                )
              )}

            </div>

          </motion.div>

        </Container>
      </section>

      {/* Bottom */}
      <section className="py-10 sm:py-12">
        <Container>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-3.5 py-2 text-sm font-medium text-foreground/80 transition hover:border-foreground/40 hover:bg-card/80 hover:text-foreground"
          >
            <span aria-hidden="true">←</span>
            Back to Projects
          </Link>

        </Container>
      </section>

    </div>
  );
}