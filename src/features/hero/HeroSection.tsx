"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const contentContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: smoothEase },
  },
};

const socialLinks = [
  { label: "GitHub", href: "https://github.com", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
  { label: "Email", href: "mailto:hello@example.com", icon: Mail },
] as const;

const dashboardProjects = [
  { name: "CargoLoop", status: "System Active", uptime: "99.92%", progress: 76 },
  { name: "ArthaVerse", status: "System Active", uptime: "99.87%", progress: 69 },
  { name: "DKD Fruits", status: "System Active", uptime: "99.91%", progress: 74 },
  { name: "SwasthaSetu", status: "System Active", uptime: "99.89%", progress: 71 },
] as const;

const nodes = [
  { x: 12, y: 16, size: 48, delay: 0 },
  { x: 82, y: 18, size: 54, delay: 1.2 },
  { x: 84, y: 68, size: 44, delay: 0.7 },
  { x: 10, y: 72, size: 38, delay: 1.8 },
] as const;

const particleSeed = [
  { x: 14, y: 24 },
  { x: 26, y: 41 },
  { x: 36, y: 22 },
  { x: 48, y: 75 },
  { x: 60, y: 28 },
  { x: 71, y: 45 },
  { x: 82, y: 58 },
  { x: 20, y: 66 },
  { x: 56, y: 54 },
  { x: 40, y: 84 },
] as const;

function smoothScrollToProjects() {
  const target = document.getElementById("projects");
  if (!target) return;

  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + window.scrollY - 40;
  const distance = end - start;
  const duration = 780;
  const startTs = performance.now();

  const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const step = (now: number) => {
    const elapsed = now - startTs;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, start + distance * eased);
    if (progress < 1) window.requestAnimationFrame(step);
  };

  window.requestAnimationFrame(step);
}

export function HeroSection() {
  const [projectIndex, setProjectIndex] = useState(0);
  const [isHoveringLaptop, setIsHoveringLaptop] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const transitionLockRef = useRef(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 95, damping: 20, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 95, damping: 20, mass: 0.4 });

  const rotateY = useTransform(springX, [-50, 50], [-8, 8]);
  const rotateX = useTransform(springY, [-50, 50], [6, -6]);
  const visualX = useTransform(springX, [-50, 50], [-10, 10]);
  const visualY = useTransform(springY, [-50, 50], [-10, 10]);

  const spotlightX = useTransform(springX, [-50, 50], ["44%", "58%"]);
  const spotlightY = useTransform(springY, [-50, 50], ["40%", "54%"]);

  const reflectionX = useTransform(springX, [-50, 50], ["18%", "78%"]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProjectIndex((prev) => (prev + 1) % dashboardProjects.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const activeProject = dashboardProjects[projectIndex];

  const onVisualMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    mouseX.set((x / rect.width) * 100);
    mouseY.set((y / rect.height) * 100);
  };

  const onVisualLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const triggerEnterSequence = () => {
    if (transitionLockRef.current) return;
    transitionLockRef.current = true;
    setIsTransitioning(true);

    window.setTimeout(() => {
      smoothScrollToProjects();
    }, 1480);

    window.setTimeout(() => {
      setIsTransitioning(false);
      transitionLockRef.current = false;
    }, 1920);
  };

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-40 bg-[radial-gradient(circle_at_50%_18%,rgba(130,150,178,0.18),transparent_44%)]" />
      <motion.div
        style={{ left: spotlightX, top: spotlightY }}
        className="pointer-events-none absolute -z-30 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-3xl"
      />
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.05),transparent_56%)]" />
      <div className="pointer-events-none absolute inset-0 -z-20 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:52px_52px]" />
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.022%22%3E%3Ccircle%20cx=%223%22%20cy=%223%22%20r=%221.4%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_12%,transparent_20%,rgba(0,0,0,0.58)_100%)]" />

     <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center gap-12 px-4 pb-14 pt-8 sm:px-6 md:pt-12 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div variants={contentContainer} initial="hidden" animate="show" className="max-w-2xl">
          <motion.div
            variants={fadeUp}
            className="mb-5 inline-flex items-center rounded-full border border-border/70 bg-card/75 px-3 py-1.5 text-xs font-medium tracking-[0.08em] text-foreground/75 shadow-sm backdrop-blur-sm"
          >
            Available for Opportunities
          </motion.div>

          <motion.p variants={fadeUp} className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-foreground/55">
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-balance text-5xl font-semibold leading-[0.9] tracking-[-0.03em] text-foreground sm:text-6xl md:text-7xl lg:text-[5.2rem]"
          >
            <span className="block text-foreground/92">Shreyash</span>
            <span className="mt-1 block text-foreground">Gaikwad</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-sm font-medium uppercase tracking-[0.16em] text-foreground/60 sm:text-base">
            AI Engineer • Full Stack Developer • Software Engineer
          </motion.p>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-foreground/65 sm:text-lg">
            I build scalable web applications, AI-powered solutions and premium digital experiences focused on performance,
            usability and real-world impact.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ y: -3, x: 1 }}
              whileTap={{ scale: 0.99 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-foreground px-5 py-3 text-sm font-medium text-background shadow-sm transition-shadow hover:shadow-md"
            >
              View Projects
              <span aria-hidden="true">→</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -3, x: 1 }}
              whileTap={{ scale: 0.99 }}
              href="/resume/ShreyashGaikwadCV.pdf"
              download="Shreyash_Gaikwad_Resume.pdf"
              className="inline-flex items-center rounded-md border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-shadow hover:shadow-md"
            >
              Download Resume
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-2.5">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  whileHover={{ y: -3, scale: 1.07, rotate: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-foreground/80 shadow-sm transition-colors hover:text-foreground"
                >
                  <Icon size={18} />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.62, ease: smoothEase }}
          className="relative mx-auto w-full max-w-xl lg:max-w-2xl"
        >
          <motion.div
            onMouseMove={onVisualMove}
            onMouseLeave={onVisualLeave}
            style={{ rotateX, rotateY, x: visualX, y: visualY }}
            className="relative mx-auto aspect-square w-full max-w-[36rem] [perspective:1600px]"
          >
            {nodes.map((node, index) => (
              <motion.div
                key={`node-${index}`}
                animate={{ y: [-6, 8, -6], rotate: [0, 6, -3, 0], scale: [1, 1.03, 1] }}
                transition={{ duration: 10 + index, repeat: Infinity, ease: "easeInOut", delay: node.delay }}
                className="absolute rounded-full border border-primary/35 bg-card/75 shadow-[0_15px_34px_rgba(0,0,0,0.35)] backdrop-blur-sm"
                style={{ left: `${node.x}%`, top: `${node.y}%`, width: `${node.size}px`, height: `${node.size}px`, willChange: "transform" }}
              />
            ))}

            {particleSeed.map((point, index) => (
              <motion.span
                key={`particle-${index}`}
                animate={{ y: [0, index % 2 === 0 ? -10 : 9, 0], opacity: [0.2, 0.55, 0.2] }}
                transition={{ duration: 3.9 + index * 0.28, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-1.5 w-1.5 rounded-full bg-primary/80"
                style={{ left: `${point.x}%`, top: `${point.y}%`, willChange: "transform" }}
              />
            ))}

            <div className="pointer-events-none absolute left-[24%] top-[30%] h-px w-[52%] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="pointer-events-none absolute left-[18%] top-[58%] h-px w-[56%] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="pointer-events-none absolute right-[13%] top-[44%] h-20 w-20 rounded-full border-[5px] border-foreground/18 shadow-[0_16px_30px_rgba(0,0,0,0.3)]" />
            <div className="pointer-events-none absolute left-[14%] top-[52%] h-12 w-12 rotate-12 rounded-xl border border-border/80 bg-card/70 shadow-[0_14px_26px_rgba(0,0,0,0.35)]" />

            <motion.div
              onMouseEnter={() => setIsHoveringLaptop(true)}
              onMouseLeave={() => setIsHoveringLaptop(false)}
              onClick={triggerEnterSequence}
              whileHover={{ y: -12, scale: 1.015 }}
              animate={
                isTransitioning
                  ? {
                      scale: [1, 1.03, 1.06, 1.14, 1.25],
                      y: [0, -2, -6, -15, -30],
                      opacity: [1, 1, 0.95, 0.8, 0.35],
                      rotateX: [0, -2, -4, -8, -12],
                    }
                  : {
                      y: [-8, 8, -8],
                      opacity: 1,
                      rotateX: 0,
                    }
              }
              transition={
                isTransitioning
                  ? { duration: 1.5, ease: [0.16, 1, 0.3, 1], times: [0, 0.15, 0.3, 0.75, 1] }
                  : { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative inset-x-10 top-[28%] mx-auto cursor-pointer rounded-[1.8rem] border border-border/75 bg-card/70 p-4 shadow-[0_26px_72px_rgba(0,0,0,0.48)] backdrop-blur-md will-change-transform sm:p-5"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                animate={
                  isHoveringLaptop
                    ? { boxShadow: "0 0 0 1px rgba(138,160,184,0.55), 0 0 46px rgba(138,160,184,0.24)" }
                    : { boxShadow: "0 0 0 1px rgba(138,160,184,0.22), 0 0 0 rgba(0,0,0,0)" }
                }
                transition={{ duration: 0.28 }}
                className="relative overflow-hidden rounded-[1.2rem] border border-border/70 bg-background/92 p-4 sm:p-5"
              >
                <motion.div
                  style={{ left: reflectionX }}
                  animate={{ opacity: isHoveringLaptop ? 0.24 : 0.14 }}
                  className="pointer-events-none absolute -top-8 h-40 w-24 -translate-x-1/2 rotate-12 bg-[linear-gradient(180deg,rgba(255,255,255,0.25),transparent_72%)] blur-sm"
                />

                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/35" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                  </div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-foreground/45">Portfolio Runtime</span>
                </div>

                <div className="rounded-xl border border-border/70 bg-card p-4 sm:p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-foreground/45">AI Status</p>
                    <span className="rounded-md border border-primary/35 bg-secondary px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-foreground/80">
                      Online
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProject.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                    >
                      <div className="grid grid-cols-3 gap-2 text-[10px] uppercase tracking-[0.14em] text-foreground/55">
                        <div className="rounded-md border border-border/60 bg-background/85 px-2 py-2">
                          <p>Projects</p>
                          <p className="mt-1 text-base font-semibold tracking-tight text-foreground">5</p>
                        </div>
                        <div className="rounded-md border border-border/60 bg-background/85 px-2 py-2">
                          <p>Certificates</p>
                          <p className="mt-1 text-base font-semibold tracking-tight text-foreground">5+</p>
                        </div>
                        <div className="rounded-md border border-border/60 bg-background/85 px-2 py-2">
                          <p>Uptime</p>
                          <p className="mt-1 text-base font-semibold tracking-tight text-foreground">{activeProject.uptime}</p>
                        </div>
                      </div>

                      <div className="mt-4 rounded-md border border-border/60 bg-background/85 px-3 py-3">
                        <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/55">Current Project</p>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">{activeProject.name}</h3>
                        <p className="mt-1 text-xs text-foreground/60">{activeProject.status}</p>

                        <div className="mt-3">
                          <div className="mb-1 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-foreground/55">
                            <span>Build Progress</span>
                            <span>{activeProject.progress}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-secondary">
                            <motion.div
                              key={`${activeProject.name}-bar`}
                              initial={{ width: "0%" }}
                              animate={{ width: `${activeProject.progress}%` }}
                              transition={{ duration: 0.55, ease: "easeOut" }}
                              className="h-full rounded-full bg-primary/70"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              <AnimatePresence>
                {isHoveringLaptop && !isTransitioning ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22 }}
                    className="pointer-events-none absolute inset-x-6 bottom-6 rounded-xl border border-primary/35 bg-card/85 px-4 py-3 text-center backdrop-blur-sm"
                  >
                    <p className="text-sm font-medium tracking-[0.04em] text-foreground">ENTER MY WORKSPACE</p>
                    <p className="mt-1 text-xs text-foreground/65">Explore Projects & Build Journey</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-foreground/55">Click Anywhere</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="mx-auto mt-4 h-3 w-4/5 rounded-full bg-black/45 blur-md" />
            </motion.div>

            <motion.div
              animate={{ opacity: isHoveringLaptop ? 0.86 : 0.45, scale: isHoveringLaptop ? 1.08 : 1 }}
              transition={{ duration: 0.28 }}
              className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(138,160,184,0.24),transparent_62%)] blur-2xl"
            />

            <motion.div
              animate={{ opacity: isHoveringLaptop ? 0.78 : 0.4, scale: isHoveringLaptop ? 1.18 : 1 }}
              transition={{ duration: 0.28 }}
              className="pointer-events-none absolute bottom-[18%] left-1/2 h-2 w-[64%] -translate-x-1/2 rounded-full bg-primary/35 blur-md"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" })}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.4 }}
        className="mx-auto mb-6 mt-2 flex flex-col items-center gap-2 text-foreground/55"
      >
        <span className="text-[11px] uppercase tracking-[0.22em]">Scroll to Explore</span>
        <motion.span
          animate={{ scaleY: [0.7, 1.25, 0.7], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="h-6 w-px origin-center bg-foreground/55"
        />
      </motion.button>

      <AnimatePresence>
        {isTransitioning ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="pointer-events-none fixed inset-0 z-[80] bg-[radial-gradient(circle_at_50%_46%,rgba(138,160,184,0.58),rgba(10,12,15,0.95)_68%)]"
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
