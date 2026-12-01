import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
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
    size: "large",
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
    size: "small",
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
    size: "small",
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
    size: "large",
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

function SectionLabel({ number, children, inverse = false }) {
  return (
    <div className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] ${inverse ? "text-[#C7C1B7]" : "text-[#77736C]"}`}>
      <span className="font-mono text-[#C65A35]">{number}</span>
      <span className={`h-px w-8 ${inverse ? "bg-white/25" : "bg-black/20"}`} />
      {children}
    </div>
  );
}

function ServiceList() {
  const [open, setOpen] = useState("01");
  return (
    <div className="border-t border-[#24231F]/20">
      {services.map((service) => {
        const expanded = open === service.id;
        const Icon = service.icon;
        return (
          <article key={service.id} className={`border-b border-[#24231F]/20 transition-colors ${expanded ? "bg-[#EAE6DC]" : ""}`}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? "" : service.id)}
              className="grid w-full cursor-pointer grid-cols-[42px_1fr_36px] items-center gap-3 py-6 text-left sm:grid-cols-[58px_1fr_44px] sm:py-7"
            >
              <span className="font-mono text-xs text-[#C65A35]">{service.id}</span>
              <span className="flex items-center gap-4">
                <Icon size={19} strokeWidth={1.5} className="hidden text-[#8A4A32] sm:block" />
                <span>
                  <span className="block text-xl font-medium tracking-[-0.04em] text-[#22211E] sm:text-2xl">{service.title}</span>
                  <span className="mt-1 block text-xs text-[#77736C] sm:text-sm">{service.summary}</span>
                </span>
              </span>
              <span className={`ml-auto flex h-9 w-9 items-center justify-center rounded-full border transition ${expanded ? "border-[#C65A35] bg-[#C65A35] text-white" : "border-[#24231F]/20 text-[#292722]"}`}>
                {expanded ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>
            {expanded && (
              <div className="grid gap-6 pb-7 pl-[42px] pr-2 sm:grid-cols-[1fr_0.8fr] sm:gap-12 sm:pb-8 sm:pl-[78px]">
                <div>
                  <p className="max-w-xl text-sm leading-7 text-[#5F5B54]">{service.detail}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#22211E] transition hover:text-[#C65A35]"
                    >
                      Explore service <ArrowUpRight size={15} />
                    </Link>
                    <Link
                      to="/contact"
                      state={{ service: service.title }}
                      className="inline-flex items-center gap-2 border-b border-[#C65A35] pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C65A35] transition hover:text-[#22211E]"
                    >
                      Discuss this <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
                <div className="flex flex-wrap content-start gap-2">
                  {service.capabilities.map((capability) => (
                    <span key={capability} className="border border-[#24231F]/15 px-3 py-2 text-[10px] uppercase tracking-[0.08em] text-[#555149]">{capability}</span>
                  ))}
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function WorkGallery() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const filters = ["All", "Product", "Engineering", "Web"];

  const visibleProjects = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5 border-b border-white/20 pb-4">
        <p className="text-xs text-[#B9B4AA]">A selection of directions and explorations</p>
        <div className="flex flex-wrap gap-2" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`cursor-pointer px-3 py-2 text-[10px] uppercase tracking-[0.14em] transition ${filter === item ? "bg-[#D66A43] text-[#171612]" : "border border-white/20 text-[#D4CFC5] hover:border-[#D66A43] hover:text-white"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-x-7 gap-y-12 md:grid-cols-12">
        {visibleProjects.map((project, index) => (
          <article
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className={`cursor-pointer ${project.size === "large" ? "md:col-span-7" : "md:col-span-5"} ${index % 2 === 1 ? "md:mt-20" : ""}`}
          >
            <div className="group relative overflow-hidden bg-[#282722]">
              <div className="aspect-[1.22/1] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045] group-hover:opacity-80"
                />
              </div>
              <div className="absolute left-4 top-4 flex items-center gap-2 bg-[#171612]/85 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D66A43]" />
                {project.year}
              </div>
              <button
                type="button"
                aria-label={`Inspect ${project.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(project);
                }}
                className="absolute bottom-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#D66A43] text-[#171612] transition-transform duration-300 group-hover:rotate-45"
              >
                <MoveUpRight size={18} />
              </button>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#D66A43]">{project.type}</div>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-white transition-colors hover:text-[#D66A43] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-[#B9B4AA]">{project.description}</p>
              </div>
              <span className="pt-1 font-mono text-xs text-[#8D887E]">{project.id}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
        <p className="text-[10px] leading-5 text-[#8F8A80]">
          These are concept explorations created to communicate possible directions. They are not presented as completed client engagements.
        </p>
        <Link
          to="/portfolio"
          className="inline-flex shrink-0 items-center gap-2 border border-white/25 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F1EDE3] transition hover:border-[#D66A43] hover:bg-[#D66A43] hover:text-[#171612]"
        >
          View all work <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Interactive Case Study / Exploration Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#1C1B17] p-6 text-[#F1EDE3] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.18em] text-[#D66A43]">
                <span>{selectedProject.id}</span>
                <span>/</span>
                <span>{selectedProject.type}</span>
                <span>•</span>
                <span>{selectedProject.year}</span>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-[#F1EDE3] transition hover:border-[#D66A43] hover:bg-[#D66A43] hover:text-[#171612]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#282722]">
              <img
                src={selectedProject.image}
                alt={selectedProject.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <h3 className="mt-6 text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">
              {selectedProject.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#B9B4AA]">{selectedProject.description}</p>

            <div className="mt-6 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div>
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D66A43]">The Problem</h4>
                <p className="mt-2 text-sm leading-6 text-[#D1CCC1]">{selectedProject.challenge}</p>
              </div>
              <div>
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D66A43]">Our Direction</h4>
                <p className="mt-2 text-sm leading-6 text-[#D1CCC1]">{selectedProject.solution}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <div className="flex flex-wrap gap-2">
                {selectedProject.deliverables.map((item) => (
                  <span
                    key={item}
                    className="border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-[#C7C1B7]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                to="/contact"
                state={{ project: selectedProject.title }}
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 bg-[#D66A43] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#171612] transition hover:bg-[#F1EDE3]"
              >
                Build something similar <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ProcessFeature() {
  const [active, setActive] = useState(0);
  const current = process[active];
  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <div className="mb-7 text-[10px] uppercase tracking-[0.2em] text-[#C65A35]">{current.kicker}</div>
        <h3 className="max-w-md text-4xl font-medium leading-[1.05] tracking-[-0.05em] text-[#F1EDE3] sm:text-5xl">{current.title}</h3>
        <p className="mt-6 max-w-md text-sm leading-7 text-[#AAA69D]">{current.body}</p>
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            aria-label="Previous step"
            onClick={() => setActive((active + process.length - 1) % process.length)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-white transition hover:border-[#D66A43] hover:bg-[#D66A43] hover:text-[#171612]"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next step"
            onClick={() => setActive((active + 1) % process.length)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-white transition hover:border-[#D66A43] hover:bg-[#D66A43] hover:text-[#171612]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="border-t border-white/20">
        {process.map((item, index) => (
          <button
            type="button"
            key={item.kicker}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={`grid w-full cursor-pointer grid-cols-[42px_1fr_20px] items-center gap-3 border-b border-white/20 py-5 text-left transition sm:grid-cols-[56px_1fr_24px] sm:py-6 ${active === index ? "text-white" : "text-[#88847C] hover:text-white"}`}
          >
            <span className="font-mono text-xs text-[#D66A43]">0{index + 1}</span>
            <span>
              <span className="block text-lg font-medium tracking-tight sm:text-xl">{item.title}</span>
              {active === index && <span className="mt-2 block max-w-lg text-xs leading-6 text-[#AAA69D]">Outcome: {item.output}</span>}
            </span>
            <ArrowUpRight size={16} className={active === index ? "text-[#D66A43]" : ""} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const scrollToAbout = () => {
    const el = document.getElementById("about-intro");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="w-full overflow-hidden bg-[#E9E5DB] text-[#211F1B]">
      {/* HERO */}
      <section className="relative bg-[#171713] text-[#F1EDE3]">
        <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-24 sm:px-8 sm:pt-32 lg:px-14 lg:pt-36">
          <div className="mb-10 flex items-center justify-between border-b border-white/20 pb-4">
            <SectionLabel number="01" inverse>Independent digital engineering</SectionLabel>
            <span className="hidden text-[10px] uppercase tracking-[0.18em] text-[#8F8B82] sm:block">Ideas into working things / Est. 2024</span>
          </div>
          <div className="relative">
            <h1 className="relative z-10 max-w-[1100px] text-[clamp(3.7rem,10vw,9.5rem)] font-semibold leading-[0.84] tracking-[-0.085em]">
              We make
              <br />
              <span className="ml-[8vw] text-[#D66A43]">technology</span>
              <br />
              <span className="ml-[20vw]">make sense<span className="text-[#D66A43]">.</span></span>
            </h1>
            <div className="mt-12 grid gap-8 border-t border-white/20 pt-6 sm:grid-cols-[1fr_1.2fr] lg:ml-[48%] lg:mt-16">
              <p className="max-w-xs text-xs uppercase leading-6 tracking-[0.12em] text-[#A6A196]">
                Veltro Labs is a digital engineering studio for businesses with somewhere to go.
              </p>
              <div>
                <p className="max-w-lg text-base leading-7 text-[#D1CCC1] sm:text-lg">
                  We turn ambitious ideas into useful digital products, carefully designed
                  experiences and dependable software. No unnecessary complexity. Just
                  good thinking, made real.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-4 border-b border-[#D66A43] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F1EDE3] transition hover:text-[#D66A43]"
                  >
                    Start a conversation <ArrowUpRight size={17} className="text-[#D66A43]" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A6A196] transition hover:text-[#F1EDE3]"
                  >
                    See selected work <ArrowDownRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-16 sm:mt-20">
            <div className="absolute -left-2 top-5 z-10 hidden -rotate-90 origin-left text-[9px] uppercase tracking-[0.25em] text-[#B0AA9F] md:block">Curiosity / Craft / Code</div>
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-8 overflow-hidden sm:col-span-9">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85"
                  alt="Thoughtfully designed contemporary creative workspace"
                  fetchPriority="high"
                  className="h-[260px] w-full object-cover sm:h-[430px] lg:h-[510px]"
                />
              </div>
              <button
                type="button"
                onClick={scrollToAbout}
                className="group col-span-4 flex cursor-pointer flex-col justify-between bg-[#C65A35] p-4 text-left text-[#171713] transition hover:bg-[#D66A43] sm:col-span-3 sm:p-7"
              >
                <Asterisk size={27} strokeWidth={1.2} className="transition-transform duration-500 group-hover:rotate-90" />
                <div>
                  <div className="mb-3 text-[9px] font-semibold uppercase tracking-[0.18em]">Our point of view</div>
                  <p className="text-xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-3xl lg:text-4xl">
                    Useful beats flashy. Every time.
                  </p>
                </div>
                <div className="flex w-full items-center justify-between border-t border-black/25 pt-3 text-[9px] font-semibold uppercase tracking-[0.15em]">
                  <span>Scroll to explore</span>
                  <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STATEMENT */}
      <section id="about-intro" className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.55fr_1.45fr] lg:px-14 lg:py-36">
        <SectionLabel number="02">A little about us</SectionLabel>
        <div>
          <p className="max-w-5xl text-3xl font-medium leading-[1.13] tracking-[-0.055em] sm:text-4xl lg:text-6xl">
            Technology should solve something. We bring <span className="text-[#C65A35]">clear thinking, considered design</span> and engineering together to make that happen.
          </p>
          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#211F1B]/20 pt-5 sm:flex-row sm:items-end">
            <p className="max-w-md text-sm leading-7 text-[#68645C]">
              We believe the best digital work is not defined by how many effects it has.
              It is defined by how well it works, how naturally it feels and how confidently
              it can grow.
            </p>
            <Link to="/about" className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#292722] transition hover:text-[#C65A35]">
              Our approach <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#DCD7CC] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
            <SectionLabel number="03">What we bring to the table</SectionLabel>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2 className="max-w-2xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                Good work starts with the <span className="text-[#C65A35]">right questions.</span>
              </h2>
              <p className="max-w-xs text-xs leading-6 text-[#716C63]">Explore a discipline to see how we can help.</p>
            </div>
          </div>
          <ServiceList />
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="bg-[#171713] px-5 py-24 text-[#F1EDE3] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
            <SectionLabel number="04" inverse>Selected thinking</SectionLabel>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2 className="max-w-3xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                Different problems. <span className="text-[#D66A43]">Thoughtful solutions.</span>
              </h2>
              <p className="max-w-xs text-xs leading-6 text-[#A6A196]">A few directions from our digital playground.</p>
            </div>
          </div>
          <WorkGallery />
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#292822] px-5 py-24 text-[#F1EDE3] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
            <SectionLabel number="05" inverse>From first thought to launch</SectionLabel>
            <div>
              <h2 className="max-w-3xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                A good process makes room for <span className="text-[#D66A43]">great work.</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[#AAA69D]">No mystery handoffs. No building for the sake of building. Here's how we move an idea forward.</p>
            </div>
          </div>
          <ProcessFeature />
        </div>
      </section>

      {/* TECHNICAL APPROACH */}
      <section className="bg-[#E9E5DB] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <SectionLabel number="06">Under the hood</SectionLabel>
            <h2 className="mt-8 text-4xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl">
              Tools are important. <span className="text-[#C65A35]">Judgement is more important.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#68645C]">
              We choose technologies to fit the problem, not the other way around.
              Our stack is flexible, modern and selected for the work at hand.
            </p>
            <Link
              to="/solutions"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#C65A35] pb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#211F1B] transition hover:text-[#C65A35]"
            >
              See industry solutions <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="border-t border-[#211F1B]/20">
            {disciplines.map((item, index) => (
              <div key={item.name} className="grid gap-3 border-b border-[#211F1B]/20 py-6 sm:grid-cols-[0.7fr_1.3fr] sm:items-center">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[10px] text-[#C65A35]">0{index + 1}</span>
                  <h3 className="text-xl font-medium tracking-tight">{item.name}</h3>
                </div>
                <div className="sm:pl-6">
                  <p className="text-sm font-medium text-[#292722]">{item.stack}</p>
                  <p className="mt-1 text-xs text-[#777168]">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="relative overflow-hidden bg-[#C65A35] px-5 py-24 text-[#171713] sm:px-8 lg:px-14 lg:py-32">
        <div className="absolute -right-20 -top-28 select-none text-[24rem] font-semibold leading-none tracking-[-0.12em] text-black/[0.055]">V</div>
        <div className="relative mx-auto max-w-[1320px]">
          <SectionLabel number="07">Your move</SectionLabel>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-4xl text-5xl font-semibold leading-[0.88] tracking-[-0.075em] sm:text-7xl lg:text-[7.5rem]">
                Have a good<br />problem for us?
              </h2>
              <p className="mt-8 max-w-md text-sm leading-7 text-black/70">
                Tell us what you're trying to make, fix or figure out. We'll take it from there.
              </p>
            </div>
            <Link to="/contact" className="group flex h-28 w-28 items-center justify-center rounded-full border border-black/40 transition hover:rotate-[-8deg] hover:bg-[#171713] hover:text-[#F1EDE3] sm:h-36 sm:w-36">
              <span className="flex flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em]">
                Let's talk <ArrowUpRight size={22} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          </div>
          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-black/25 pt-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-black/60 sm:flex-row">
            <span>Veltro Labs / Digital engineering studio</span>
            <span>Good thinking. Carefully made.</span>
          </div>
        </div>
      </section>
    </main>
  );
}