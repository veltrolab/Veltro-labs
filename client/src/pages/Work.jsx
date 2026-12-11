import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
} from "lucide-react";

const projectsData = [
  {
    id: "project-apex",
    title: "Project Apex",
    client: "Institutional Finance Concept",
    category: "Fintech & SaaS",
    year: "2026",
    number: "01",
    accent: "Market Intelligence",
    summary:
      "A high-clarity trading environment designed to make complex market information feel immediate, calm and actionable.",
    challenge:
      "Dense market information can become difficult to scan when every data point competes for attention. The interface needed to make fast-moving information easier to understand without adding visual noise.",
    solution:
      "A focused dashboard concept built around clear hierarchy, compact data visualisation and a responsive layout. The visual system prioritises legibility, useful density and quick access to key actions.",
    stack: ["React", "Three.js", "WebGL", "Node.js", "Redis"],
    image:
      "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=1600&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "nexus-core",
    title: "Nexus Core AI",
    client: "Logistics Automation Concept",
    category: "AI & Automation",
    year: "2026",
    number: "02",
    accent: "Intelligent Workflows",
    summary:
      "An operations workspace that brings documents, shipment updates and AI-assisted decisions into one connected view.",
    challenge:
      "When teams work across manifests, invoices and shipment updates, important details can get buried between disconnected tools and manual checks.",
    solution:
      "A unified operations interface concept with document review states, contextual AI assistance and a clear human approval step for important decisions.",
    stack: ["Python", "LLM Workflows", "PostgreSQL", "React", "Docker"],
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "kinetix-studio",
    title: "Kinetix Spatial",
    client: "Interactive Product Concept",
    category: "WebGL & 3D",
    year: "2025",
    number: "03",
    accent: "Spatial Commerce",
    summary:
      "A browser-based product configurator exploring how spatial interfaces can make technical products easier to understand.",
    challenge:
      "Static specification sheets rarely help buyers understand how a modular product looks, fits together or changes when configured.",
    solution:
      "An immersive product-viewing concept combining a clear configuration panel with a large interactive 3D stage and concise product information.",
    stack: ["Three.js", "GLSL", "TypeScript", "Tailwind CSS"],
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "veltro-cloud-mesh",
    title: "Aether Cloud Mesh",
    client: "Cloud Infrastructure Concept",
    category: "Fintech & SaaS",
    year: "2025",
    number: "04",
    accent: "Cloud Systems",
    summary:
      "A calm observability workspace for understanding infrastructure health across regions, services and deployments.",
    challenge:
      "Infrastructure dashboards often expose large amounts of technical information without making the most important signals obvious.",
    solution:
      "A monitoring interface concept that organises service health, deployment activity and regional status into a single, scannable workspace.",
    stack: ["AWS", "Kubernetes", "Terraform", "Go", "React"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "synth-voice-ops",
    title: "Veridian Voice",
    client: "Conversational Support Concept",
    category: "AI & Automation",
    year: "2026",
    number: "05",
    accent: "Conversational Interfaces",
    summary:
      "A voice-first support experience that makes scheduling and common service requests feel more natural.",
    challenge:
      "Traditional support journeys can make simple requests feel slow, especially when users have to navigate long forms or wait for an available person.",
    solution:
      "A conversational experience concept with clear hand-off points, readable conversation history and human review for sensitive actions.",
    stack: ["Node.js", "WebSockets", "Vector Search", "TypeScript"],
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "monolith-commerce",
    title: "Monolith Storefront",
    client: "Premium Commerce Concept",
    category: "WebGL & 3D",
    year: "2025",
    number: "06",
    accent: "Digital Retail",
    summary:
      "An editorial commerce direction for a premium audio brand, pairing product storytelling with a distinctive digital stage.",
    challenge:
      "A standard storefront can make a considered, design-led product feel interchangeable with everything else in the category.",
    solution:
      "A bespoke storefront concept built around oversized product imagery, considered typography, purposeful product details and a smooth path to purchase.",
    stack: ["Next.js", "WebGL", "Tailwind CSS", "Stripe", "GraphQL"],
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1600&auto=format&fit=crop",
  },
];

const categories = [
  "All Work",
  "Fintech & SaaS",
  "WebGL & 3D",
  "AI & Automation",
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState("All Work");
  const [activeProject, setActiveProject] = useState(null);

  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    restDelta: 0.001,
  });

  const featuredProject = projectsData[0];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All Work") {
      return projectsData;
    }

    return projectsData.filter(
      (project) => project.category === selectedCategory
    );
  }, [selectedCategory]);

  const activeIndex = activeProject
    ? projectsData.findIndex(
        (project) => project.id === activeProject.id
      )
    : -1;

  const changeProject = (direction) => {
    const nextIndex =
      (activeIndex + direction + projectsData.length) %
      projectsData.length;

    setActiveProject(projectsData[nextIndex]);
  };

  // Modal keyboard controls and background scroll lock
  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }

      if (event.key === "ArrowRight") {
        changeProject(1);
      }

      if (event.key === "ArrowLeft") {
        changeProject(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject, activeIndex]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F2EFE8] text-[#252720]">

      {/* SCROLL PROGRESS */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left bg-[#C65D3A]"
      />

      {/* HERO SECTION */}
      <section className="relative px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:px-14 lg:pb-28">

        <div className="mx-auto max-w-[1440px]">

          <div className="mb-12 flex items-center justify-between gap-5">

            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A887F]">
              Veltro Labs / Selected explorations
            </p>

            <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A887F] sm:flex">
              <span className="h-2 w-2 rounded-full bg-[#C65D3A]" />
              Independent concepts & builds
            </span>

          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">

            <div className="lg:col-span-9">

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="mb-6 text-sm text-[#77766D]"
              >
                A closer look at how we think, design and build.
              </motion.p>

              <div className="overflow-hidden">

                <motion.h1
                  initial={shouldReduceMotion ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-heading text-[clamp(4rem,12vw,11.5rem)] font-medium leading-[0.82] tracking-[-0.085em]"
                >
                  Selected
                </motion.h1>

              </div>

              <div className="flex items-end gap-4 overflow-hidden">

                <motion.h1
                  initial={shouldReduceMotion ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-heading text-[clamp(4rem,12vw,11.5rem)] font-medium leading-[0.9] tracking-[-0.085em] text-[#C65D3A]"
                >
                  work.
                </motion.h1>

                <motion.span
                  initial={{ opacity: 0, rotate: -20 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="mb-2 hidden font-mono text-xs text-[#8A887F] sm:block"
                >
                  ( 01 — 06 )
                </motion.span>

              </div>

            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="lg:col-span-3 lg:pb-3"
            >

              <p className="max-w-sm text-base leading-7 text-[#66665E] sm:text-lg">
                Digital experiences shaped around real problems. A collection
                of interface directions, product explorations and engineering
                ideas.
              </p>

              <a
                href="#projects"
                className="mt-7 inline-flex items-center gap-3 border-b border-[#252720]/30 pb-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]"
              >
                Explore the work
                <ArrowDownRight size={16} />
              </a>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ANIMATED MARQUEE */}
      <div className="overflow-hidden border-y border-[#252720]/15 py-5">

        <motion.div
          animate={shouldReduceMotion ? {} : { x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max"
        >

          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[10px] uppercase tracking-[0.24em] text-[#77766D] sm:gap-12 sm:text-xs"
            >

              {[
                "Strategy",
                "Digital Craft",
                "Engineering",
                "Experiments",
                "Technology",
              ].map((item) => (
                <React.Fragment key={`${copy}-${item}`}>
                  <span>{item}</span>
                  <span className="text-[#C65D3A]">✳</span>
                </React.Fragment>
              ))}

            </div>
          ))}

        </motion.div>

      </div>

      {/* FEATURED PROJECT */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14">

        <div className="mx-auto max-w-[1440px]">

          <div className="mb-7 flex items-center justify-between">

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A887F]">
              01 / In the spotlight
            </p>

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A887F]">
              Featured exploration
            </p>

          </div>

          <motion.button
            type="button"
            onClick={() => setActiveProject(featuredProject)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            className="group grid w-full overflow-hidden bg-[#E7E2D8] text-left lg:grid-cols-2"
          >

            <div className="relative min-h-[300px] overflow-hidden sm:min-h-[480px]">

              <motion.img
                src={featuredProject.image}
                alt={featuredProject.title}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                transition={{ duration: 1.1 }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              <span className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                {featuredProject.accent}
              </span>

              <span className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#252720]">
                <ArrowUpRight size={20} />
              </span>

            </div>

            <div className="flex flex-col justify-between p-7 sm:p-12 lg:p-14">

              <div>

                <div className="mb-10 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A887F]">
                  <span>{featuredProject.category}</span>
                  <span>{featuredProject.year} / {featuredProject.number}</span>
                </div>

                <h2 className="max-w-xl font-heading text-4xl font-medium leading-[0.98] tracking-[-0.055em] sm:text-6xl">
                  {featuredProject.title}
                  <span className="block text-[#C65D3A]">
                    reimagined.
                  </span>
                </h2>

                <p className="mb-8 mt-7 max-w-lg text-sm leading-7 text-[#66665E] sm:text-base">
                  {featuredProject.summary}
                </p>

              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#252720]/15 pt-5">

                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#77766D]">
                  View project notes
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C65D3A] text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>

              </div>

            </div>

          </motion.button>

        </div>

      </section>

      {/* PROJECT ARCHIVE */}
      <section
        id="projects"
        className="bg-[#E8E4DB] px-5 py-20 sm:px-8 sm:py-28 lg:px-14"
      >

        <div className="mx-auto max-w-[1440px]">

          <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">

            <div className="lg:col-span-5">

              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A887F]">
                02 / The archive
              </p>

              <h2 className="font-heading text-4xl font-medium tracking-[-0.06em] sm:text-6xl">
                Ideas into
                <span className="text-[#C65D3A]"> interfaces.</span>
              </h2>

            </div>

            <p className="max-w-md text-sm leading-7 text-[#77766D] lg:col-span-4 lg:col-start-9">
              Browse a selection of concept builds across product design,
              intelligent systems and interactive experiences.
            </p>

          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 flex flex-col gap-5 border-y border-[#252720]/15 py-5 md:flex-row md:items-center md:justify-between">

            <div className="flex flex-wrap gap-2">

              {categories.map((category) => {
                const selected = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.14em] transition-all duration-300 ${
                      selected
                        ? "border-[#252720] bg-[#252720] text-[#F2EFE8]"
                        : "border-[#252720]/20 text-[#77766D] hover:border-[#C65D3A] hover:text-[#C65D3A]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}

            </div>

            <motion.span
              key={filteredProjects.length}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A887F]"
            >
              {String(filteredProjects.length).padStart(2, "0")} Projects
            </motion.span>

          </div>

          {/* ANIMATED PROJECT GRID */}
          <motion.div
            layout
            className="grid gap-x-7 gap-y-14 md:grid-cols-2 xl:grid-cols-3"
          >

            <AnimatePresence mode="popLayout">

              {filteredProjects.map((project, index) => (

                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProject(project)}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 28 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: 18,
                    transition: { duration: 0.18 },
                  }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : index * 0.045,
                  }}
                  className="group text-left"
                >

                  <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-[#D8D2C7]">

                    <motion.img
                      src={project.image}
                      alt={project.title}
                      whileHover={
                        shouldReduceMotion ? {} : { scale: 1.07 }
                      }
                      transition={{ duration: 0.9 }}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-[#252720]/0 transition-colors duration-500 group-hover:bg-[#252720]/10" />

                    <span className="absolute left-4 top-4 bg-[#F2EFE8] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#77766D]">
                      {project.category}
                    </span>

                    <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#C65D3A] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={17} />
                    </span>

                  </div>

                  <div className="flex items-center justify-between border-b border-[#252720]/15 pb-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8A887F]">
                    <span>{project.client}</span>
                    <span>{project.number} / 06</span>
                  </div>

                  <div className="flex items-start justify-between gap-4 pt-4">

                    <div>

                      <h3 className="font-heading text-2xl font-medium tracking-[-0.04em] transition-colors duration-300 group-hover:text-[#C65D3A]">
                        {project.title}
                      </h3>

                      <p className="mt-2 max-w-sm text-sm leading-6 text-[#77766D]">
                        {project.summary}
                      </p>

                    </div>

                    <span className="mt-1 shrink-0 font-mono text-[10px] text-[#8A887F]">
                      {project.year}
                    </span>

                  </div>

                </motion.button>

              ))}

            </AnimatePresence>

          </motion.div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24 sm:px-8 sm:py-32 lg:px-14">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          className="mx-auto max-w-[1440px]"
        >

          <div className="grid gap-10 border-t border-[#252720]/20 pt-10 lg:grid-cols-12 lg:items-end">

            <div className="lg:col-span-8">

              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C65D3A]">
                03 / Your turn
              </p>

              <h2 className="max-w-4xl font-heading text-5xl font-medium leading-[0.94] tracking-[-0.065em] sm:text-7xl lg:text-8xl">
                Have a good
                <span className="text-[#C65D3A]"> problem?</span>
                <br />
                Let’s build.
              </h2>

            </div>

            <div className="lg:col-span-4 lg:pb-2">

              <p className="mb-7 max-w-sm text-sm leading-7 text-[#77766D]">
                Tell us what you are trying to make better. We’ll help shape
                the next steps, from the first idea to a thoughtful digital
                product.
              </p>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 border-b border-[#252720] pb-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]"
              >
                Start a conversation

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C65D3A] text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>

              </Link>

            </div>

          </div>

        </motion.div>

      </section>

      {/* CASE STUDY MODAL */}
      <AnimatePresence>

        {activeProject && (

          <motion.div
            key="project-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-[#252720]/75 p-3 backdrop-blur-md sm:p-6"
          >

            <motion.article
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 40, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.99 }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) => event.stopPropagation()}
              className="my-auto w-full max-w-5xl overflow-hidden bg-[#F2EFE8] text-[#252720] shadow-2xl"
            >

              {/* MODAL IMAGE */}
              <div className="relative h-[260px] overflow-hidden sm:h-[420px]">

                <motion.img
                  key={activeProject.image}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.1 }}
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#252720]/75 via-[#252720]/10 to-transparent" />

                <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white sm:left-8 sm:top-8">
                  <span className="h-2 w-2 rounded-full bg-[#C65D3A]" />
                  Project notes / {activeProject.number}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition-all hover:rotate-90 hover:bg-white hover:text-[#252720] sm:right-8 sm:top-8"
                >
                  <X size={19} />
                </button>

                <div className="absolute bottom-7 left-5 right-5 sm:bottom-10 sm:left-10">

                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                    {activeProject.category} / {activeProject.year}
                  </p>

                  <h2 className="max-w-3xl font-heading text-4xl font-medium leading-[0.95] tracking-[-0.06em] text-white sm:text-7xl">
                    {activeProject.title}
                  </h2>

                </div>

              </div>

              {/* MODAL CONTENT */}
              <div className="p-6 sm:p-10 lg:p-12">

                <div className="grid gap-8 border-b border-[#252720]/15 pb-9 md:grid-cols-12">

                  <div className="md:col-span-7">

                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3A]">
                      The overview
                    </p>

                    <p className="max-w-2xl text-lg leading-8 text-[#55564F] sm:text-xl">
                      {activeProject.summary}
                    </p>

                  </div>

                  <div className="md:col-span-4 md:col-start-9">

                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A887F]">
                      Discipline
                    </p>

                    <p className="text-sm leading-6 text-[#55564F]">
                      {activeProject.accent}
                    </p>

                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A887F]">
                      {activeProject.client}
                    </p>

                  </div>

                </div>

                {/* CHALLENGE AND APPROACH */}
                <div className="grid gap-8 py-9 sm:grid-cols-2">

                  <div>

                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A887F]">
                      01 / The challenge
                    </p>

                    <p className="text-sm leading-7 text-[#55564F]">
                      {activeProject.challenge}
                    </p>

                  </div>

                  <div>

                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3A]">
                      02 / The approach
                    </p>

                    <p className="text-sm leading-7 text-[#55564F]">
                      {activeProject.solution}
                    </p>

                  </div>

                </div>

                {/* TECHNOLOGY */}
                <div className="flex flex-col gap-6 border-t border-[#252720]/15 pt-7 sm:flex-row sm:items-end sm:justify-between">

                  <div>

                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A887F]">
                      Technology direction
                    </p>

                    <div className="flex max-w-2xl flex-wrap gap-2">

                      {activeProject.stack.map((technology) => (

                        <span
                          key={technology}
                          className="border border-[#252720]/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[#66665E]"
                        >
                          {technology}
                        </span>

                      ))}

                    </div>

                  </div>

                  <Link
                    to={`/contact?ref=${activeProject.id}`}
                    onClick={() => setActiveProject(null)}
                    className="inline-flex shrink-0 items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#C65D3A] transition-all hover:gap-5"
                  >
                    Discuss a similar build
                    <ArrowUpRight size={16} />
                  </Link>

                </div>

                {/* PREVIOUS / NEXT */}
                <div className="mt-10 flex items-center justify-between border-t border-[#252720]/15 pt-5">

                  <button
                    type="button"
                    onClick={() => changeProject(-1)}
                    className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#77766D] transition-colors hover:text-[#C65D3A]"
                  >
                    <ArrowLeft size={15} />
                    Previous
                  </button>

                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8A887F]">
                    {activeProject.number} / 06
                  </span>

                  <button
                    type="button"
                    onClick={() => changeProject(1)}
                    className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#77766D] transition-colors hover:text-[#C65D3A]"
                  >
                    Next
                    <ArrowRight size={15} />
                  </button>

                </div>

              </div>

            </motion.article>

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}