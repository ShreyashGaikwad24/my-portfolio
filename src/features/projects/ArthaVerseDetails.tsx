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
    title: "Business Financial Dashboard",
    description:
      "Monitor overall business financial health through revenue, expenses, cash flow, risk analysis, profitability, projections, industry benchmarks, and AI-powered insights.",
    image: "/images/projects/arthaverse/Adb.png",
  },
  {
    title: "AI-Powered Growth Analysis",
    description:
      "Analyze financial inputs, simulate growth and investment scenarios, compare business performance with market trends, and receive AI-generated recommendations for business growth.",
    image: "/images/projects/arthaverse/Growth.png",
  },
  {
    title: "Credit & Loan Management",
    description:
      "Monitor credit health, utilization, outstanding loans, interest rates, upcoming payments, credit history, and available financial actions from one dashboard.",
    image: "/images/projects/arthaverse/credit.png",
  },
];

const adminScreenshots: Screenshot[] = [
  {
    title: "Admin Dashboard",
    description:
      "Monitor platform-wide users, businesses, revenue, AI analyses, credit applications, subscriptions, recent activity, and overall system health.",
    image: "/images/projects/arthaverse/admindb.png",
  },
  {
    title: "User Management",
    description:
      "Manage and monitor platform users, their businesses, subscription plans, account status, AI analysis activity, revenue, and user records.",
    image: "/images/projects/arthaverse/auser.png",
  },
  {
    title: "Main Management",
    description:
      "Manage core ArthaVerse platform components including business health rules, AI models, growth scenarios, credit products, financial categories, subscriptions, notifications, feature flags, and system configurations.",
    image: "/images/projects/arthaverse/mm.png",
  },
  {
    title: "Transaction Management & Analytics",
    description:
      "Monitor platform-wide transactions with filtering, status tracking, transaction summaries, payment analysis, refunds, trends, requests, and transaction insights.",
    image: "/images/projects/arthaverse/arep.png",
  },
];

const userFeatures = [
  "Business financial dashboard",
  "Financial health scoring",
  "Risk assessment",
  "Revenue & expense analysis",
  "Cash balance monitoring",
  "Net profit tracking",
  "Cash runway tracking",
  "Revenue target progress",
  "Cash projections",
  "AI business health prediction",
  "What-if business simulator",
  "Industry benchmark comparison",
  "Transaction intelligence",
  "Growth scenario simulation",
  "AI growth recommendations",
  "Credit health monitoring",
  "Credit utilization analysis",
  "Credit score history",
  "Loan management",
  "Upcoming payment tracking",
];

const adminFeatures = [
  "Platform dashboard",
  "User management",
  "Business monitoring",
  "AI analysis monitoring",
  "Credit application monitoring",
  "Subscription monitoring",
  "Business health rules",
  "AI model management",
  "Growth scenario management",
  "Credit product management",
  "Financial category management",
  "Plans & subscriptions",
  "Notification management",
  "Feature flag management",
  "Transaction management",
  "Refund monitoring",
  "Transaction analytics",
  "Reports",
  "Audit/activity monitoring",
  "System configuration",
];

const technologies = {
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express"],
  database: ["MongoDB"],
  ai: ["AI Recommendations", "Business Analytics"],
  authentication: ["JWT Authentication"],
  other: ["Reports", "Feature Flags"],
};

export function ArthaVerseDetails() {
  const prefersReducedMotion = useReducedMotion();
  const [experience, setExperience] = useState<Experience>("user");
  const [currentScreenshot, setCurrentScreenshot] = useState(0);

  const screenshots = experience === "user" ? userScreenshots : adminScreenshots;
  const features = experience === "user" ? userFeatures : adminFeatures;

  const handleNextScreenshot = () => {
    setCurrentScreenshot((prev) => (prev + 1) % screenshots.length);
  };

  const handlePrevScreenshot = () => {
    setCurrentScreenshot((prev) => (prev - 1 + screenshots.length) % screenshots.length);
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
                ARTHAVERSE
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                AI-Powered Financial Intelligence &amp; Business Management Platform
              </h1>

              <p className="mt-5 text-base leading-relaxed text-foreground/70 sm:text-lg">
                A unified platform helping businesses understand their financial health, manage credit, analyze growth opportunities, and make data-driven decisions using AI.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
                  AI-POWERED FULL-STACK WEB APPLICATION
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
                  src="/images/projects/arthaverse.png"
                  alt="ArthaVerse logo"
                  fill
                  className="object-contain p-3"
                  sizes="208px"
                />
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="border-b border-border/30 py-12 sm:py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">Project Overview</h2>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground">Problem</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    Businesses often have financial information spread across different areas such as revenue, expenses, credit, transactions, and growth planning, making it difficult to understand their overall financial health and make informed decisions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Solution</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    ArthaVerse brings financial monitoring, credit management, AI-powered business analysis, growth planning, and administrative management into a single platform.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border/60 bg-card/40">
                  <Image
                    src="/images/projects/arthaverse/Adb.png"
                    alt="ArthaVerse project overview"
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
                    {exp === "user" ? "User Experience" : "Admin Experience"}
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
                    The business owner side of ArthaVerse helps users monitor their financial health, analyze business growth opportunities, receive AI-powered recommendations, and manage credit and loans from one platform.
                  </p>
                )}
                {experience === "admin" && (
                  <p className="mx-auto max-w-2xl text-xs leading-relaxed text-foreground/70 sm:text-sm">
                    The administration side provides centralized control over users, businesses, AI analysis, platform configuration, transactions, and system activity.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      <section className="border-b border-border/30 py-12 sm:py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mx-auto max-w-4xl">
<div className="relative mx-auto max-w-5xl px-10 sm:px-14">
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
            : { duration: 0.4, ease: "easeInOut" }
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
                <h3 className="text-lg font-semibold text-foreground">{screenshots[currentScreenshot].title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/65 sm:text-sm">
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

      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">Workflow</h2>

            {experience === "user" && (
              <div className="mt-6 space-y-3">
                {[
                  { step: "1", title: "Financial Dashboard", text: "Monitor business financial health, revenue, expenses, liquidity, and risk." },
                  { step: "2", title: "Financial Analysis", text: "Analyze business performance and understand financial health indicators." },
                  { step: "3", title: "Growth Analysis", text: "Simulate growth scenarios and compare projected performance with market trends." },
                  { step: "4", title: "AI Recommendations", text: "Receive AI-powered recommendations based on financial and growth inputs." },
                  { step: "5", title: "Credit Management", text: "Monitor credit health, loans, utilization, payments, and available financial actions." },
                ].map((item, index) => (
                  <div key={item.step}>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                          {item.step}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
                        <p className="mt-0.5 text-xs text-foreground/60">{item.text}</p>
                      </div>
                    </div>
                    {index < 4 && <div className="ml-4 hidden h-2 border-l border-border/30 sm:block" />}
                  </div>
                ))}
              </div>
            )}

            {experience === "admin" && (
              <div className="mt-6 space-y-3">
                {[
                  { step: "1", title: "Platform Dashboard", text: "Monitor users, businesses, revenue, AI analyses, credit applications, and subscriptions." },
                  { step: "2", title: "User Management", text: "Manage platform users, businesses, plans, statuses, and activity." },
                  { step: "3", title: "Main Management", text: "Configure business rules, AI models, growth scenarios, credit products, and system features." },
                  { step: "4", title: "Transaction Management", text: "Monitor transactions, payments, refunds, statuses, and transaction activity." },
                  { step: "5", title: "Platform Administration", text: "Manage reports, system activity, configurations, and overall platform operations." },
                ].map((item, index) => (
                  <div key={item.step}>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                          {item.step}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
                        <p className="mt-0.5 text-xs text-foreground/60">{item.text}</p>
                      </div>
                    </div>
                    {index < 4 && <div className="ml-4 hidden h-2 border-l border-border/30 sm:block" />}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </Container>
      </section>

      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">Key Features</h2>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="rounded-lg border border-border/60 bg-card/30 px-3 py-2">
                  <p className="text-xs text-foreground/80">• {feature}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl font-semibold text-foreground">Technology Stack</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Frontend</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.frontend.map((tech) => (
                    <span key={tech} className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Backend</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.backend.map((tech) => (
                    <span key={tech} className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Database</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.database.map((tech) => (
                    <span key={tech} className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">AI / Intelligence</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.ai.map((tech) => (
                    <span key={tech} className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Authentication</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.authentication.map((tech) => (
                    <span key={tech} className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Other</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {technologies.other.map((tech) => (
                    <span key={tech} className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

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
