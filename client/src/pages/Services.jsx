import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Layers3,
  Cpu,
  ShieldCheck,
  Sparkles,
  Plus,
} from 'lucide-react';

const servicesData = [
  {
    id: 'software-engineering',
    num: '01',
    eyebrow: 'Build the foundation',
    title: 'Product & Web Engineering',
    shortTitle: 'Web engineering',
    tagline: 'Digital products engineered to do more than just look good.',
    overview:
      'From the first release to the next stage of growth, we build dependable web applications around clear architecture, thoughtful user experiences, and maintainable code.',
    deliverables: [
      'Full-stack React / Next.js web applications',
      'Node.js & Go REST / GraphQL APIs',
      'Database schema design & query optimisation',
      'Automated testing and CI/CD deployment setup',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    timeline: '4–8 weeks',
    icon: Code2,
    visual: 'from-[#d9d2c5] to-[#aaa18f]',
    visualLabel: 'A strong foundation',
    visualNumber: '01',
  },
  {
    id: 'interactive-frontend',
    num: '02',
    eyebrow: 'Make it memorable',
    title: 'Interactive UI & 3D Web',
    shortTitle: 'Interactive experiences',
    tagline: 'Interfaces with a little more character, depth, and intention.',
    overview:
      'We bring products to life with expressive visual systems, considered motion, and interactive experiences that make complex ideas easier to explore.',
    deliverables: [
      'Custom design systems and component libraries',
      'Interactive 3D product showcases',
      'WebGL visuals and scroll-led storytelling',
      'Core Web Vitals and mobile performance tuning',
    ],
    stack: ['Three.js', 'WebGL', 'Tailwind CSS', 'Framer Motion', 'GLSL'],
    timeline: '3–6 weeks',
    icon: Layers3,
    visual: 'from-[#e0b19a] to-[#b86c4d]',
    visualLabel: 'Designed to engage',
    visualNumber: '02',
  },
  {
    id: 'ai-systems',
    num: '03',
    eyebrow: 'Work smarter',
    title: 'Applied AI & Workflow Automation',
    shortTitle: 'AI & automation',
    tagline: 'Useful automation that gives your team time back.',
    overview:
      'We connect language models and data workflows to the tools your team already uses—turning repetitive tasks into clear, manageable processes.',
    deliverables: [
      'Knowledge bases connected to internal documents',
      'Automated lead routing and support workflows',
      'Internal dashboards with natural-language querying',
      'Usage monitoring, cost controls, and caching',
    ],
    stack: ['OpenAI APIs', 'Claude APIs', 'Python', 'Vector databases', 'Webhooks'],
    timeline: '2–5 weeks',
    icon: Cpu,
    visual: 'from-[#d6d0b8] to-[#9d987c]',
    visualLabel: 'Less repetition',
    visualNumber: '03',
  },
  {
    id: 'cloud-devops',
    num: '04',
    eyebrow: 'Ready for what’s next',
    title: 'Cloud Infrastructure & Scaling',
    shortTitle: 'Cloud & infrastructure',
    tagline: 'The dependable systems behind a product that keeps moving.',
    overview:
      'We help teams create a more reliable path from development to deployment, with infrastructure that is easier to monitor, maintain, and scale.',
    deliverables: [
      'AWS / GCP architecture and cost reviews',
      'Docker containerisation and Kubernetes orchestration',
      'Deployment pipelines and release automation',
      'Uptime monitoring, logging, and alerts',
    ],
    stack: ['AWS', 'Docker', 'Terraform', 'GitHub Actions', 'Cloudflare'],
    timeline: '2–4 weeks',
    icon: ShieldCheck,
    visual: 'from-[#c4c7bb] to-[#7e887d]',
    visualLabel: 'Built to keep running',
    visualNumber: '04',
  },
];

const craftItems = [
  {
    num: '01',
    label: 'Architecture',
    title: 'A thoughtful foundation.',
    description: 'Clear structure, maintainable systems, and code that can evolve with the product.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=85&w=1200&auto=format&fit=crop',
    alt: 'Code displayed on a computer screen',
    className: 'md:col-span-7',
  },
  {
    num: '02',
    label: 'Digital experience',
    title: 'Details that feel considered.',
    description: 'A balance of visual character, interaction, accessibility, and speed.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=85&w=1000&auto=format&fit=crop',
    alt: 'Abstract digital visual artwork',
    className: 'md:col-span-5 md:mt-24',
  },
  {
    num: '03',
    label: 'Infrastructure',
    title: 'Confidence beyond launch.',
    description: 'Deployment workflows and monitoring that help teams move forward with clarity.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=85&w=1200&auto=format&fit=crop',
    alt: 'Analytics dashboard on a computer display',
    className: 'md:col-span-8 md:col-start-3',
  },
];

const engagementModels = [
  {
    num: '01',
    type: 'DEFINED PROJECT',
    title: 'MVP & product launch',
    description:
      'A clear scope, agreed milestones, and a focused delivery plan for a product you are ready to bring into the world.',
    detail: 'Best when the outcome is already defined.',
  },
  {
    num: '02',
    type: 'ONGOING SUPPORT',
    title: 'Dedicated engineering',
    description:
      'Consistent engineering support as your roadmap evolves, with room to prioritise, refine, and ship in stages.',
    detail: 'Best for teams building continuously.',
  },
  {
    num: '03',
    type: 'FOCUSED SPRINT',
    title: 'Audit & improvement',
    description:
      'A targeted engagement to review an existing experience, identify friction, and improve the areas that matter most.',
    detail: 'Best when something needs a closer look.',
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openModel, setOpenModel] = useState(0);
  const activeService = servicesData[activeIndex];
  const ActiveIcon = activeService.icon;

  const selectService = (index) => setActiveIndex(index);
  const goToNextService = () =>
    setActiveIndex((current) => (current + 1) % servicesData.length);
  const goToPreviousService = () =>
    setActiveIndex((current) => (current - 1 + servicesData.length) % servicesData.length);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F2EFE8] text-[#22231F]">
      {/* HERO */}
      <section className="relative px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:px-14 lg:pb-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8B887F] sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#C65D3A]" />
            What we do <span className="text-[#C7C1B6]">/</span> Services & capabilities
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <h1 className="max-w-5xl font-heading text-[clamp(3.5rem,8.6vw,8.6rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
                Good work.
                <br />
                <span className="font-serif font-normal italic text-[#C65D3A]">Built</span> to
                <br className="hidden sm:block" /> move you forward.
              </h1>
            </div>
            <div className="max-w-md pb-2 lg:justify-self-end">
              <p className="text-base leading-7 text-[#68675F] sm:text-lg sm:leading-8">
                We bring strategy, design, and engineering together to create digital
                experiences that solve real problems—and leave room for what comes next.
              </p>
              <a
                href="#services"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#22231F] pb-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]"
              >
                Explore our capabilities <ArrowDown size={15} />
              </a>
            </div>
          </div>

          <div className="relative mt-16 min-h-[300px] overflow-hidden bg-[#292B26] sm:mt-20 sm:min-h-[440px] lg:min-h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=90&w=2200&auto=format&fit=crop"
              alt="Sunlit creative studio workspace"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1F211D]/75 via-[#1F211D]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-8 p-6 text-[#F2EFE8] sm:flex-row sm:items-end sm:p-10 lg:p-14">
              <div className="max-w-xl">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9A184]">
                  From first idea to real-world impact
                </p>
                <p className="font-heading text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">
                  Thoughtful technology.
                  <br />Made for people.
                </p>
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-white/70">
                Veltro Labs <span className="mx-2 text-[#E9A184]">—</span> Capabilities
              </span>
            </div>
            <div className="absolute right-6 top-6 hidden h-20 w-20 items-center justify-center rounded-full border border-white/50 text-[10px] uppercase leading-4 tracking-[0.14em] text-white sm:flex">
              Built with
              <br /> intent
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SELECTOR */}
      <section id="services" className="scroll-mt-24 bg-[#E8E3D9] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C65D3A] sm:text-xs">
                01 — What we bring to the table
              </p>
              <h2 className="max-w-3xl font-heading text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                The right skills.
                <br />
                <span className="font-serif font-normal italic">For the right challenge.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#737067] lg:justify-self-end">
              Every project is different. Choose a discipline to see how we approach the
              work, what it can include, and the tools that help bring it together.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            <div className="border-t border-[#BDB7AB]">
              {servicesData.map((service, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => selectService(index)}
                    aria-pressed={selected}
                    className={`group grid w-full grid-cols-[42px_1fr_24px] items-center gap-3 border-b border-[#BDB7AB] py-6 text-left transition-all duration-300 sm:py-8 ${
                      selected ? 'bg-[#F2EFE8] px-4 sm:px-6' : 'px-1 hover:px-4'
                    }`}
                  >
                    <span className={`font-mono text-xs ${selected ? 'text-[#C65D3A]' : 'text-[#9A958B]'}`}>
                      {service.num}
                    </span>
                    <span>
                      <span className={`block font-heading text-lg font-semibold tracking-[-0.035em] transition-colors sm:text-2xl ${selected ? 'text-[#22231F]' : 'text-[#77746B] group-hover:text-[#22231F]'}`}>
                        {service.title}
                      </span>
                      <span className="mt-1 block max-w-md text-xs leading-5 text-[#89857B] sm:text-sm">
                        {service.tagline}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={19}
                      className={`transition-all duration-300 ${selected ? '-translate-y-1 translate-x-1 text-[#C65D3A]' : 'text-[#A7A195] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#C65D3A]'}`}
                    />
                  </button>
                );
              })}
              <div className="mt-7 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#969084]">
                <span>Select a discipline</span>
                <span>{String(activeIndex + 1).padStart(2, '0')} / 04</span>
              </div>
            </div>

            <div className="relative min-h-[570px] overflow-hidden bg-[#252720] text-[#F2EFE8] sm:min-h-[620px]">
              <div className={`absolute -right-20 -top-24 h-80 w-80 rounded-full bg-gradient-to-br ${activeService.visual} opacity-30 blur-3xl transition-all duration-700`} />
              <div className="relative flex h-full flex-col p-6 sm:p-10 lg:p-12">
                <div className="flex items-start justify-between border-b border-white/15 pb-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#E9A184]/50 text-[#E9A184]">
                      <ActiveIcon size={22} strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-white/45">
                        Discipline {activeService.num}
                      </span>
                      <span className="mt-1 block text-xs text-[#E9A184]">{activeService.eyebrow}</span>
                    </div>
                  </div>
                  <div className="hidden text-right sm:block">
                    <span className="block text-[9px] uppercase tracking-[0.18em] text-white/40">Typical timeline</span>
                    <span className="mt-1 block font-mono text-sm text-[#E9A184]">{activeService.timeline}</span>
                  </div>
                </div>

                <div className="py-8 sm:py-10">
                  <h3 className="max-w-2xl font-heading text-3xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-5xl">
                    {activeService.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                    {activeService.overview}
                  </p>
                </div>

                <div className="grid gap-8 border-t border-white/15 pt-7 sm:grid-cols-[1fr_0.7fr]">
                  <div>
                    <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-white/40">What this can include</p>
                    <ul className="space-y-3">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-xs leading-5 text-white/80 sm:text-sm">
                          <Check size={15} className="mt-0.5 shrink-0 text-[#E9A184]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-white/40">Tools & technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {activeService.stack.map((tech) => (
                        <span key={tech} className="border border-white/15 px-3 py-2 text-[10px] tracking-wide text-white/70">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 border-t border-white/15 pt-5 sm:hidden">
                      <span className="text-[9px] uppercase tracking-[0.18em] text-white/40">Typical timeline</span>
                      <p className="mt-1 font-mono text-sm text-[#E9A184]">{activeService.timeline}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex gap-2">
                    <button type="button" onClick={goToPreviousService} aria-label="Previous service" className="flex h-10 w-10 items-center justify-center border border-white/25 transition-colors hover:bg-white hover:text-[#22231F]">
                      <ArrowLeft size={16} />
                    </button>
                    <button type="button" onClick={goToNextService} aria-label="Next service" className="flex h-10 w-10 items-center justify-center border border-white/25 transition-colors hover:bg-white hover:text-[#22231F]">
                      <ArrowRight size={16} />
                    </button>
                  </div>
                  <Link
                    to={`/contact?service=${activeService.id}`}
                    className="inline-flex items-center justify-center gap-3 bg-[#D36B49] px-6 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#B95435]"
                  >
                    Discuss this service <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CRAFT / VISUAL STORY */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C65D3A] sm:text-xs">
                02 — The way we work
              </p>
              <h2 className="max-w-3xl font-heading text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                Craft matters.
                <br /><span className="font-serif font-normal italic">So does what it solves.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#77746B]">
              Good digital work is more than a polished screen. It is the thinking,
              engineering, and care behind every decision.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-12 md:gap-8">
            {craftItems.map((item) => (
              <article key={item.num} className={`${item.className} group`}>
                <div className="relative h-[260px] overflow-hidden bg-[#D9D3C8] sm:h-[360px] lg:h-[430px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 border border-white/50 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white">
                    {item.num} / {item.label}
                  </span>
                  <ArrowUpRight className="absolute bottom-5 right-5 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" size={24} />
                </div>
                <div className="grid gap-2 border-b border-[#D3CEC3] py-5 sm:grid-cols-[1fr_0.8fr] sm:items-start">
                  <h3 className="font-heading text-xl font-semibold tracking-[-0.04em] sm:text-2xl">{item.title}</h3>
                  <p className="text-sm leading-6 text-[#77746B]">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT */}
      <section className="bg-[#E8E3D9] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C65D3A] sm:text-xs">
                03 — Working together
              </p>
              <h2 className="font-heading text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl">
                A good process.
                <br /><span className="font-serif font-normal italic">A better outcome.</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-[#77746B]">
                Different goals call for different ways of working. We shape the
                engagement around the problem, the people, and the outcome.
              </p>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-3 border-b border-[#22231F] pb-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]">
                Tell us what you’re building <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="border-t border-[#BDB7AB]">
              {engagementModels.map((model, index) => {
                const expanded = openModel === index;
                return (
                  <div key={model.num} className="border-b border-[#BDB7AB]">
                    <button
                      type="button"
                      onClick={() => setOpenModel(expanded ? -1 : index)}
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between gap-5 py-6 text-left sm:py-8"
                    >
                      <span className="flex items-start gap-5 sm:gap-8">
                        <span className="pt-1 font-mono text-xs text-[#C65D3A]">{model.num}</span>
                        <span>
                          <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8E897F]">{model.type}</span>
                          <span className="mt-2 block font-heading text-xl font-semibold tracking-[-0.04em] sm:text-3xl">{model.title}</span>
                        </span>
                      </span>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center border border-[#BDB7AB] transition-all ${expanded ? 'rotate-45 bg-[#C65D3A] text-white' : 'text-[#55544D]'}`}>
                        <Plus size={17} />
                      </span>
                    </button>
                    <div className={`grid transition-all duration-300 ${expanded ? 'grid-rows-[1fr] pb-7 opacity-100' : 'grid-rows-[0fr] pb-0 opacity-0'}`}>
                      <div className="overflow-hidden pl-10 sm:pl-16">
                        <p className="max-w-xl text-sm leading-7 text-[#6F6B62]">{model.description}</p>
                        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C65D3A]">{model.detail}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#252720] px-5 py-24 text-[#F2EFE8] sm:px-8 sm:py-32 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9A184] sm:text-xs">
                Have a challenge in mind?
              </p>
              <h2 className="max-w-4xl font-heading text-5xl font-semibold leading-[0.9] tracking-[-0.07em] sm:text-7xl lg:text-[6.5rem]">
                Let’s make
                <br /><span className="font-serif font-normal italic text-[#E9A184]">something matter.</span>
              </h2>
            </div>
            <Link to="/contact" className="inline-flex w-fit items-center gap-4 border-b border-[#E9A184] pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2EFE8] transition-colors hover:text-[#E9A184]">
              Start a conversation <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/20 pt-5 text-[9px] uppercase tracking-[0.18em] text-white/40 sm:flex-row">
            <span>Veltro Labs — Services & capabilities</span>
            <span>Thoughtful by design. Built with intent.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
