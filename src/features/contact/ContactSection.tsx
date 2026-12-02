"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FormEvent, useState } from "react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

const links = [
  {
    label: "Email",
    value: "gaikwadshreyash660@gmail.com",
    href: "mailto:gaikwadshreyash660@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shreyash",
    href: "https://www.linkedin.com/in/shreyash-gaikwad-aba80a41b/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "github.com/ShreyashGaikwad24",
    href: "https://github.com/ShreyashGaikwad24",
    icon: FaGithub,
  },
] as const;

export function ContactSection() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSending(true);
    setStatus("idle");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !message) {
      setStatus("error");
      setIsSending(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to send message."
        );
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 pt-4 pb-24 sm:pt-6 sm:pb-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              eyebrow="Contact"
              title="Let&apos;s build something exceptional together."
              description="If you are building a product that needs thoughtful engineering and premium UX execution, I would love to collaborate."
            />

            <div className="mt-8 space-y-3">
              {links.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 text-foreground/80 transition-colors hover:text-foreground"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/70 bg-secondary">
                      <Icon size={16} />
                    </span>

                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {item.label}
                      </p>

                      <p className="text-xs text-foreground/60">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6"
          >
            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-foreground/80">
                  Name
                </span>

                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                  disabled={isSending}
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/35 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-foreground/80">
                  Email
                </span>

                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  disabled={isSending}
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/35 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-foreground/80">
                  Message
                </span>

                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project goals and expected outcomes."
                  required
                  disabled={isSending}
                  className="w-full resize-none rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/35 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </label>

              {status === "success" && (
                <p className="text-sm text-foreground/70">
                  Message sent successfully. Thanks for reaching out!
                </p>
              )}

              {status === "error" && (
                <p className="text-sm text-red-500">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}

              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={
                  isSending ? undefined : { y: -2 }
                }
                whileTap={
                  isSending ? undefined : { scale: 0.99 }
                }
                className="inline-flex items-center rounded-md border border-border bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm transition-shadow hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "Sending..." : "Send"}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}