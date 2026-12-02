"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/common/Container";

const stats = [
  { label: "MCA Student", value: "2025 – 2027" },
  { label: "5+ Projects", value: "Built" },
  { label: "AI & Full Stack", value: "Developer" },
  { label: "4+", value: "Certifications" },
] as const;

const tech = ["Java", "React", "Next.js", "TypeScript", "Node.js", "MongoDB", "MySQL", "Python", "AI", "Git"] as const;

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 pt-4 pb-24 sm:pt-8 sm:pb-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-3xl bg-primary/25 blur-2xl" />
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ y: -8, rotateX: 2, rotateY: -2, scale: 1.03 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative rounded-3xl border border-white/10 bg-card/80 p-4 shadow-[0_26px_55px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-6"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-background/80">
                <Image
                  src="/about/profile.png"
                  alt="Shreyash Gaikwad portrait"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(0,0,0,0.2)_75%)]" />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.28 }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.11, delayChildren: 0.08 },
              },
            }}
          >
            <motion.p variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/50">
              About
            </motion.p>

            <motion.h2
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Passionate about building scalable software, AI solutions and impactful digital experiences.
            </motion.h2>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="mt-4 space-y-4 text-base leading-relaxed text-foreground/65 sm:text-lg"
            >
              <p>
                I&apos;m an MCA student and aspiring Software Engineer passionate about Full Stack Development, Artificial Intelligence,
                and modern web technologies.
              </p>
              <p>
                I enjoy transforming ideas into real-world products with clean architecture, intuitive user experiences, and scalable
                backend systems. From AI-powered applications to logistics platforms and healthcare solutions, I love building projects
                that solve meaningful problems while continuously learning new technologies.
              </p>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {tech.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ y: -2, scale: 1.03 }}
                  className="rounded-full border border-primary/35 bg-card px-3 py-1.5 text-xs font-medium text-foreground/85 shadow-[0_0_0_1px_rgba(138,160,184,0.08),0_8px_18px_rgba(0,0,0,0.25)]"
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.12, delayChildren: 0.1 },
                },
              }}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {stats.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                  }}
                  whileHover={{ y: -4 }}
                  className="rounded-xl border border-border/80 bg-card px-4 py-4 shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-foreground/50">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="mt-8 text-foreground/45"
            >
              <p className="text-sm">— Shreyash Gaikwad</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em]">Software Engineer</p>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
