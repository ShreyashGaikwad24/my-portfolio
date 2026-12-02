"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
    title: "Wholesale Product Catalog",
    description: "Browse wholesale fruits and vegetables, search products, filter by category, view pricing and stock availability, and add products to the inquiry cart.",
    image: "/images/projects/dkd/product-catalog.jpeg",
  },
  {
    title: "Inquiry Cart",
    description: "Review selected products, adjust quantities, calculate subtotals, and proceed toward checkout.",
    image: "/images/projects/dkd/inquiry-cart.jpeg",
  },
  {
    title: "My Orders",
    description: "View previous orders, order dates, totals, delivery status, and access individual order details.",
    image: "/images/projects/dkd/my-orders.jpeg",
  },
  {
    title: "Tax Invoice",
    description: "Generate a structured tax invoice containing customer details, products, quantities, pricing, GST, and the final amount.",
    image: "/images/projects/dkd/tax-invoice.jpeg",
  },
];

const adminScreenshots: Screenshot[] = [
  {
    title: "Admin Dashboard",
    description: "Monitor orders, revenue, completed and cancelled orders, sales trends, and user activity from a centralized dashboard.",
    image: "/images/projects/dkd/admin-dashboard.jpeg",
  },
  {
    title: "Order Management",
    description: "Search and filter customer orders, review order status, inspect order information, and export order data.",
    image: "/images/projects/dkd/admin-orders.jpeg",
  },
  {
    title: "Stock Management",
    description: "Manage product inventory, stock levels, pricing, availability status, and product records.",
    image: "/images/projects/dkd/stock-management.jpeg",
  },
  {
    title: "Daily Price & Stock Update",
    description: "Update product prices and stock levels across different fruit and vegetable categories.",
    image: "/images/projects/dkd/daily-price-stock.jpeg",
  },
];

const userFeatures = [
  "Wholesale product catalog",
  "Product search",
  "Category filtering",
  "Product availability",
  "Quantity selection",
  "Inquiry cart",
  "Order history",
  "Order details",
  "Tax invoice",
];

const adminFeatures = [
  "Admin dashboard",
  "Order management",
  "Stock management",
  "Product management",
  "Daily price updates",
  "Stock updates",
  "Refund request management",
  "Order filtering",
  "Excel/PDF export",
];

const technologies = {
  frontend: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
  backend: ["Node.js", "Express", "MongoDB"],
  other: ["JWT Authentication", "PDF Generation"],
};

export function DkdFruitsDetails() {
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

{/* Hero Section */}
<section className="border-b border-border/30 py-10 sm:py-12">
  <Container>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid items-center gap-8 lg:grid-cols-[1fr_260px]"
    >
      {/* Hero Content */}
      <div className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/50">
          DKD Fruits
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Wholesale Fresh Produce Management Platform
        </h1>

        <p className="mt-5 text-base leading-relaxed text-foreground/70 sm:text-lg">
          An end-to-end wholesale fruit and vegetable management platform connecting customers, orders, inventory, pricing, and administration in one system.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
            FULL-STACK WEB APPLICATION
          </span>
        </div>
      </div>

      {/* DKD Fruits Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex justify-center lg:justify-end"
      >
        <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-border/60 bg-card/30 p-4 sm:h-52 sm:w-52">
          <Image
          src="/images/projects/dkdLogo.jpeg"
            alt="DKD Fruits logo"
            fill
            className="object-contain p-3"
            sizes="208px"
          />
        </div>
      </motion.div>
    </motion.div>
  </Container>
</section>

      {/* Overview Section */}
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
                    Managing wholesale produce involves product availability, changing prices, stock levels, customer inquiries/orders, order processing, and invoice generation.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Solution</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    DKD Fruits provides a centralized digital platform where customers can browse available produce and place inquiries/orders, while administrators manage inventory, pricing, orders, refunds, and business activity.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border/60 bg-card/40">
                  <Image
                    src="/images/projects/dkd/project-overview.jpeg"
                    alt="DKD Fruits project overview"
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

      {/* Experience Toggle & Descriptions */}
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
                    className={`px-5 py-2 text-xs font-medium transition-all duration-300 rounded-md ${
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

            {/* Experience Descriptions */}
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
                    The customer-facing side of DKD Fruits allows users to discover wholesale produce, build inquiries, place orders, and access their order and invoice information.
                  </p>
                )}
                {experience === "admin" && (
                  <p className="mx-auto max-w-2xl text-xs leading-relaxed text-foreground/70 sm:text-sm">
                    The administration side provides centralized control over orders, inventory, pricing, products, and business activity.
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
{/* Screenshot Display */}
<div className="relative mx-auto max-w-5xl px-10 sm:px-14">
  {/* Previous Arrow */}
  <button
    onClick={handlePrevScreenshot}
    className="absolute left-0 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-card/80 text-sm text-foreground/70 backdrop-blur-sm transition hover:border-foreground/40 hover:bg-card hover:text-foreground sm:h-10 sm:w-10"
    aria-label="Previous screenshot"
  >
    ←
  </button>

  {/* Image */}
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

              {/* Screenshot Info */}
              <div className="mt-6 text-center">
                <h3 className="text-lg font-semibold text-foreground">{screenshots[currentScreenshot].title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/65 sm:text-sm">{screenshots[currentScreenshot].description}</p>
              </div>

{/* Pagination Dots */}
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

      {/* Workflow Section */}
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
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      1
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Product Catalog</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Browse and explore available wholesale produce</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      2
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Inquiry Cart</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Select products and quantities for your order</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      3
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Order Processing</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Submit inquiry and receive order confirmation</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      4
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Order Tracking</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">View order status and delivery information</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      5
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Tax Invoice</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Download official invoice with GST details</p>
                  </div>
                </div>
              </div>
            )}

            {experience === "admin" && (
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      1
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Dashboard Overview</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Monitor orders, revenue, and sales trends</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      2
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Order Management</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Review and process customer orders</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      3
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Stock Management</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Update inventory and track product availability</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      4
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Price Updates</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Adjust product pricing dynamically</p>
                  </div>
                </div>

                <div className="ml-4 hidden border-l border-border/30 h-2 sm:block" />

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                      5
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Order Fulfillment</h3>
                    <p className="mt-0.5 text-xs text-foreground/60">Process orders and manage refunds</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </Container>
      </section>

      {/* Features Section */}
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

      {/* Technology Stack Section */}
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

      {/* Back Navigation */}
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
              className="inline-flex items-center rounded-md border border-border bg-card/60 px-3.5 py-2 text-xs font-medium text-foreground/70 transition hover:border-foreground/40 hover:text-foreground hover:bg-card/80"
            >
              ← Back to Projects
            </Link>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
