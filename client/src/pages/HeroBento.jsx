import React, { useMemo, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Minus,
  MoveUpRight,
  Asterisk,
  Code2,
  Layers3,
  Workflow,
  Globe2,
  ChevronLeft,
  ChevronRight,
  X,
  Sun,
  Moon,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    id: "01",
    title: "Digital products",
    summary: "Websites, platforms and applications made to do a job beautifully.",
    detail:
      "From a focused marketing website to a complex web application, we bring structure to the idea, design the experience and engineer the product around the people who use it.",
    capabilities: ["Web design & development", "Web applications", "E-commerce", "Product interfaces"],
    icon: Globe2,
  },
  {
    id: "02",
    title: "Software engineering",
    summary: "Thoughtful systems that are dependable, maintainable and ready to grow.",
    detail:
      "We turn business requirements into practical technical systems: clear architecture, well-structured code, integrations and a delivery process that keeps quality visible.",
    capabilities: ["Custom software", "API development", "System integrations", "Modernization"],
    icon: Code2,
  },
  {
    id: "03",
    title: "Intelligent automation",
    summary: "Less repetitive work. Better-connected tools. More room to think.",
    detail:
      "We identify the repetitive parts of a workflow and connect the right tools to remove friction. AI is used where it adds value, not added just to sound impressive.",
    capabilities: ["Workflow automation", "AI integrations", "Internal tools", "Process design"],
    icon: Workflow,
  },
  {
    id: "04",
    title: "Experience & interaction",
    summary: "Interfaces with a point of view, built around clarity and usability.",
    detail:
      "We create visual systems and interactions that make products feel coherent. Motion, 3D and rich interactions are used with restraint and purpose.",
    capabilities: ["UX & UI design", "Design systems", "Interactive websites", "Prototyping"],
    icon: Layers3,
  },
];

const aboutTabs = {
  mission: {
    label: "Our Mission",
    text: "To empower businesses with intelligent digital engineering that automates bottlenecks, clarifies decisions, and drives sustainable growth without unnecessary complexity.",
    points: [
      "Human-centered product engineering",
      "Scalable, secure, and maintainable architecture",
      "Practical AI & automation where it truly adds value",
    ],
  },
  vision: {
    label: "Our Vision",
    text: "To be the go-to engineering partner for ambitious companies—turning raw, complex ideas into calm, intuitive, and dependable software products.",
    points: [
      "Clarity over visual clutter",
      "Long-term technical reliability",
      "Transparent, milestone-driven collaboration",
    ],
  },
  approach: {
    label: "Key Principles",
    text: "We believe the best digital work is not defined by flashy gimmicks, but by how naturally it feels and how confidently it scales in the real world.",
    points: [
      "Architecture decisions made early",
      "Continuous iteration & performance tuning",
      "Measurable business outcomes",
    ],
  },
};

const projects = [
  {
    id: "01",
    title: "Apex / Finance",
    type: "Product interface",
    category: "Product",
    year: "Concept study",
    description: "Making dense financial information feel clear, useful and calm.",
    challenge:
      "Financial dashboards often overwhelm users with raw tables and competing alerts, slowing down everyday decisions.",
    solution:
      "We structured the hierarchy around progressive disclosure, calm typography, and clear visual contrast so key metrics stand out immediately.",
    deliverables: ["Design System", "Interactive Prototype", "Frontend Architecture"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1500&q=85",
    alt: "Financial analytics displayed on a computer screen",
  },
  {
    id: "02",
    title: "Nexus / Intelligence",
    type: "AI experience",
    category: "Product",
    year: "Concept study",
    description: "An interface direction for a more human way to work with intelligent tools.",
    challenge:
      "Most AI tools rely solely on blank chat boxes, leaving users unsure what the system can actually do or verify.",
    solution:
      "A hybrid workspace combining structured controls with contextual AI assistance so humans stay in control of every step.",
    deliverables: ["UX Research", "Interface Direction", "Workflow Mapping"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    alt: "Abstract artificial intelligence visual",
  },
  {
    id: "03",
    title: "Veltro / Systems",
    type: "Infrastructure",
    category: "Engineering",
    year: "Visual exploration",
    description: "A visual study of the systems and infrastructure behind digital products.",
    challenge:
      "Complex backend telemetry and deployment pipelines are often invisible until something breaks in production.",
    solution:
      "A unified observability concept connecting service health, CI/CD status, and latency metrics in a single real-time view.",
    deliverables: ["System Architecture", "Telemetry UI", "API Spec"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85",
    alt: "Rows of illuminated servers in a data centre",
  },
  {
    id: "04",
    title: "Form / Commerce",
    type: "Commerce experience",
    category: "Web",
    year: "Concept study",
    description: "A considered shopping experience where the product gets the attention.",
    challenge:
      "Aggressive popups and cluttered layouts erode brand trust and distract buyers from evaluating the actual product.",
    solution:
      "An editorial storefront with fast filtering, tactile product imagery, and a friction-free single-step checkout flow.",
    deliverables: ["Storefront UI", "Headless Commerce Setup", "Performance Optimization"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    alt: "Online shopping and payment at a laptop",
  },
];

const process = [
  {
    title: "Listen first.",
    kicker: "01 / Understand",
    body: "Before a wireframe or a line of code, we get clear on the business, the people using the product and the problem worth solving.",
    output: "A shared brief, priorities and a clear definition of success.",
  },
  {
    title: "Make a plan.",
    kicker: "02 / Shape",
    body: "We map the experience and technical approach. The important decisions happen early, when they are easier to change.",
    output: "A considered scope, design direction and delivery plan.",
  },
  {
    title: "Build with care.",
    kicker: "03 / Engineer",
    body: "We work in visible stages, test the details and keep the work grounded in the original goals.",
    output: "A working product reviewed against real requirements.",
  },
  {
    title: "Keep it moving.",
    kicker: "04 / Improve",
    body: "Launch is a beginning, not a finish line. We help identify what to improve as the product meets the real world.",
    output: "A stable release and a practical next-step roadmap.",
  },
];

const disciplines = [
  { name: "Frontend", stack: "React · Next.js · TypeScript", note: "Interfaces, performance and accessibility." },
  { name: "Backend", stack: "Node.js · APIs · Databases", note: "Reliable application logic and connected systems." },
  { name: "Cloud", stack: "AWS · Docker · CI/CD", note: "Deployment foundations and operational confidence." },
  { name: "Emerging tech", stack: "AI · Automation · WebGL", note: "New capabilities applied where they make sense." },
];

// Magnetic Wrapper for Buttons
function MagneticWrap({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 250, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

// INFINITE MARQUEE COMPONENT
function MarqueeBanner({ dark }) {
  const items = [
    "Digital Engineering",
    "•",
    "UI/UX Design Systems",
    "•",
    "React & Next.js",
    "•",
    "Intelligent Automation",
    "•",
    "Cloud Architecture",
    "•",
    "Scalable Products",
    "•",
  ];

  return (
    <div
      className={`relative overflow-hidden border-y py-5 ${
        dark ? "border-white/10 bg-[#141410] text-[#F1EDE3]" : "border-[#181815]/10 bg-[#181815] text-[#FAF8F5]"
      }`}
    >
      <div className="flex w-max whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.25em]"
        >
          {[...items, ...items, ...items].map((text, i) => (
            <span key={i} className={text === "•" ? "text-[#D66A43]" : "hover:text-[#D66A43] transition-colors"}>
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function SectionLabel({ number, children, dark = false }) {
  return (
    <div className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] ${dark ? "text-[#C7C1B7]" : "text-[#6E6A63]"}`}>
      <span className="font-mono text-[#D66A43]">{number}</span>
      <span className={`h-px w-8 ${dark ? "bg-white/25" : "bg-[#181815]/20"}`} />
      {children}
    </div>
  );
}

function ServiceList({ dark }) {
  const [open, setOpen] = useState("01");
  return (
    <div className={`border-t ${dark ? "border-white/15" : "border-[#181815]/15"}`}>
      {services.map((service) => {
        const expanded = open === service.id;
        const Icon = service.icon;
        return (
          <article key={service.id} className={`border-b transition-colors ${dark ? `border-white/15 ${expanded ? "bg-white/[0.04]" : ""}` : `border-[#181815]/15 ${expanded ? "bg-white shadow-sm" : "hover:bg-white/60"}`}`}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? "" : service.id)}
              className="grid w-full cursor-pointer grid-cols-[42px_1fr_36px] items-center gap-3 px-3 py-6 text-left sm:grid-cols-[58px_1fr_44px] sm:px-5 sm:py-7"
            >
              <span className="font-mono text-xs text-[#D66A43]">{service.id}</span>
              <span className="flex items-center gap-4">
                <span className={`hidden h-10 w-10 items-center justify-center rounded-lg sm:flex ${dark ? "bg-white/10 text-[#D66A43]" : "bg-[#F4F1EA] text-[#D66A43]"}`}>
                  <Icon size={19} strokeWidth={1.6} />
                </span>
                <span>
                  <span className={`block text-xl font-medium tracking-[-0.04em] sm:text-2xl ${dark ? "text-white" : "text-[#181815]"}`}>{service.title}</span>
                  <span className={`mt-1 block text-xs sm:text-sm ${dark ? "text-[#A6A196]" : "text-[#6E6A63]"}`}>{service.summary}</span>
                </span>
              </span>
              <span className={`ml-auto flex h-9 w-9 items-center justify-center rounded-full border transition ${expanded ? "border-[#D66A43] bg-[#D66A43] text-white" : dark ? "border-white/20 text-white" : "border-[#181815]/20 text-[#181815]"}`}>
                {expanded ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>
            {expanded && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.3 }} className="grid gap-6 pb-7 pl-[54px] pr-4 sm:grid-cols-[1fr_0.8fr] sm:gap-12 sm:pb-8 sm:pl-[96px]">
                <div>
                  <p className={`max-w-xl text-sm leading-7 ${dark ? "text-[#C7C1B7]" : "text-[#4E4B45]"}`}>{service.detail}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <Link to="/services" className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] transition hover:text-[#D66A43] ${dark ? "text-white" : "text-[#181815]"}`}>
                      Explore service <ArrowUpRight size={15} />
                    </Link>
                    <Link to="/contact" state={{ service: service.title }} className="inline-flex items-center gap-2 border-b border-[#D66A43] pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D66A43] transition hover:opacity-80">
                      Discuss this <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
                <div className="flex flex-wrap content-start gap-2">
                  {service.capabilities.map((capability) => (
                    <span key={capability} className={`rounded-sm border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.08em] ${dark ? "border-white/15 bg-white/5 text-[#D1CCC1]" : "border-[#181815]/12 bg-[#FAF8F5] text-[#3F3C36]"}`}>{capability}</span>
                  ))}
                </div>
              </motion.div>
            )}
          </article>
        );
      })}
    </div>
  );
}

// HORIZONTAL SCROLL SHOWCASE FOR WORK SECTION
function HorizontalWorkGallery({ dark }) {
  const targetRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-64%"]);

  return (
    <>
      <section id="work" ref={targetRef} className={`relative border-t ${dark ? "border-white/10 bg-[#1C1B17]" : "border-[#181815]/10 bg-[#FAF8F5]"} lg:h-[260vh]`}>
        <div className="mx-auto flex max-w-[1440px] flex-col justify-center px-5 py-20 sm:px-8 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-hidden lg:px-14 lg:py-10">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.45fr_1.55fr] lg:items-end">
            <SectionLabel number="04" dark={dark}>Selected thinking</SectionLabel>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="max-w-3xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                Different problems. <span className="text-[#D66A43]">Thoughtful solutions.</span>
              </h2>
              <div className="flex items-center gap-4">
                <span className="hidden font-mono text-[11px] uppercase tracking-widest text-[#8D887E] lg:inline">Scroll to glide →</span>
                <Link to="/portfolio" className={`inline-flex shrink-0 items-center gap-2 rounded-sm border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition ${dark ? "border-white/25 text-white hover:border-[#D66A43] hover:bg-[#D66A43]" : "border-[#181815] bg-[#181815] text-white hover:border-[#D66A43] hover:bg-[#D66A43]"}`}>
                  All Work <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <motion.div style={{ x }} className="flex gap-8 will-change-transform">
              {projects.map((project) => (
                <article key={project.id} data-cursor="Inspect" onClick={() => setSelectedProject(project)} className="w-[540px] shrink-0 cursor-pointer">
                  <div className={`group relative overflow-hidden rounded-sm border ${dark ? "border-white/10 bg-[#23221E]" : "border-[#181815]/10 bg-white shadow-sm"}`}>
                    <div className="aspect-[16/10] overflow-hidden">
                      <img src={project.image} alt={project.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]" />
                    </div>
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-sm bg-white/95 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#181815] shadow-sm backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D66A43]" />
                      {project.year}
                    </div>
                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#D66A43] text-white shadow-md transition-transform duration-300 group-hover:rotate-45">
                      <MoveUpRight size={18} />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D66A43]">{project.type}</div>
                      <h3 className={`text-2xl font-medium tracking-[-0.04em] transition-colors hover:text-[#D66A43] ${dark ? "text-white" : "text-[#181815]"}`}>{project.title}</h3>
                      <p className={`mt-1.5 text-sm leading-6 ${dark ? "text-[#B9B4AA]" : "text-[#5C5851]"}`}>{project.description}</p>
                    </div>
                    <span className="pt-1 font-mono text-xs text-[#8D887E]">{project.id}</span>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:hidden">
            {projects.map((project) => (
              <article key={project.id} onClick={() => setSelectedProject(project)} className="cursor-pointer">
                <div className={`group relative overflow-hidden rounded-sm border ${dark ? "border-white/10 bg-[#23221E]" : "border-[#181815]/10 bg-white shadow-sm"}`}>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={project.image} alt={project.alt} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#D66A43] text-white">
                    <MoveUpRight size={16} />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D66A43]">{project.type}</div>
                  <h3 className="mt-1 text-2xl font-medium tracking-tight">{project.title}</h3>
                  <p className={`mt-1 text-sm ${dark ? "text-[#B9B4AA]" : "text-[#5C5851]"}`}>{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 hidden h-[2px] w-full overflow-hidden bg-current/10 lg:block">
            <motion.div style={{ scaleX: smoothProgress, transformOrigin: "left" }} className="h-full w-full bg-[#D66A43]" />
          </div>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border p-6 shadow-2xl sm:p-8 ${dark ? "border-white/15 bg-[#1C1B17] text-[#F1EDE3]" : "border-[#181815]/15 bg-[#FAF8F5] text-[#181815]"}`} onClick={(e) => e.stopPropagation()}>
            <div className={`mb-6 flex items-center justify-between border-b pb-4 ${dark ? "border-white/15" : "border-[#181815]/15"}`}>
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D66A43]">
                <span>{selectedProject.id}</span><span>/</span><span>{selectedProject.type}</span><span>•</span><span>{selectedProject.year}</span>
              </div>
              <button type="button" aria-label="Close modal" onClick={() => setSelectedProject(null)} className={`flex h-9 w-9 cursor-pointer items-center justify-center border transition hover:border-[#D66A43] hover:bg-[#D66A43] hover:text-white ${dark ? "border-white/20 text-white" : "border-[#181815]/20 text-[#181815]"}`}>
                <X size={16} />
              </button>
            </div>
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm">
              <img src={selectedProject.image} alt={selectedProject.alt} className="h-full w-full object-cover" />
            </div>
            <h3 className="mt-6 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">{selectedProject.title}</h3>
            <p className={`mt-2 text-sm leading-6 ${dark ? "text-[#B9B4AA]" : "text-[#5C5851]"}`}>{selectedProject.description}</p>
            <div className={`mt-6 grid gap-6 border-t pt-6 sm:grid-cols-2 ${dark ? "border-white/15" : "border-[#181815]/15"}`}>
              <div>
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D66A43]">The Problem</h4>
                <p className={`mt-2 text-sm leading-6 ${dark ? "text-[#D1CCC1]" : "text-[#3F3C36]"}`}>{selectedProject.challenge}</p>
              </div>
              <div>
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D66A43]">Our Direction</h4>
                <p className={`mt-2 text-sm leading-6 ${dark ? "text-[#D1CCC1]" : "text-[#3F3C36]"}`}>{selectedProject.solution}</p>
              </div>
            </div>
            <div className={`mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-6 ${dark ? "border-white/15" : "border-[#181815]/15"}`}>
              <div className="flex flex-wrap gap-2">
                {selectedProject.deliverables.map((item) => (
                  <span key={item} className={`border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] ${dark ? "border-white/15 text-[#C7C1B7]" : "border-[#181815]/15 bg-white text-[#3F3C36]"}`}>{item}</span>
                ))}
              </div>
              <Link to="/contact" state={{ project: selectedProject.title }} onClick={() => setSelectedProject(null)} className="inline-flex items-center gap-2 rounded-sm bg-[#D66A43] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#181815]">
                Build something similar <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}

function ProcessFeature({ dark }) {
  const [active, setActive] = useState(0);
  const current = process[active];
  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
      <motion.div key={active} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className={`flex flex-col justify-between rounded-sm border p-7 sm:p-9 ${dark ? "border-white/15 bg-white/[0.03]" : "border-[#181815]/10 bg-white shadow-sm"}`}>
        <div>
          <div className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D66A43]">{current.kicker}</div>
          <h3 className={`max-w-md text-3xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-5xl ${dark ? "text-white" : "text-[#181815]"}`}>{current.title}</h3>
          <p className={`mt-5 max-w-md text-sm leading-7 ${dark ? "text-[#AAA69D]" : "text-[#5C5851]"}`}>{current.body}</p>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-current/10 pt-5">
          <span className="font-mono text-xs text-[#8D887E]">Step 0{active + 1} / 0{process.length}</span>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous step" onClick={() => setActive((active + process.length - 1) % process.length)} className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border transition hover:border-[#D66A43] hover:bg-[#D66A43] hover:text-white ${dark ? "border-white/20 text-white" : "border-[#181815]/20 text-[#181815]"}`}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" aria-label="Next step" onClick={() => setActive((active + 1) % process.length)} className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border transition hover:border-[#D66A43] hover:bg-[#D66A43] hover:text-white ${dark ? "border-white/20 text-white" : "border-[#181815]/20 text-[#181815]"}`}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>

      <div className={`border-t ${dark ? "border-white/15" : "border-[#181815]/15"}`}>
        {process.map((item, index) => (
          <button type="button" key={item.kicker} onClick={() => setActive(index)} aria-pressed={active === index} className={`grid w-full cursor-pointer grid-cols-[42px_1fr_20px] items-center gap-3 border-b px-3 py-5 text-left transition sm:grid-cols-[56px_1fr_24px] sm:py-6 ${dark ? `border-white/15 ${active === index ? "bg-white/[0.04] text-white" : "text-[#88847C] hover:text-white"}` : `border-[#181815]/15 ${active === index ? "bg-white text-[#181815] shadow-xs" : "text-[#6E6A63] hover:bg-white/60 hover:text-[#181815]"}`}`}>
            <span className="font-mono text-xs text-[#D66A43]">0{index + 1}</span>
            <span>
              <span className="block text-lg font-medium tracking-tight sm:text-xl">{item.title}</span>
              {active === index && <span className={`mt-2 block max-w-lg text-xs leading-6 ${dark ? "text-[#AAA69D]" : "text-[#5C5851]"}`}>Outcome: {item.output}</span>}
            </span>
            <ArrowUpRight size={16} className={active === index ? "text-[#D66A43]" : ""} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [activeTab, setActiveTab] = useState("mission");

  const scrollToAbout = () => {
    document.getElementById("about-intro")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className={`w-full transition-colors duration-300 ${dark ? "bg-[#171713] text-[#F1EDE3]" : "bg-[#FAF8F5] text-[#181815]"}`}>
      {/* Floating Theme Switcher */}
      <div className="fixed bottom-5 right-5 z-40">
        <MagneticWrap strength={0.3}>
          <button type="button" onClick={() => setDark((prev) => !prev)} aria-label="Toggle color theme" className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] shadow-lg backdrop-blur-md transition ${dark ? "border-white/20 bg-[#24231F]/90 text-[#F1EDE3] hover:border-[#D66A43]" : "border-[#181815]/15 bg-white/95 text-[#181815] hover:border-[#D66A43]"}`}>
            {dark ? <><Sun size={14} className="text-[#D66A43]" /><span>Light Mode</span></> : <><Moon size={14} className="text-[#D66A43]" /><span>Dark Mode</span></>}
          </button>
        </MagneticWrap>
      </div>

      {/* 01 / HERO */}
      <section className={`relative overflow-hidden ${dark ? "bg-[#171713] text-[#F1EDE3]" : "bg-[#FAF8F5] text-[#181815]"}`}>
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-8 sm:pt-32 lg:px-14 lg:pt-36">
          <div className={`mb-10 flex items-center justify-between border-b pb-4 ${dark ? "border-white/20" : "border-[#181815]/15"}`}>
            <SectionLabel number="01" dark={dark}>Independent digital engineering</SectionLabel>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#7A756D] sm:block">Ideas into working things / Est. 2024</span>
          </div>

          <div className="relative">
            <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="relative z-10 max-w-[1100px] text-[clamp(3.6rem,10vw,9.2rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
              We make
              <br />
              <span className="ml-[8vw] text-[#D66A43]">technology</span>
              <br />
              <span className="ml-[20vw]">make sense<span className="text-[#D66A43]">.</span></span>
            </motion.h1>

            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }} className={`mt-12 grid gap-8 border-t pt-6 sm:grid-cols-[1fr_1.2fr] lg:ml-[46%] lg:mt-16 ${dark ? "border-white/20" : "border-[#181815]/15"}`}>
              <p className={`max-w-xs text-xs font-medium uppercase leading-6 tracking-[0.12em] ${dark ? "text-[#A6A196]" : "text-[#6E6A63]"}`}>
                Veltro Labs is a digital engineering studio for businesses with somewhere to go.
              </p>
              <div>
                <p className={`max-w-lg text-base leading-7 sm:text-lg ${dark ? "text-[#D1CCC1]" : "text-[#3F3C36]"}`}>
                  We turn ambitious ideas into useful digital products, carefully designed experiences and dependable software. No unnecessary complexity. Just good thinking, made real.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <MagneticWrap strength={0.25}>
                    <Link to="/contact" data-cursor="Let's Go" className="inline-flex items-center gap-3 rounded-sm bg-[#D66A43] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#181815]">
                      Start a conversation <ArrowUpRight size={16} />
                    </Link>
                  </MagneticWrap>
                  <button type="button" onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })} className={`inline-flex cursor-pointer items-center gap-2 border-b pb-1 text-xs font-semibold uppercase tracking-[0.16em] transition hover:border-[#D66A43] hover:text-[#D66A43] ${dark ? "border-white/30 text-[#F1EDE3]" : "border-[#181815]/30 text-[#181815]"}`}>
                    See selected work <ArrowDownRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="relative mt-16 sm:mt-20">
            <div className="absolute -left-2 top-5 z-10 hidden -rotate-90 origin-left text-[9px] font-semibold uppercase tracking-[0.25em] text-[#7A756D] md:block">Curiosity / Craft / Code</div>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-sm shadow-sm sm:col-span-9">
                <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85" alt="Workspace" fetchPriority="high" className="h-[260px] w-full object-cover sm:h-[430px] lg:h-[510px]" />
              </div>
              <button type="button" data-cursor="Scroll" onClick={scrollToAbout} className="group col-span-4 flex cursor-pointer flex-col justify-between rounded-sm bg-[#D66A43] p-4 text-left text-white shadow-sm transition hover:bg-[#C25A34] sm:col-span-3 sm:p-7">
                <Asterisk size={27} strokeWidth={1.4} className="transition-transform duration-500 group-hover:rotate-90" />
                <div>
                  <div className="mb-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/80">Our point of view</div>
                  <p className="text-xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-3xl lg:text-4xl">Useful beats flashy. Every time.</p>
                </div>
                <div className="flex w-full items-center justify-between border-t border-white/25 pt-3 text-[9px] font-semibold uppercase tracking-[0.15em]">
                  <span>Scroll to explore</span>
                  <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INFINITE MARQUEE BANNER ADDED HERE */}
      <MarqueeBanner dark={dark} />

      {/* 02 / ABOUT + TABS */}
      <section id="about-intro" className={`border-t px-5 py-24 sm:px-8 lg:px-14 lg:py-32 ${dark ? "border-white/10 bg-[#1C1B17]" : "border-[#181815]/10 bg-white"}`}>
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr]">
            <SectionLabel number="02" dark={dark}>A little about us</SectionLabel>
            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <p className="max-w-4xl text-3xl font-medium leading-[1.15] tracking-[-0.05em] sm:text-4xl lg:text-5xl">
                Technology should solve something. We bring <span className="text-[#D66A43]">clear thinking, considered design</span> and engineering together to make that happen.
              </p>

              <div className={`mt-12 grid gap-8 rounded-sm border p-6 sm:p-8 lg:grid-cols-[0.42fr_0.58fr] ${dark ? "border-white/15 bg-[#171713]" : "border-[#181815]/10 bg-[#FAF8F5]"}`}>
                <div className="flex flex-col gap-3">
                  {Object.entries(aboutTabs).map(([key, item]) => (
                    <button key={key} type="button" onClick={() => setActiveTab(key)} className={`flex cursor-pointer items-center justify-between rounded-sm px-5 py-4 text-left text-sm font-semibold transition ${activeTab === key ? "bg-[#D66A43] text-white shadow-sm" : dark ? "border border-white/15 bg-white/5 text-[#C7C1B7] hover:border-[#D66A43]" : "border border-[#181815]/10 bg-white text-[#181815] hover:border-[#D66A43]"}`}>
                      <span>{item.label}</span>
                      <ArrowUpRight size={16} />
                    </button>
                  ))}
                </div>

                <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className="flex flex-col justify-between">
                  <div>
                    <p className={`text-base leading-7 ${dark ? "text-[#D1CCC1]" : "text-[#3F3C36]"}`}>{aboutTabs[activeTab].text}</p>
                    <ul className="mt-5 space-y-2.5">
                      {aboutTabs[activeTab].points.map((pt) => (
                        <li key={pt} className={`flex items-center gap-2.5 text-sm font-medium ${dark ? "text-[#F1EDE3]" : "text-[#181815]"}`}>
                          <CheckCircle2 size={16} className="shrink-0 text-[#D66A43]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-current/10 pt-4">
                    <Link to="/about" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D66A43] transition hover:opacity-80">
                      More about our studio <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 03 / SERVICES */}
      <section id="services" className={`px-5 py-24 sm:px-8 lg:px-14 lg:py-32 ${dark ? "bg-[#171713]" : "bg-[#F3EFE6]"}`}>
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
            <SectionLabel number="03" dark={dark}>What we bring to the table</SectionLabel>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2 className="max-w-2xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                Good work starts with the <span className="text-[#D66A43]">right questions.</span>
              </h2>
              <p className={`max-w-xs text-xs leading-6 ${dark ? "text-[#A6A196]" : "text-[#6E6A63]"}`}>Explore a discipline to see how we can help.</p>
            </div>
          </div>
          <ServiceList dark={dark} />
        </div>
      </section>

      {/* 04 / STICKY HORIZONTAL SCROLL WORK SHOWCASE */}
      <HorizontalWorkGallery dark={dark} />

      {/* 05 / PROCESS */}
      <section className={`border-t px-5 py-24 sm:px-8 lg:px-14 lg:py-32 ${dark ? "border-white/10 bg-[#171713]" : "border-[#181815]/10 bg-[#F3EFE6]"}`}>
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
            <SectionLabel number="05" dark={dark}>From first thought to launch</SectionLabel>
            <div>
              <h2 className="max-w-3xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                A good process makes room for <span className="text-[#D66A43]">great work.</span>
              </h2>
              <p className={`mt-5 max-w-lg text-sm leading-7 ${dark ? "text-[#AAA69D]" : "text-[#5C5851]"}`}>No mystery handoffs. No building for the sake of building. Here's how we move an idea forward.</p>
            </div>
          </div>
          <ProcessFeature dark={dark} />
        </div>
      </section>

      {/* 06 / TECHNICAL APPROACH */}
      <section className={`border-t px-5 py-24 sm:px-8 lg:px-14 lg:py-32 ${dark ? "border-white/10 bg-[#1C1B17]" : "border-[#181815]/10 bg-white"}`}>
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <SectionLabel number="06" dark={dark}>Under the hood</SectionLabel>
            <h2 className="mt-8 text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
              Tools are important. <span className="text-[#D66A43]">Judgement is more important.</span>
            </h2>
            <p className={`mt-6 max-w-md text-sm leading-7 ${dark ? "text-[#A6A196]" : "text-[#5C5851]"}`}>
              We choose technologies to fit the problem, not the other way around. Our stack is flexible, modern and selected for the work at hand.
            </p>
            <Link to="/solutions" className="mt-7 inline-flex items-center gap-2 border-b border-[#D66A43] pb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D66A43] transition hover:opacity-80">
              See industry solutions <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className={`border-t ${dark ? "border-white/15" : "border-[#181815]/15"}`}>
            {disciplines.map((item, index) => (
              <motion.div key={item.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.08 }} className={`grid gap-3 border-b py-6 sm:grid-cols-[0.7fr_1.3fr] sm:items-center ${dark ? "border-white/15" : "border-[#181815]/15"}`}>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[10px] text-[#D66A43]">0{index + 1}</span>
                  <h3 className="text-xl font-medium tracking-tight">{item.name}</h3>
                </div>
                <div className="sm:pl-6">
                  <p className={`text-sm font-semibold ${dark ? "text-white" : "text-[#181815]"}`}>{item.stack}</p>
                  <p className={`mt-1 text-xs ${dark ? "text-[#A6A196]" : "text-[#6E6A63]"}`}>{item.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 / CONTACT CTA BANNER */}
      <section className="relative overflow-hidden bg-[#D66A43] px-5 py-24 text-white sm:px-8 lg:px-14 lg:py-32">
        <div className="absolute -right-20 -top-28 select-none text-[24rem] font-semibold leading-none tracking-[-0.12em] text-black/[0.08]">V</div>
        <div className="relative mx-auto max-w-[1320px]">
          <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85">
            <span className="font-mono">07</span>
            <span className="h-px w-8 bg-white/40" />
            <span>Your move</span>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-4xl text-5xl font-semibold leading-[0.88] tracking-[-0.075em] sm:text-7xl lg:text-[7.5rem]">
                Have a good<br />problem for us?
              </h2>
              <p className="mt-8 max-w-md text-sm leading-7 text-white/85">
                Tell us what you're trying to make, fix or figure out. We'll take it from there.
              </p>
            </div>
            <MagneticWrap strength={0.35}>
              <Link to="/contact" data-cursor="Start" className="group flex h-28 w-28 items-center justify-center rounded-full bg-[#181815] text-white shadow-lg transition hover:bg-white hover:text-[#181815] sm:h-36 sm:w-36">
                <span className="flex flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Let's talk <ArrowUpRight size={22} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </Link>
            </MagneticWrap>
          </div>
          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-white/25 pt-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/80 sm:flex-row">
            <span>Veltro Labs / Digital engineering studio</span>
            <span>Good thinking. Carefully made.</span>
          </div>
        </div>
      </section>
    </main>
  );
}