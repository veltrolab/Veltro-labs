import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';

const solutionsData = [
  {
    id: 'fintech',
    tabName: 'Fintech & Web3',
    eyebrow: '01 / Financial technology',
    title: 'Financial products built for clarity, speed and trust.',
    subtitle: 'Real-time interfaces and dependable systems for data-heavy financial experiences.',
    description: 'Financial products need to make complex information feel clear. We bring together responsive interfaces, live data visualisation and considered system architecture to help teams build experiences that feel fast, understandable and dependable.',
    features: [
      'Live data interfaces designed to stay responsive',
      'Custom charts and interactive portfolio visualisations',
      'Secure transaction flows and traceable audit logs',
      'Resilient deployment patterns for critical services',
    ],
    stack: ['React', 'Three.js', 'Node.js', 'PostgreSQL', 'Redis'],
    image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Financial data displayed across a digital interface',
    focus: ['Real-time data', 'Security-minded design', 'System resilience'],
  },
  {
    id: 'ai-enterprises',
    tabName: 'AI & SaaS',
    eyebrow: '02 / Intelligent products',
    title: 'Make intelligent software useful in the real world.',
    subtitle: 'Scalable SaaS foundations and AI workflows designed around actual business needs.',
    description: 'An AI feature is only valuable when it fits naturally into the product around it. We help shape connected workflows, knowledge retrieval experiences and scalable application foundations that make complex capabilities easier to use and maintain.',
    features: [
      'Knowledge retrieval workflows connected to internal content',
      'Support routing and document-processing automation',
      'Multi-tenant application and data architecture',
      'Caching and performance optimisation for AI requests',
    ],
    stack: ['OpenAI / Claude', 'Python', 'LangChain', 'Vector DB', 'AWS'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Abstract digital visual representing intelligent software',
    focus: ['Useful automation', 'Connected knowledge', 'Scalable foundations'],
  },
  {
    id: 'ecommerce',
    tabName: 'E-Commerce',
    eyebrow: '03 / Digital commerce',
    title: 'Turn product discovery into a better experience.',
    subtitle: 'Distinctive storefronts that balance visual impact with a frictionless buying journey.',
    description: 'A storefront should do more than display a catalogue. We create considered commerce experiences with strong product presentation, responsive performance and thoughtful interactions across desktop and mobile.',
    features: [
      'Interactive product presentations and 3D experiences',
      'Headless commerce integrations where they make sense',
      'Performance-minded asset delivery and page structure',
      'Custom interactions, clear navigation and checkout flows',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Three.js', 'Stripe API', 'GraphQL'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Minimal digital workspace and product design setup',
    focus: ['Product storytelling', 'Mobile experience', 'Fast storefronts'],
  },
  {
    id: 'infrastructure',
    tabName: 'DevOps & Security',
    eyebrow: '04 / Cloud infrastructure',
    title: 'Build the foundations that keep products moving.',
    subtitle: 'Practical deployment, monitoring and security foundations for growing teams.',
    description: 'Reliable products depend on the systems behind them. We help teams improve delivery workflows, organise cloud infrastructure and introduce monitoring and security practices that make day-to-day engineering more predictable.',
    features: [
      'Containerisation and orchestration planning',
      'Automated CI/CD pipelines for testing and deployment',
      'WAF, DDoS protection and access-control configuration',
      'Centralised monitoring, logging and alert workflows',
    ],
    stack: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'Cloudflare'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop',
    imageAlt: 'Server infrastructure in a modern data centre',
    focus: ['Repeatable releases', 'Observability', 'Security practices'],
  },
];

const roadmapSteps = [
  { step: '01', title: 'Understand the system', desc: 'We start with your goals, current architecture and the friction points that matter most.' },
  { step: '02', title: 'Shape the approach', desc: 'We map the experience and technical direction before committing to implementation.' },
  { step: '03', title: 'Build in clear stages', desc: 'Work moves through focused milestones, with regular reviews and room for refinement.' },
  { step: '04', title: 'Prepare for what’s next', desc: 'We document the work and plan a practical handover, deployment and ongoing support path.' },
];

export default function Solutions() {
  const [activeTab, setActiveTab] = useState(0);
  const solution = solutionsData[activeTab];

  const changeSolution = (direction) => {
    setActiveTab((current) => (current + direction + solutionsData.length) % solutionsData.length);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F2EFE8] pt-28 pb-24 text-[#252720] sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <section className="relative pb-16 sm:pb-24">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C65D3A]" />
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A8176]">Solutions / Industry perspectives</p>
          </div>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="max-w-5xl text-[clamp(3.4rem,8.5vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.075em]">
                Technology shaped<br />around <span className="font-serif italic font-normal text-[#C65D3A]">your world.</span>
              </h1>
            </div>
            <div className="max-w-md pb-2 lg:col-span-4 lg:justify-self-end">
              <p className="text-base leading-7 text-[#706D64] sm:text-lg sm:leading-8">
                Different industries carry different challenges. We bring product thinking and engineering together to solve the ones that matter.
              </p>
              <div className="mt-7 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#8A8176]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9C2B7] text-[#C65D3A]"><ChevronDown size={15} /></span>
                Explore our focus areas
              </div>
            </div>
          </div>
        </section>

        <section className="relative mb-20 h-[300px] overflow-hidden sm:h-[440px] lg:h-[570px]">
          <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1800&auto=format&fit=crop" alt="Thoughtfully designed modern workspace" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171914]/65 via-[#171914]/15 to-transparent" />
          <div className="absolute bottom-7 left-6 max-w-xl text-[#F2EFE8] sm:bottom-12 sm:left-12">
            <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#E8B19B]">One approach. Different applications.</p>
            <p className="text-2xl leading-tight tracking-[-0.04em] sm:text-4xl">The right technology should make the difficult feel simpler.</p>
          </div>
          <span className="absolute right-6 top-6 text-[10px] uppercase tracking-[0.2em] text-white/75 sm:right-10 sm:top-10">Veltro Labs / 2026</span>
        </section>

        <section className="pb-24 sm:pb-32" aria-labelledby="industry-heading">
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#D8D2C8] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-[#C65D3A]">Where we work</p>
              <h2 id="industry-heading" className="text-3xl tracking-[-0.055em] sm:text-5xl">Explore by industry.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#817B71]">Select an area to see the challenges, capabilities and technologies we focus on.</p>
          </div>

          <div className="grid gap-2 border-b border-[#D8D2C8] pb-6 sm:grid-cols-2 lg:grid-cols-4">
            {solutionsData.map((item, index) => {
              const isActive = index === activeTab;
              return (
                <button key={item.id} type="button" onClick={() => setActiveTab(index)} aria-pressed={isActive}
                  className={`group flex min-h-[76px] items-center justify-between border px-4 py-4 text-left transition-colors duration-200 sm:px-5 ${
                    isActive ? 'border-[#252720] bg-[#252720] text-[#F2EFE8]' : 'border-[#D8D2C8] bg-transparent text-[#625F57] hover:border-[#C65D3A] hover:text-[#252720]'
                  }`}>
                  <span>
                    <span className={`mb-1 block text-[9px] uppercase tracking-[0.2em] ${isActive ? 'text-[#E8A58B]' : 'text-[#A39B8F]'}`}>0{index + 1}</span>
                    <span className="text-sm font-medium sm:text-base">{item.tabName}</span>
                  </span>
                  <ArrowUpRight size={17} className={`transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isActive ? 'text-[#E8A58B]' : 'text-[#A39B8F]'}`} />
                </button>
              );
            })}
          </div>

          <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-14 lg:pt-14" key={solution.id}>
            <div className="lg:col-span-7">
              <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#C65D3A]">{solution.eyebrow}</p>
              <h3 className="max-w-3xl text-4xl leading-[0.98] tracking-[-0.06em] sm:text-6xl">{solution.title}</h3>
              <p className="mt-6 max-w-2xl text-lg leading-7 text-[#6E6A61]">{solution.subtitle}</p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#817B71] sm:text-base sm:leading-8">{solution.description}</p>

              <div className="mt-10 border-t border-[#D8D2C8] pt-7">
                <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#8A8176]">Areas of focus</p>
                <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {solution.focus.map((item) => <div key={item} className="flex items-center gap-3 text-sm text-[#4F5049]"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C65D3A]" />{item}</div>)}
                </div>
              </div>

              <div className="mt-10">
                <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#8A8176]">What this can include</p>
                <ul className="divide-y divide-[#D8D2C8] border-y border-[#D8D2C8]">
                  {solution.features.map((feature, index) => <li key={feature} className="flex gap-4 py-4 text-sm leading-6 text-[#55564F]"><span className="pt-0.5 font-mono text-[10px] text-[#C65D3A]">0{index + 1}</span><span>{feature}</span></li>)}
                </ul>
              </div>

              <div className="mt-8">
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#8A8176]">Technologies we work with</p>
                <div className="flex flex-wrap gap-2">
                  {solution.stack.map((item) => <span key={item} className="border border-[#D2CBC0] px-3 py-2 text-[11px] tracking-wide text-[#706D64]">{item}</span>)}
                </div>
              </div>

              <Link to={`/contact?solution=${solution.id}`} className="mt-10 inline-flex items-center gap-3 bg-[#C65D3A] px-6 py-4 text-xs font-medium uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#A94D30]">
                Discuss this solution <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="relative min-h-[420px] overflow-hidden sm:min-h-[620px]">
                <img src={solution.image} alt={solution.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/75 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-[#F2EFE8] sm:p-8">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.22em] text-[#E8A58B]">A considered approach</p>
                  <p className="max-w-sm text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">Built around the people who use it — and the teams who run it.</p>
                </div>
                <span className="absolute right-5 top-5 border border-white/40 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-white">0{activeTab + 1} / 04</span>
              </div>
              <div className="mt-5 flex items-center justify-between border-b border-[#D8D2C8] pb-5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#8A8176]">{solution.tabName}</span>
                <div className="flex gap-2">
                  <button type="button" onClick={() => changeSolution(-1)} aria-label="Previous solution" className="flex h-11 w-11 items-center justify-center border border-[#CFC8BD] text-[#252720] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]"><ArrowLeft size={17} /></button>
                  <button type="button" onClick={() => changeSolution(1)} aria-label="Next solution" className="flex h-11 w-11 items-center justify-center border border-[#CFC8BD] text-[#252720] transition-colors hover:border-[#C65D3A] hover:text-[#C65D3A]"><ArrowRight size={17} /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#D8D2C8] py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#C65D3A]">How we approach the work</p>
              <h2 className="max-w-xl text-4xl leading-[0.98] tracking-[-0.06em] sm:text-6xl">From the first question to a working system.</h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#817B71] sm:text-base">Good engineering starts with understanding the problem. The process stays collaborative, deliberate and clear at every stage.</p>
            </div>
            <div className="lg:col-span-7">
              <div className="border-t border-[#CFC8BD]">
                {roadmapSteps.map((item) => (
                  <div key={item.step} className="grid gap-3 border-b border-[#CFC8BD] py-6 sm:grid-cols-[70px_1fr] sm:gap-6 sm:py-8">
                    <span className="font-mono text-sm text-[#C65D3A]">{item.step}</span>
                    <div><h3 className="text-xl tracking-[-0.03em] sm:text-2xl">{item.title}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-[#817B71]">{item.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#252720] px-6 py-14 text-[#F2EFE8] sm:px-12 sm:py-20 lg:px-16">
          <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-14 h-52 w-52 rounded-full border border-white/10" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-[#E8A58B]">Have a challenge in mind?</p>
              <h2 className="max-w-4xl text-4xl leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-7xl">Let’s find the right way to build it.</h2>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <p className="mb-6 max-w-sm text-sm leading-7 text-white/60">Tell us what you’re working on. We’ll start with the problem, not a predetermined stack.</p>
              <Link to="/contact" className="inline-flex items-center gap-3 border border-[#E8A58B] px-6 py-4 text-xs uppercase tracking-[0.15em] text-[#F2EFE8] transition-colors hover:border-[#C65D3A] hover:bg-[#C65D3A]">Start a conversation <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
