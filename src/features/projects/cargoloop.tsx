"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/common/Container";

type Experience = "driver" | "fleet-owner" | "shipper" | "admin";

interface Screenshot {
  title: string;
  description: string;
  image: string;
}

const driverScreenshots: Screenshot[] = [
  {
    title: "Driver Dashboard",
    description:
      "A personalized driver command center showing today's mission, live trip progress, earnings, deliveries, fuel efficiency, AI assistance, vehicle health, schedule, recent trips, and quick actions.",
    image: "/images/projects/cargoloop/driver/d-b.png",
  },
  {
    title: "Live Navigation",
    description:
      "Real-time navigation for active trips with turn-by-turn directions, route progress, traffic alerts, upcoming stops, ETA, distance remaining, fuel efficiency, and driving conditions.",
    image: "/images/projects/cargoloop/driver/d-ln.png",
  },
  {
    title: "My Trips",
    description:
      "A complete trip management interface allowing drivers to view active, completed, and cancelled trips with progress, routes, distances, trip times, ETAs, and trip details.",
    image: "/images/projects/cargoloop/driver/d-mytrip.png",
  },
  {
    title: "Trip Details",
    description:
      "Detailed trip information including route visualization, trip timeline, vehicle details, driver information, cargo details, documents, progress, ETA, and delivery status.",
    image: "/images/projects/cargoloop/driver/d-td.png",
  },
  {
    title: "Vehicle Health",
    description:
      "Real-time vehicle diagnostics covering engine temperature, tyres, battery, fuel, oil, coolant, live parameters, fuel efficiency, maintenance history, active alerts, and AI recommendations.",
    image: "/images/projects/cargoloop/driver/d-vh.png",
  },
];

const fleetOwnerScreenshots: Screenshot[] = [
  {
    title: "Fleet Owner Command Center",
    description:
      "A centralized fleet operations dashboard providing visibility into revenue, active shipments, fleet size, on-time delivery, fuel efficiency, AI impact, live operations, fleet health, recommendations, and alerts.",
    image: "/images/projects/cargoloop/fleet-owner/fleet-cc.png",
  },
  {
    title: "AI Decision Center",
    description:
      "An AI-powered decision hub showing automated decisions, active AI automations, cost savings, fuel savings, delay reduction, efficiency gains, AI insights, recommendations, model performance, and recent decisions.",
    image: "/images/projects/cargoloop/fleet-owner/fleet-dc.png",
  },
  {
    title: "National Operations",
    description:
      "A real-time nationwide operations view covering fleet revenue, shipments, active locations, live alerts, operational heatmaps, regional performance, active corridors, state performance, operations trends, and fleet utilization.",
    image: "/images/projects/cargoloop/fleet-owner/fleet-no.png",
  },
  {
    title: "Digital Twin",
    description:
      "A real-time digital representation of fleet operations visualizing vehicles, routes, fleet status, traffic, weather, heatmaps, utilization, route efficiency, distance covered, fuel analytics, and emissions saved.",
    image: "/images/projects/cargoloop/fleet-owner/fleet-dt.png",
  },
];

const shipperScreenshots: Screenshot[] = [
  {
    title: "Shipper Overview",
    description:
      "A shipper command center providing shipment volume, freight spend, delivery performance, live shipments, today's mission, AI assistance, recent shipments, alerts, documents, and operational quick actions.",
    image: "/images/projects/cargoloop/shipper/ship-o.png",
  },
  {
    title: "Book Shipment",
    description:
      "A guided shipment creation workflow covering shipment details, pickup and delivery information, cargo details, attachments, route and scheduling information, shipment summary, and AI-powered recommendations.",
    image: "/images/projects/cargoloop/shipper/ship-b.png",
  },
  {
    title: "Tracking Live",
    description:
      "Real-time shipment tracking with live vehicle location, route progress, ETA, distance remaining, fuel efficiency, delivery performance, shipment events, documents, and complete shipment timeline.",
    image: "/images/projects/cargoloop/shipper/ship-t.png",
  },
  {
    title: "Analytics",
    description:
      "A logistics analytics workspace covering shipment trends, freight spending, delivery performance, cost breakdowns, delivery time distribution, carrier performance, top routes, top freight lanes, and AI insights.",
    image: "/images/projects/cargoloop/shipper/ship-a.png",
  },
];

const adminScreenshots: Screenshot[] = [
  {
    title: "Admin Command Center",
    description:
      "A centralized administrative overview of CargoLoop operations including total shipments, active shipments, delivered shipments, on-time delivery, registered users, platform revenue, live operations, shipment trends, system alerts, and recent activity.",
    image: "/images/projects/cargoloop/admin/a-cc.png",
  },
  {
    title: "AI Decision Center",
    description:
      "An AI-powered administration interface for reviewing recommendations, predicted delays, risk shipments, AI-generated cost savings, route optimization opportunities, risk alerts, AI performance, and decision history.",
    image: "/images/projects/cargoloop/admin/a-ai.png",
  },
  {
    title: "National Operations",
    description:
      "A nationwide operational command view providing real-time visibility into shipments, vehicles, drivers, deliveries, regional performance, top corridors, critical alerts, and logistics activity across India.",
    image: "/images/projects/cargoloop/admin/a-no.png",
  },
  {
    title: "Analytics & Insights",
    description:
      "A platform-wide analytics interface covering shipment volume, revenue, margins, cost per shipment, active customers, repeat shipment rate, shipment trends, revenue performance, carrier performance, regional revenue, cost breakdown, and AI-generated insights.",
    image: "/images/projects/cargoloop/admin/a-m.png",
  },
  {
    title: "Fleet & Vehicles Management",
    description:
      "A centralized fleet management interface for monitoring fleets, vehicles, drivers, vehicle health, maintenance schedules, regional distribution, vehicle status, and fleet-level operational performance.",
    image: "/images/projects/cargoloop/admin/a-a-i.png",
  },
];

const driverFeatures = [
  "Personalized driver dashboard",
  "Today's mission tracking",
  "Live vehicle location",
  "Real-time navigation",
  "Turn-by-turn route guidance",
  "Traffic alerts",
  "Upcoming stop management",
  "Trip progress tracking",
  "Trip history",
  "Trip details",
  "Delivery timeline",
  "Vehicle health monitoring",
  "Engine diagnostics",
  "Tyre monitoring",
  "Battery monitoring",
  "Fuel monitoring",
  "Oil and coolant monitoring",
  "Maintenance history",
  "AI driving recommendations",
  "Fuel efficiency insights",
];

const fleetOwnerFeatures = [
  "Fleet command center",
  "Fleet performance monitoring",
  "National operations monitoring",
  "Digital twin",
  "Real-time fleet visualization",
  "Fleet utilization analytics",
  "Route efficiency monitoring",
  "Fuel analytics",
  "Emission tracking",
  "AI decision center",
  "AI route optimization",
  "Delay prediction",
  "Fuel optimization",
  "Load balancing",
  "Predictive maintenance",
  "AI recommendations",
  "AI decision timeline",
  "Regional performance",
  "Active corridor monitoring",
  "Fleet health overview",
];

const shipperFeatures = [
  "Shipper operations dashboard",
  "Shipment management",
  "Book shipment workflow",
  "Pickup and delivery management",
  "Cargo management",
  "Shipment tracking",
  "Live vehicle location",
  "Real-time shipment timeline",
  "ETA monitoring",
  "Carrier performance",
  "Carrier marketplace",
  "Freight spend analytics",
  "Cost breakdown",
  "Delivery performance",
  "Route analytics",
  "Shipment status analytics",
  "Document management",
  "Invoice tracking",
  "AI shipment recommendations",
  "AI logistics assistant",
];

const adminFeatures = [
  "Admin command center",
  "Platform-wide operations monitoring",
  "National operations",
  "AI decision center",
  "AI recommendations",
  "Predictive delay monitoring",
  "Risk shipment monitoring",
  "Route optimization",
  "Cost optimization",
  "Fleet and vehicle management",
  "Driver monitoring",
  "Maintenance monitoring",
  "Fleet distribution by region",
  "Analytics and insights",
  "Revenue analytics",
  "Shipment analytics",
  "Carrier performance",
  "System alerts",
  "Operational reports",
  "Platform administration",
];

const technologies = {
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "REST APIs"],
  database: ["MongoDB"],
  ai: [
    "AI Decision Support",
    "Route Optimization",
    "Delay Prediction",
    "Predictive Maintenance",
  ],
  logistics: [
    "Real-Time Tracking",
    "Fleet Management",
    "Digital Twin",
    "Route Intelligence",
  ],
};

const roleContent = {
  driver: {
    label: "Driver",
    description:
      "The driver experience focuses on safe and efficient trip execution, real-time navigation, vehicle health, deliveries, earnings, and AI-assisted driving decisions.",
  },
  "fleet-owner": {
    label: "Fleet Owner",
    description:
      "The fleet owner experience provides complete visibility across vehicles, drivers, shipments, routes, regional operations, fleet health, utilization, and AI-powered optimization.",
  },
  shipper: {
    label: "Shipper",
    description:
      "The shipper experience enables businesses to create, track, analyze, and manage shipments while receiving AI-powered recommendations for better logistics decisions.",
  },
  admin: {
    label: "Admin",
    description:
      "The administration experience provides platform-wide control over CargoLoop operations, fleets, shipments, analytics, AI decisions, alerts, and system performance.",
  },
};

export function CargoLoopDetails() {
  const prefersReducedMotion = useReducedMotion();

  const [experience, setExperience] =
    useState<Experience>("driver");

  const [currentScreenshot, setCurrentScreenshot] =
    useState(0);

  const screenshots =
    experience === "driver"
      ? driverScreenshots
      : experience === "fleet-owner"
        ? fleetOwnerScreenshots
        : experience === "shipper"
          ? shipperScreenshots
          : adminScreenshots;

  const features =
    experience === "driver"
      ? driverFeatures
      : experience === "fleet-owner"
        ? fleetOwnerFeatures
        : experience === "shipper"
          ? shipperFeatures
          : adminFeatures;

  const handleNextScreenshot = () => {
    setCurrentScreenshot(
      (prev) => (prev + 1) % screenshots.length
    );
  };

  const handlePrevScreenshot = () => {
    setCurrentScreenshot(
      (prev) =>
        (prev - 1 + screenshots.length) %
        screenshots.length
    );
  };

  const handleToggleExperience = (
    exp: Experience
  ) => {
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
                CARGOLOOP
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                AI-Powered Logistics, Fleet & Shipment Management Platform
              </h1>

              <p className="mt-5 text-base leading-relaxed text-foreground/70 sm:text-lg">
                A unified logistics ecosystem connecting drivers,
                fleet owners, shippers, and administrators through
                real-time tracking, intelligent fleet management,
                AI-powered decision making, predictive insights,
                and operational analytics.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">

                <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
                  AI-POWERED LOGISTICS PLATFORM
                </span>

                <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
                  REAL-TIME OPERATIONS
                </span>

                <span className="rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs font-medium text-foreground/80">
                  4 ROLE ECOSYSTEM
                </span>

              </div>

            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
              }}
              className="flex justify-center lg:justify-end"
            >

              <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-border/60 bg-card/30 p-4 sm:h-52 sm:w-52">

                <Image
                  src="/images/projects/cargo.png"
                  alt="CargoLoop logo"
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
            whileInView={{
              opacity: 1,
              y: 0,
            }}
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
                    Logistics operations involve multiple
                    stakeholders including shippers, drivers,
                    fleet owners, carriers, and administrators.
                    Fragmented systems make it difficult to
                    maintain real-time visibility, coordinate
                    operations, manage fleet health, and make
                    fast data-driven decisions.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    Solution
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    CargoLoop brings the complete logistics
                    lifecycle into one connected platform.
                    Each stakeholder receives a dedicated
                    experience while sharing the same operational
                    ecosystem and real-time logistics data.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    Core Idea
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    CargoLoop connects four sides of logistics —
                    drivers, fleet owners, shippers, and
                    administrators — and adds AI intelligence
                    on top of real-time operational data to
                    predict problems, optimize resources, and
                    support better decisions.
                  </p>
                </div>

              </div>

              <div className="flex items-center justify-center">

                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/60 bg-card/40">

                  <Image
                    src="/images/projects/cargoloop/admin/a-cc.png"
                    alt="CargoLoop Command Center"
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

      {/* Four Role Toggle */}
      <section className="border-b border-border/30 py-10 sm:py-12">
        <Container>

          <div className="flex items-center justify-center">

            <div className="inline-flex flex-wrap justify-center rounded-lg border border-border/60 bg-card/30 p-1">

              <button
                onClick={() =>
                  handleToggleExperience("driver")
                }
                className={`rounded-md px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  experience === "driver"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground/60 hover:text-foreground/80"
                }`}
              >
                Driver
              </button>

              <button
                onClick={() =>
                  handleToggleExperience(
                    "fleet-owner"
                  )
                }
                className={`rounded-md px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  experience === "fleet-owner"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground/60 hover:text-foreground/80"
                }`}
              >
                Fleet Owner
              </button>

              <button
                onClick={() =>
                  handleToggleExperience("shipper")
                }
                className={`rounded-md px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  experience === "shipper"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground/60 hover:text-foreground/80"
                }`}
              >
                Shipper
              </button>

              <button
                onClick={() =>
                  handleToggleExperience("admin")
                }
                className={`rounded-md px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  experience === "admin"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground/60 hover:text-foreground/80"
                }`}
              >
                Admin
              </button>

            </div>

          </div>

          <AnimatePresence mode="wait">

            <motion.div
              key={experience}
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -8,
              }}
              transition={{ duration: 0.3 }}
              className="mt-5 text-center"
            >

              <p className="mx-auto max-w-2xl text-xs leading-relaxed text-foreground/70 sm:text-sm">
                {roleContent[experience].description}
              </p>

            </motion.div>

          </AnimatePresence>

        </Container>
      </section>

      {/* Screenshots */}
      <section className="border-b border-border/30 py-12 sm:py-16">
        <Container>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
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
                  {
                    screenshots[
                      currentScreenshot
                    ].title
                  }
                </h3>

                <p className="mx-auto mt-2 max-w-3xl text-xs leading-relaxed text-foreground/65 sm:text-sm">
                  {
                    screenshots[
                      currentScreenshot
                    ].description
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
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h2 className="text-xl font-semibold text-foreground">
              How CargoLoop Works
            </h2>

            <div className="mt-6 space-y-3">

              {(
                experience === "driver"
                  ? [
                      [
                        "1",
                        "Receive Mission",
                        "The driver receives the assigned shipment, route, cargo details, schedule, and delivery requirements.",
                      ],
                      [
                        "2",
                        "Navigate",
                        "Real-time navigation provides route guidance, traffic information, upcoming stops, and ETA updates.",
                      ],
                      [
                        "3",
                        "Monitor Vehicle",
                        "Vehicle health and live parameters are continuously monitored for fuel, engine, tyres, battery, and other systems.",
                      ],
                      [
                        "4",
                        "AI Assistance",
                        "AI provides driving, fuel, maintenance, and route recommendations based on current conditions.",
                      ],
                      [
                        "5",
                        "Complete Delivery",
                        "The driver follows the trip timeline and completes the shipment while CargoLoop records operational events.",
                      ],
                    ]
                  : experience === "fleet-owner"
                    ? [
                        [
                          "1",
                          "Monitor Fleet",
                          "Fleet owners get real-time visibility into vehicles, drivers, shipments, routes, and regional activity.",
                        ],
                        [
                          "2",
                          "Understand Operations",
                          "Fleet performance, utilization, route efficiency, fuel usage, and fleet health are continuously analyzed.",
                        ],
                        [
                          "3",
                          "Detect Problems",
                          "AI identifies potential delays, maintenance risks, inefficient routes, fuel consumption issues, and capacity opportunities.",
                        ],
                        [
                          "4",
                          "Optimize",
                          "AI recommends route changes, load balancing, maintenance actions, fuel optimization, and other operational improvements.",
                        ],
                        [
                          "5",
                          "Act & Measure",
                          "Fleet owners can execute decisions and measure their impact through savings, efficiency, and operational analytics.",
                        ],
                      ]
                    : experience === "shipper"
                      ? [
                          [
                            "1",
                            "Create Shipment",
                            "The shipper enters pickup, delivery, cargo, package, weight, schedule, and service information.",
                          ],
                          [
                            "2",
                            "Get Recommendations",
                            "CargoLoop provides AI-assisted carrier, route, timing, and cost recommendations.",
                          ],
                          [
                            "3",
                            "Track Shipment",
                            "Once dispatched, the shipper can monitor live location, route progress, ETA, and shipment events.",
                          ],
                          [
                            "4",
                            "Monitor Delivery",
                            "The shipper tracks delivery performance, documents, shipment status, and operational exceptions.",
                          ],
                          [
                            "5",
                            "Analyze Performance",
                            "Analytics provide visibility into freight spending, routes, carriers, delivery performance, and logistics trends.",
                          ],
                        ]
                      : [
                          [
                            "1",
                            "Monitor Platform",
                            "Administrators get a real-time overview of shipments, fleets, users, revenue, alerts, and platform health.",
                          ],
                          [
                            "2",
                            "Monitor Operations",
                            "National operations provide visibility into regional activity, corridors, vehicles, drivers, and shipments.",
                          ],
                          [
                            "3",
                            "Use AI Intelligence",
                            "AI identifies risks, predicted delays, route opportunities, cost-saving opportunities, and maintenance needs.",
                          ],
                          [
                            "4",
                            "Manage Resources",
                            "Administrators can oversee fleets, vehicles, drivers, maintenance, carriers, and operational resources.",
                          ],
                          [
                            "5",
                            "Analyze & Improve",
                            "Analytics and insights help administrators understand platform performance and make better operational decisions.",
                          ],
                        ]
              ).map(
                (
                  [step, title, text],
                  index
                ) => (
                  <div key={step}>

                    <div className="flex items-start gap-3">

                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border/60 bg-card/60 text-xs font-semibold text-foreground">
                        {step}
                      </span>

                      <div>
                        <h3 className="text-sm font-medium text-foreground">
                          {title}
                        </h3>

                        <p className="mt-0.5 text-xs text-foreground/60">
                          {text}
                        </p>
                      </div>

                    </div>

                    {index < 4 && (
                      <div className="ml-4 hidden h-2 border-l border-border/30 sm:block" />
                    )}

                  </div>
                )
              )}

            </div>

          </motion.div>

        </Container>
      </section>

      {/* Features */}
      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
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

              {features.map(
                (feature) => (
                  <div
                    key={feature}
                    className="rounded-lg border border-border/60 bg-card/30 px-3 py-2"
                  >
                    <p className="text-xs text-foreground/80">
                      • {feature}
                    </p>
                  </div>
                )
              )}

            </div>

          </motion.div>

        </Container>
      </section>

      {/* Technology */}
      <section className="border-b border-border/30 py-12 sm:py-14">
        <Container>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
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

              {Object.entries(
                technologies
              ).map(
                ([category, items]) => (
                  <div key={category}>

                    <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
                      {category}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-2">

                      {items.map(
                        (tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1 text-xs text-foreground/80"
                          >
                            {tech}
                          </span>
                        )
                      )}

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