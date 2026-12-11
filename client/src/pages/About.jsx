
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Sparkles,
  Code2,
  ShieldCheck,
  Gauge,
  Layers3,
  Globe2,
  MoveUpRight,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const principles = [
  {
    number: "01",
    title: "Thoughtful by design.",
    short: "Every decision has a reason.",
    description:
      "We believe good technology starts with understanding the problem. We think through the experience, the details and the purpose before choosing how to build.",
    icon: Sparkles,
    tag: "DESIGN WITH INTENTION",
  },
  {
    number: "02",
    title: "Performance is part of the experience.",
    short: "Beautiful should also feel fast.",
    description:
      "A great digital product should feel effortless. We pay attention to clean implementation, responsive interfaces and the small details that make products feel smooth.",
    icon: Gauge,
    tag: "BUILT TO PERFORM",
  },
  {
    number: "03",
    title: "Clarity over complexity.",
    short: "Simple systems. Better outcomes.",
    description:
      "We value understandable code, practical architecture and solutions that can grow with the business. Complexity should solve a problem, not create one.",
    icon: Layers3,
    tag: "KEEP IT PURPOSEFUL",
  },
  {
    number: "04",
    title: "Trust is built through the process.",
    short: "Clear communication, always.",
    description:
      "Good collaboration means knowing what is happening and why. We value honest conversations, clear expectations and thoughtful progress at every stage.",
    icon: ShieldCheck,
    tag: "BUILT ON TRUST",
  },
];

const team = [
  {
    name: "Ayush Chaurasiya",
    role: "Founder",
    focus: "Product direction, frontend development & digital experiences",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=900&auto=format&fit=crop",
    number: "01",
  },
  {
    name: "Devansh Verma",
    role: "Frontend Engineer",
    focus: "Interactive interfaces, frontend systems & design engineering",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=900&auto=format&fit=crop",
    number: "02",
  },
  {
    name: "Rohan Mehta",
    role: "Infrastructure & AI",
    focus: "Cloud infrastructure, automation & AI-powered systems",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop",
    number: "03",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start by learning about your business, your audience and the problem that needs solving.",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "We define the direction, structure and experience before moving into development.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We turn the direction into a working product, focusing on usability, detail and performance.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "We review the details, make improvements and prepare the experience for its next stage.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  const reduceMotion = useReducedMotion();

  const [activePrinciple, setActivePrinciple] = useState(0);
  const [activeMember, setActiveMember] = useState(0);
  const [expandedProcess, setExpandedProcess] = useState(0);

  const slide = (direction, current, setter, length) => {
    setter((current + direction + length) % length);
  };

  const currentPrinciple = principles[activePrinciple];
  const currentMember = team[activeMember];
  const PrincipleIcon = currentPrinciple.icon;

  return (
    <main className="min-h-screen overflow-hidden bg-[#F2EFE8] text-[#252720]">

      {/* HERO */}
      <section className="relative px-5 sm:px-8 lg:px-12 pt-36 sm:pt-44 pb-20 sm:pb-28">
        <div className="max-w-[1400px] mx-auto">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-2 h-2 rounded-full bg-[#C65D3A]" />
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#77776F]">
              The studio / About Veltro
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-12 lg:gap-20 items-end">

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-heading text-[clamp(3.4rem,8.5vw,8.8rem)] leading-[0.91] tracking-[-0.075em] font-medium">
                Technology
                <br />
                with a
                <br />
                <span className="font-serif italic font-normal text-[#C65D3A]">
                  point of view.
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:pb-3"
            >
              <div className="w-12 h-[1px] bg-[#C65D3A] mb-7" />

              <p className="text-lg sm:text-xl leading-relaxed text-[#55564F] max-w-md">
                We are Veltro Labs — a technology studio exploring the
                intersection of thoughtful design, purposeful engineering
                and meaningful digital experiences.
              </p>

              <p className="text-sm text-[#85847B] leading-relaxed mt-6 max-w-sm">
                We turn ambitious ideas into digital products that are
                useful, intuitive and built with intention.
              </p>

              <a
                href="#our-story"
                className="inline-flex items-center gap-3 mt-9 text-xs font-mono uppercase tracking-widest border-b border-[#C65D3A] pb-2 hover:gap-5 transition-all"
              >
                Get to know us
                <ArrowUpRight size={15} />
              </a>
            </motion.div>

          </div>

          {/* Hero bottom line */}
          <div className="mt-20 sm:mt-28 border-t border-[#252720]/20 pt-5 flex flex-wrap justify-between gap-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#85847B]">
              Independent thinking. Intentional building.
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#85847B]">
              Est. / Veltro Labs
            </span>
          </div>
        </div>
      </section>

      {/* STUDIO IMAGE */}
      <section className="px-3 sm:px-6 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative max-w-[1500px] mx-auto h-[380px] sm:h-[520px] lg:h-[650px] overflow-hidden group"
        >
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop"
            alt="Creative team collaborating in a workspace"
            className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.035]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/80 via-transparent to-transparent" />

          <div className="absolute bottom-7 sm:bottom-12 left-6 sm:left-12 right-6 sm:right-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#E6A58B] mb-3">
                A different way to build
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl text-[#F2EFE8] tracking-[-0.05em] leading-[0.98] max-w-2xl">
                Ideas deserve
                <br />
                better execution.
              </h2>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-[#F2EFE8]/70 font-mono text-[10px] uppercase tracking-widest">
              <span className="w-8 h-[1px] bg-[#C65D3A]" />
              Veltro / Studio
            </div>
          </div>
        </motion.div>
      </section>

      {/* STORY */}
      <section
        id="our-story"
        className="px-5 sm:px-8 lg:px-12 py-28 sm:py-40"
      >
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 lg:gap-28">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C65D3A] mb-7">
              01 / Our story
            </p>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl tracking-[-0.065em] leading-[0.98] font-medium">
              Not just
              <br />
              another
              <br />
              <span className="font-serif italic font-normal text-[#C65D3A]">
                tech studio.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:pt-14"
          >
            <p className="text-xl sm:text-2xl leading-relaxed tracking-[-0.025em]">
              We believe technology should make things better — not just
              more complicated.
            </p>

            <div className="w-full h-[1px] bg-[#252720]/20 my-9" />

            <p className="text-[#696A62] leading-[1.9] text-sm sm:text-base">
              Veltro Labs was shaped around a simple idea: the best digital
              experiences happen when design and engineering work together.
              A product should not only look considered; it should also
              make sense, solve real problems and feel effortless to use.
            </p>

            <p className="text-[#696A62] leading-[1.9] text-sm sm:text-base mt-5">
              That belief influences how we approach every project — from
              the first conversation and early ideas to the details of the
              final experience.
            </p>

            <div className="mt-12 flex items-center gap-5">
              <div className="w-14 h-14 rounded-full border border-[#C65D3A]/40 flex items-center justify-center">
                <Globe2 size={22} strokeWidth={1.2} className="text-[#C65D3A]" />
              </div>
              <div>
                <p className="text-sm font-medium">Built around better ideas.</p>
                <p className="text-xs text-[#85847B] mt-1">
                  Design thinking meets practical engineering.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* BIG STATEMENT */}
      <section className="bg-[#252720] text-[#F2EFE8] py-24 sm:py-36 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto">

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#D68A6D] mb-12"
          >
            What drives us
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[clamp(2.7rem,7vw,7.5rem)] leading-[0.98] tracking-[-0.07em] max-w-6xl"
          >
            We don't build for the sake of building.
            <span className="font-serif italic font-normal text-[#D68A6D]">
              {" "}We build with purpose.
            </span>
          </motion.h2>

          <div className="mt-20 border-t border-[#F2EFE8]/20 pt-6 flex flex-col sm:flex-row justify-between gap-4">
            <p className="text-sm text-[#F2EFE8]/55 max-w-md leading-relaxed">
              Every project is an opportunity to make something clearer,
              more useful and more meaningful.
            </p>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D68A6D]">
              The Veltro mindset ↗
            </span>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRINCIPLES */}
      <section className="px-5 sm:px-8 lg:px-12 py-28 sm:py-40">
        <div className="max-w-[1400px] mx-auto">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C65D3A] mb-5">
                02 / What we believe
              </p>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl tracking-[-0.065em] leading-[0.95]">
                Principles that
                <br />
                <span className="font-serif italic text-[#C65D3A] font-normal">
                  shape our work.
                </span>
              </h2>
            </div>

            <p className="text-sm text-[#77776F] max-w-xs leading-relaxed">
              The ideas behind the decisions we make, the products we
              create and the way we work together.
            </p>
          </div>

          <div className="grid lg:grid-cols-[0.85fr_1.15fr] border-t border-[#252720]/20">

            {/* Selector */}
            <div className="border-b lg:border-b-0 lg:border-r border-[#252720]/20">
              {principles.map((item, index) => {
                const isActive = activePrinciple === index;

                return (
                  <button
                    key={item.number}
                    onClick={() => setActivePrinciple(index)}
                    className={`w-full text-left py-7 sm:py-9 px-3 sm:px-5 border-b border-[#252720]/15 transition-all duration-300 group ${
                      isActive ? "bg-[#E9E4DA]" : "hover:bg-[#ECE8DF]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-5">
                      <div className="flex items-center gap-5 sm:gap-7">
                        <span
                          className={`font-mono text-xs ${
                            isActive ? "text-[#C65D3A]" : "text-[#99988F]"
                          }`}
                        >
                          {item.number}
                        </span>

                        <div>
                          <h3
                            className={`text-lg sm:text-2xl tracking-[-0.035em] transition-colors ${
                              isActive
                                ? "text-[#252720]"
                                : "text-[#77776F] group-hover:text-[#252720]"
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#929087] mt-2">
                            {item.short}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                          isActive
                            ? "bg-[#C65D3A] text-white border-[#C65D3A]"
                            : "border-[#252720]/20 text-[#77776F] group-hover:border-[#C65D3A]"
                        }`}
                      >
                        {isActive ? <ArrowUpRight size={16} /> : <Plus size={16} />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active principle panel */}
            <div className="min-h-[390px] sm:min-h-[440px] flex items-center px-3 sm:px-12 py-12 lg:py-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePrinciple}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="max-w-xl"
                >
                  <div className="w-16 h-16 rounded-full bg-[#E8DED2] flex items-center justify-center mb-10">
                    <PrincipleIcon
                      size={27}
                      strokeWidth={1.3}
                      className="text-[#C65D3A]"
                    />
                  </div>

                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C65D3A] mb-5">
                    {currentPrinciple.tag}
                  </p>

                  <h3 className="text-3xl sm:text-5xl tracking-[-0.055em] leading-[1.05] mb-7">
                    {currentPrinciple.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#77776F] leading-[1.9] max-w-lg">
                    {currentPrinciple.description}
                  </p>

                  <div className="flex items-center gap-3 mt-12">
                    <span className="font-mono text-xs text-[#C65D3A]">
                      {currentPrinciple.number}
                    </span>
                    <div className="w-16 h-[1px] bg-[#C65D3A]" />
                    <span className="font-mono text-[10px] tracking-widest uppercase text-[#99988F]">
                      Our principles
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="bg-[#E8E3D9] px-5 sm:px-8 lg:px-12 py-28 sm:py-36">
        <div className="max-w-[1400px] mx-auto">

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-28">

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C65D3A] mb-6">
                03 / The process
              </p>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl tracking-[-0.065em] leading-[0.95]">
                From first
                <br />
                thought to
                <br />
                <span className="font-serif italic font-normal text-[#C65D3A]">
                  final detail.
                </span>
              </h2>

              <p className="mt-9 text-sm text-[#77776F] leading-relaxed max-w-sm">
                A good outcome needs a good process. We keep our approach
                structured, collaborative and focused on what matters.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 mt-10 text-xs font-mono uppercase tracking-widest border-b border-[#C65D3A] pb-3 hover:gap-5 transition-all"
              >
                Start a conversation
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="border-t border-[#252720]/20">
              {process.map((step, index) => {
                const isOpen = expandedProcess === index;

                return (
                  <div
                    key={step.number}
                    className="border-b border-[#252720]/20"
                  >
                    <button
                      onClick={() =>
                        setExpandedProcess(isOpen ? -1 : index)
                      }
                      className="w-full py-7 sm:py-9 flex items-center justify-between gap-5 text-left group"
                    >
                      <div className="flex items-center gap-6 sm:gap-10">
                        <span className="font-mono text-xs text-[#C65D3A]">
                          {step.number}
                        </span>
                        <h3 className="text-2xl sm:text-4xl tracking-[-0.05em] group-hover:text-[#C65D3A] transition-colors">
                          {step.title}
                        </h3>
                      </div>

                      <span className="w-9 h-9 rounded-full border border-[#252720]/25 flex items-center justify-center shrink-0 group-hover:border-[#C65D3A] transition-colors">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="pl-10 sm:pl-16 pb-8 text-sm text-[#77776F] leading-relaxed max-w-lg">
                            {step.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* TEAM CAROUSEL */}
      <section className="px-5 sm:px-8 lg:px-12 py-28 sm:py-40">
        <div className="max-w-[1400px] mx-auto">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C65D3A] mb-5">
                04 / The people
              </p>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl tracking-[-0.065em] leading-[0.95]">
                The minds
                <br />
                behind the
                <span className="font-serif italic font-normal text-[#C65D3A]">
                  {" "}work.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  slide(-1, activeMember, setActiveMember, team.length)
                }
                aria-label="Previous team member"
                className="w-12 h-12 rounded-full border border-[#252720]/25 flex items-center justify-center hover:bg-[#252720] hover:text-[#F2EFE8] transition-all"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                onClick={() =>
                  slide(1, activeMember, setActiveMember, team.length)
                }
                aria-label="Next team member"
                className="w-12 h-12 rounded-full bg-[#C65D3A] text-white flex items-center justify-center hover:bg-[#252720] transition-all"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-20 items-center">

            <div className="relative overflow-hidden bg-[#E8E3D9] aspect-[4/4.2] sm:aspect-[5/4] lg:aspect-[4/4.4]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentMember.number}
                  src={currentMember.image}
                  alt={currentMember.name}
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#252720]/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <span className="font-mono text-xs tracking-widest text-white/80">
                  VELTRO / PEOPLE
                </span>
                <span className="text-4xl font-serif italic text-white">
                  {currentMember.number}
                </span>
              </div>
            </div>

            <div className="lg:py-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMember.number}
                  initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -15 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C65D3A] mb-6">
                    {currentMember.role}
                  </p>

                  <h3 className="text-4xl sm:text-6xl tracking-[-0.06em] leading-[0.95]">
                    {currentMember.name}
                  </h3>

                  <div className="w-16 h-[1px] bg-[#C65D3A] my-8" />

                  <p className="text-[#77776F] text-base sm:text-lg leading-relaxed max-w-md">
                    {currentMember.focus}
                  </p>

                  <div className="mt-14 flex items-center gap-4">
                    <span className="font-mono text-xs text-[#C65D3A]">
                      {String(activeMember + 1).padStart(2, "0")}
                    </span>

                    <div className="flex gap-2">
                      {team.map((member, index) => (
                        <button
                          key={member.number}
                          onClick={() => setActiveMember(index)}
                          aria-label={`View ${member.name}`}
                          className={`h-[3px] transition-all duration-300 ${
                            activeMember === index
                              ? "w-12 bg-[#C65D3A]"
                              : "w-6 bg-[#252720]/20"
                          }`}
                        />
                      ))}
                    </div>

                    <span className="font-mono text-xs text-[#99988F]">
                      {String(team.length).padStart(2, "0")}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* CAPABILITIES STRIP */}
      <section className="bg-[#C65D3A] text-[#F2EFE8] py-12 sm:py-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">

          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70 mb-9">
            Areas we explore
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-6 sm:gap-x-14">
            {[
              { icon: Code2, label: "Web experiences" },
              { icon: Layers3, label: "Product interfaces" },
              { icon: Sparkles, label: "Creative development" },
              { icon: Globe2, label: "Digital systems" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3"
                >
                  <Icon size={19} strokeWidth={1.4} />
                  <span className="text-lg sm:text-2xl tracking-[-0.04em]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 sm:px-8 lg:px-12 py-28 sm:py-40">
        <div className="max-w-[1400px] mx-auto">

          <div className="relative overflow-hidden bg-[#252720] text-[#F2EFE8] px-7 py-16 sm:px-14 sm:py-24 lg:px-20">

            <div className="absolute -right-20 -top-28 w-[400px] h-[400px] rounded-full border border-[#F2EFE8]/10" />
            <div className="absolute -right-5 -top-12 w-[260px] h-[260px] rounded-full border border-[#F2EFE8]/10" />
            <div className="absolute right-20 top-20 w-24 h-24 rounded-full bg-[#C65D3A]/20 blur-3xl" />

            <div className="relative z-10 max-w-4xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.23em] text-[#D68A6D] mb-8">
                Have an idea in mind?
              </p>

              <h2 className="text-4xl sm:text-6xl lg:text-8xl leading-[0.95] tracking-[-0.07em]">
                Let's make
                <br />
                something
                <br />
                <span className="font-serif italic font-normal text-[#D68A6D]">
                  meaningful.
                </span>
              </h2>

              <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-7 sm:gap-12">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-5 bg-[#C65D3A] text-white px-7 py-5 text-xs font-mono uppercase tracking-widest hover:bg-[#F2EFE8] hover:text-[#252720] transition-all duration-300 group"
                >
                  Let's talk
                  <MoveUpRight
                    size={17}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </Link>

                <p className="text-sm text-[#F2EFE8]/50 max-w-xs leading-relaxed">
                  Have a challenge worth solving? We'd love to hear about it.
                </p>
              </div>
            </div>

            <div className="absolute bottom-7 right-8 hidden sm:block font-mono text-[10px] uppercase tracking-widest text-[#F2EFE8]/30">
              VELTRO LABS / 2026
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
