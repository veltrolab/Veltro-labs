
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Clock3,
  Send,
  Sparkles,
  Globe2,
  MessageCircle,
  Code2,
  Layers3,
  Cpu,
  Cloud,
  Search,
  X,
} from "lucide-react";

const EMAIL = "contact@veltrolabs.com";

const serviceOptions = [
  {
    id: "software-engineering",
    label: "Product & Web Engineering",
    short: "Product Engineering",
    description: "Web applications, digital products and custom platforms.",
    icon: Code2,
  },
  {
    id: "interactive-frontend",
    label: "Interactive UI & 3D Web",
    short: "Interactive Experiences",
    description: "Immersive interfaces, 3D experiences and motion systems.",
    icon: Layers3,
  },
  {
    id: "ai-systems",
    label: "AI & Workflow Automation",
    short: "AI & Automation",
    description: "Intelligent systems, integrations and automated workflows.",
    icon: Cpu,
  },
  {
    id: "cloud-devops",
    label: "Cloud & Infrastructure",
    short: "Cloud Infrastructure",
    description: "Deployment architecture, infrastructure and reliability.",
    icon: Cloud,
  },
  {
    id: "audit-sprint",
    label: "Architecture / UI Audit",
    short: "Architecture Audit",
    description: "Technical reviews, product audits and improvement plans.",
    icon: Search,
  },
];

const budgetRanges = [
  "₹1.5L – ₹3L",
  "₹3L – ₹7L",
  "₹7L – ₹15L",
  "₹15L+ / Retainer",
  "Not sure yet",
];

const timelineOptions = [
  "ASAP — within 1 month",
  "1 – 2 months",
  "2 – 4 months",
  "4+ months",
  "Just exploring",
];

const steps = [
  {
    number: "01",
    title: "We understand the problem.",
    description:
      "We review your goals, requirements and the bigger picture behind your idea.",
  },
  {
    number: "02",
    title: "We explore the right approach.",
    description:
      "We discuss technical direction, priorities, scope and possible trade-offs.",
  },
  {
    number: "03",
    title: "We define the next move.",
    description:
      "You get a clearer picture of the proposed work, deliverables and timeline.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const [selectedService, setSelectedService] = useState(
    "software-engineering"
  );
  const [selectedBudget, setSelectedBudget] = useState("₹3L – ₹7L");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    timeline: "1 – 2 months",
    details: "",
  });

  const selectedServiceData = serviceOptions.find(
    (service) => service.id === selectedService
  );

  // Read service / solution details from other pages.
  useEffect(() => {
    const serviceParam =
      searchParams.get("service") || searchParams.get("solution");

    const refParam = searchParams.get("ref");

    if (serviceParam) {
      const match = serviceOptions.find(
        (service) => service.id === serviceParam
      );

      if (match) setSelectedService(match.id);
    }

    if (refParam) {
      setFormData((previous) => ({
        ...previous,
        details: `I'm interested in building a system similar to ${refParam
          .replace(/-/g, " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase())}.`,
      }));
    }
  }, [searchParams]);

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFormError("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setFormError("Unable to copy email. Please copy it manually.");
    }
  };

  // Opens the visitor's email application with the completed inquiry.
  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.details.trim()) {
      setFormError("Please complete all required fields.");
      return;
    }

    const subject = `Project Inquiry — ${formData.name}`;

    const body = `
Hello Veltro Labs,

I'd like to discuss a potential project.

CONTACT DETAILS
Name: ${formData.name}
Email: ${formData.email}
Company / Website: ${formData.company || "Not provided"}

PROJECT DETAILS
Service: ${selectedServiceData?.label || selectedService}
Estimated Budget: ${selectedBudget}
Timeline: ${formData.timeline}

PROJECT BRIEF
${formData.details}

Looking forward to hearing from you.

${formData.name}
    `.trim();

    const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormError("");
    setFormData({
      name: "",
      email: "",
      company: "",
      timeline: "1 – 2 months",
      details: "",
    });
    setSelectedService("software-engineering");
    setSelectedBudget("₹3L – ₹7L");
  };

  return (
    <main className="min-h-screen bg-[#F2EFE8] text-[#252720] pt-32 pb-24 overflow-hidden">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-12 gap-12 items-end"
        >
          <div className="lg:col-span-8">
            <motion.div variants={reveal}>
              <div className="flex items-center gap-3 mb-7">
                <span className="w-8 h-[1px] bg-[#C65D3A]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#C65D3A]">
                  Let's make something meaningful
                </span>
              </div>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="font-heading text-[clamp(3.5rem,8vw,7.8rem)] leading-[0.9] tracking-[-0.075em] font-medium"
            >
              Every great
              <br />
              idea starts
              <br />
              <span className="italic font-normal text-[#C65D3A]">
                somewhere.
              </span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-9 max-w-xl text-[#77766D] text-base sm:text-lg leading-relaxed"
            >
              Tell us what you're imagining, what you're trying to solve, or
              what you want to build. We'll start with a conversation, not a
              sales pitch.
            </motion.p>

            <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-4">
              <a
                href="#project-brief"
                className="inline-flex items-center gap-5 bg-[#252720] text-[#F2EFE8] px-6 py-4 text-[10px] font-mono uppercase tracking-widest hover:bg-[#C65D3A] transition-colors group"
              >
                Tell us about your project
                <ArrowDownRight
                  size={17}
                  className="group-hover:translate-y-1 group-hover:translate-x-1 transition-transform"
                />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-3 py-4 text-[10px] font-mono uppercase tracking-widest text-[#77766D] hover:text-[#C65D3A] transition-colors"
              >
                Or email us directly
                <ArrowUpRight size={15} />
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={reveal}
            className="lg:col-span-4 lg:justify-self-end w-full lg:max-w-xs"
          >
            <div className="border-t border-[#252720]/20 pt-5">
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#77766D]">
                  The first step
                </span>
                <Sparkles size={17} strokeWidth={1.4} />
              </div>

              <p className="text-3xl sm:text-4xl font-heading leading-tight tracking-tight">
                Good work begins with a good conversation.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="w-8 h-8 rounded-full bg-[#C65D3A] border-2 border-[#F2EFE8]" />
                  <span className="w-8 h-8 rounded-full bg-[#D7C7AF] border-2 border-[#F2EFE8]" />
                  <span className="w-8 h-8 rounded-full bg-[#77766D] border-2 border-[#F2EFE8]" />
                </div>

                <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766D]">
                  Ideas welcome. Questions too.
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* CONTACT STRIP */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-28">
        <div className="grid sm:grid-cols-3 border-y border-[#252720]/20">
          <div className="py-6 sm:py-8 sm:pr-8 border-b sm:border-b-0 sm:border-r border-[#252720]/15">
            <Mail size={19} className="text-[#C65D3A] mb-4" />
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#99958B] mb-2">
              Write to us
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="text-sm sm:text-base font-medium hover:text-[#C65D3A] transition-colors break-all"
            >
              {EMAIL}
            </a>
          </div>

          <div className="py-6 sm:py-8 sm:px-8 border-b sm:border-b-0 sm:border-r border-[#252720]/15">
            <Globe2 size={19} className="text-[#C65D3A] mb-4" />
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#99958B] mb-2">
              Where we operate
            </p>
            <p className="text-sm sm:text-base font-medium">
              India / Global Remote
            </p>
          </div>

          <div className="py-6 sm:py-8 sm:pl-8">
            <MessageCircle size={19} className="text-[#C65D3A] mb-4" />
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#99958B] mb-2">
              How we start
            </p>
            <p className="text-sm sm:text-base font-medium">
              A conversation, first.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTACT EXPERIENCE */}
      <section
        id="project-brief"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* LEFT: CONTACT STORY */}
          <motion.aside
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="lg:col-span-4"
          >
            <motion.div variants={reveal}>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A] mb-4">
                01 / The process
              </p>

              <h2 className="text-3xl sm:text-4xl font-heading tracking-tight leading-tight mb-5">
                From first message to clear direction.
              </h2>

              <p className="text-sm text-[#77766D] leading-[1.9]">
                You don't need a perfectly defined brief. A rough idea, a
                difficult problem or a project that's already underway is
                enough to get the conversation started.
              </p>
            </motion.div>

            {/* PROCESS TIMELINE */}
            <div className="mt-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  variants={reveal}
                  className="relative flex gap-5 pb-10 last:pb-0"
                >
                  {index !== steps.length - 1 && (
                    <span className="absolute left-[15px] top-9 bottom-0 w-px bg-[#252720]/15" />
                  )}

                  <span className="relative z-10 w-8 h-8 shrink-0 rounded-full bg-[#E8E3D9] border border-[#252720]/15 flex items-center justify-center text-[10px] font-mono text-[#C65D3A]">
                    {step.number}
                  </span>

                  <div className="pt-1">
                    <h3 className="text-base font-medium mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#77766D] leading-[1.8]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* EMAIL CARD */}
            <motion.div
              variants={reveal}
              className="mt-12 bg-[#E8E3D9] p-6 sm:p-7"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#77766D]">
                  Direct engineering desk
                </span>
                <Mail size={17} className="text-[#C65D3A]" />
              </div>

              <a
                href={`mailto:${EMAIL}`}
                className="text-base sm:text-lg font-heading break-all hover:text-[#C65D3A] transition-colors"
              >
                {EMAIL}
              </a>

              <div className="flex items-center justify-between mt-6 pt-5 border-t border-[#252720]/15">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766D]">
                  Copy email address
                </span>

                <button
                  onClick={handleCopyEmail}
                  type="button"
                  className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#C65D3A] hover:underline"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* LOCATION NOTE */}
            <motion.div
              variants={reveal}
              className="mt-7 flex items-start gap-4"
            >
              <MapPin size={17} className="text-[#C65D3A] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-medium mb-1">
                  Working across borders.
                </p>
                <p className="text-xs text-[#77766D] leading-relaxed">
                  Based in India, collaborating remotely on digital projects
                  across locations.
                </p>
              </div>
            </motion.div>
          </motion.aside>

          {/* RIGHT: FORM */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
              className="bg-[#E8E3D9] p-6 sm:p-10 lg:p-12"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="min-h-[600px] flex flex-col justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#C65D3A] text-white flex items-center justify-center mb-9">
                      <CheckCircle2 size={29} />
                    </div>

                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A] mb-5">
                      Your brief is ready
                    </p>

                    <h2 className="text-4xl sm:text-6xl font-heading tracking-tight leading-[1.02] mb-7">
                      One step
                      <br />
                      <span className="italic text-[#C65D3A]">
                        closer.
                      </span>
                    </h2>

                    <p className="text-sm text-[#77766D] leading-[1.9] max-w-md mb-8">
                      Your email application should have opened with your
                      project details prepared. Review the message and press
                      Send to deliver it to Veltro Labs.
                    </p>

                    <div className="bg-[#F2EFE8] p-5 mb-8">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-[#99958B] mb-3">
                        Inquiry summary
                      </p>

                      <p className="text-sm font-medium mb-2">
                        {selectedServiceData?.label}
                      </p>

                      <p className="text-xs text-[#77766D]">
                        {selectedBudget} / {formData.timeline}
                      </p>

                      <div className="h-px bg-[#252720]/10 my-4" />

                      <p className="text-xs text-[#77766D]">
                        Prepared for: {EMAIL}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={`mailto:${EMAIL}`}
                        className="inline-flex items-center gap-4 bg-[#252720] text-[#F2EFE8] px-6 py-4 text-[10px] font-mono uppercase tracking-widest hover:bg-[#C65D3A] transition-colors"
                      >
                        Open email again
                        <ArrowUpRight size={16} />
                      </a>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-4 text-[10px] font-mono uppercase tracking-widest text-[#77766D] hover:text-[#C65D3A] transition-colors"
                      >
                        New inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-10"
                  >
                    {/* FORM HEADING */}
                    <div className="flex justify-between items-start gap-5">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A] mb-3">
                          02 / Project enquiry
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-heading tracking-tight">
                          Let's talk details.
                        </h2>

                        <p className="text-xs text-[#77766D] mt-3">
                          Share as much or as little as you know right now.
                        </p>
                      </div>

                      <span className="hidden sm:flex w-12 h-12 rounded-full border border-[#252720]/20 items-center justify-center">
                        <ArrowDownRight size={20} />
                      </span>
                    </div>

                    {/* SERVICE SELECTOR */}
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <label className="text-[10px] font-mono uppercase tracking-widest">
                          01 / What are we building?
                        </label>

                        <span className="text-[10px] text-[#99958B]">
                          Select one
                        </span>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3">
                        {serviceOptions.map((service) => {
                          const Icon = service.icon;
                          const active = selectedService === service.id;

                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => setSelectedService(service.id)}
                              className={`relative text-left p-4 sm:p-5 border transition-all duration-300 ${
                                active
                                  ? "bg-[#252720] text-[#F2EFE8] border-[#252720]"
                                  : "bg-[#F2EFE8] border-[#252720]/10 hover:border-[#C65D3A]/60"
                              }`}
                            >
                              <div className="flex justify-between items-start mb-4">
                                <Icon
                                  size={19}
                                  className={
                                    active
                                      ? "text-[#C65D3A]"
                                      : "text-[#77766D]"
                                  }
                                />

                                <span
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                    active
                                      ? "border-[#C65D3A] bg-[#C65D3A]"
                                      : "border-[#252720]/30"
                                  }`}
                                >
                                  {active && (
                                    <Check
                                      size={10}
                                      className="text-white"
                                    />
                                  )}
                                </span>
                              </div>

                              <p className="text-sm font-medium mb-2">
                                {service.label}
                              </p>

                              <p
                                className={`text-[11px] leading-relaxed ${
                                  active
                                    ? "text-[#B8B5AA]"
                                    : "text-[#99958B]"
                                }`}
                              >
                                {service.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* BUDGET SELECTOR */}
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <label className="text-[10px] font-mono uppercase tracking-widest">
                          02 / Estimated budget
                        </label>

                        <span className="text-[10px] text-[#99958B]">
                          INR
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {budgetRanges.map((budget) => {
                          const active = selectedBudget === budget;

                          return (
                            <button
                              key={budget}
                              type="button"
                              onClick={() => setSelectedBudget(budget)}
                              className={`px-4 py-3 text-[10px] sm:text-xs font-mono border transition-all ${
                                active
                                  ? "bg-[#C65D3A] border-[#C65D3A] text-white"
                                  : "bg-[#F2EFE8] border-[#252720]/15 text-[#77766D] hover:border-[#C65D3A]"
                              }`}
                            >
                              {budget}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* PERSONAL DETAILS */}
                    <div>
                      <label className="text-[10px] font-mono uppercase tracking-widest block mb-4">
                        03 / A little about you
                      </label>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="text-xs text-[#77766D] block mb-2"
                          >
                            Your name *
                          </label>

                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(event) =>
                              updateField("name", event.target.value)
                            }
                            placeholder="Your full name"
                            className="w-full bg-[#F2EFE8] border border-[#252720]/15 px-4 py-4 text-sm text-[#252720] placeholder:text-[#AAA69D] focus:outline-none focus:border-[#C65D3A] transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="text-xs text-[#77766D] block mb-2"
                          >
                            Work email *
                          </label>

                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(event) =>
                              updateField("email", event.target.value)
                            }
                            placeholder="you@company.com"
                            className="w-full bg-[#F2EFE8] border border-[#252720]/15 px-4 py-4 text-sm text-[#252720] placeholder:text-[#AAA69D] focus:outline-none focus:border-[#C65D3A] transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-company"
                            className="text-xs text-[#77766D] block mb-2"
                          >
                            Company / Website
                          </label>

                          <input
                            id="contact-company"
                            type="text"
                            value={formData.company}
                            onChange={(event) =>
                              updateField("company", event.target.value)
                            }
                            placeholder="Your company or website"
                            className="w-full bg-[#F2EFE8] border border-[#252720]/15 px-4 py-4 text-sm text-[#252720] placeholder:text-[#AAA69D] focus:outline-none focus:border-[#C65D3A] transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-timeline"
                            className="text-xs text-[#77766D] block mb-2"
                          >
                            Project timeline
                          </label>

                          <select
                            id="contact-timeline"
                            value={formData.timeline}
                            onChange={(event) =>
                              updateField("timeline", event.target.value)
                            }
                            className="w-full bg-[#F2EFE8] border border-[#252720]/15 px-4 py-4 text-sm text-[#252720] focus:outline-none focus:border-[#C65D3A] transition-colors"
                          >
                            {timelineOptions.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* PROJECT BRIEF */}
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <label
                          htmlFor="contact-details"
                          className="text-[10px] font-mono uppercase tracking-widest"
                        >
                          04 / Tell us about the idea *
                        </label>

                        <span className="text-[10px] text-[#99958B]">
                          {formData.details.length} / 1500
                        </span>
                      </div>

                      <textarea
                        id="contact-details"
                        required
                        maxLength={1500}
                        rows={6}
                        value={formData.details}
                        onChange={(event) =>
                          updateField("details", event.target.value)
                        }
                        placeholder="What are you trying to build? What problem are you solving? What would a successful outcome look like?"
                        className="w-full bg-[#F2EFE8] border border-[#252720]/15 px-4 py-4 text-sm text-[#252720] placeholder:text-[#AAA69D] focus:outline-none focus:border-[#C65D3A] transition-colors resize-y min-h-[150px]"
                      />
                    </div>

                    {/* LIVE SUMMARY */}
                    <div className="bg-[#F2EFE8] border border-[#252720]/10 p-5 sm:p-6">
                      <div className="flex items-center justify-between mb-5">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#C65D3A]">
                          Your project snapshot
                        </span>
                        <Sparkles size={16} className="text-[#C65D3A]" />
                      </div>

                      <div className="grid grid-cols-2 gap-y-5 gap-x-4">
                        <div>
                          <p className="text-[9px] font-mono uppercase tracking-widest text-[#99958B] mb-2">
                            Service
                          </p>
                          <p className="text-xs font-medium">
                            {selectedServiceData?.short}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] font-mono uppercase tracking-widest text-[#99958B] mb-2">
                            Budget
                          </p>
                          <p className="text-xs font-medium">
                            {selectedBudget}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] font-mono uppercase tracking-widest text-[#99958B] mb-2">
                            Timeline
                          </p>
                          <p className="text-xs font-medium">
                            {formData.timeline}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] font-mono uppercase tracking-widest text-[#99958B] mb-2">
                            Contact
                          </p>
                          <p className="text-xs font-medium truncate">
                            {formData.email || "Not added yet"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* ERROR MESSAGE */}
                    <AnimatePresence>
                      {formError && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-[#B94A36]"
                          role="alert"
                        >
                          {formError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* SUBMIT */}
                    <div>
                      <button
                        type="submit"
                        className="w-full flex items-center justify-between gap-4 bg-[#252720] text-[#F2EFE8] px-6 sm:px-8 py-5 hover:bg-[#C65D3A] transition-colors group"
                      >
                        <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest">
                          Prepare my project inquiry
                        </span>

                        <span className="w-9 h-9 rounded-full bg-[#F2EFE8]/10 flex items-center justify-center group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                          <ArrowUpRight size={18} />
                        </span>
                      </button>

                      <p className="text-[10px] text-[#99958B] text-center mt-4 leading-relaxed">
                        Your email application will open with your project
                        details ready to send.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mt-32">
        <div className="relative bg-[#252720] text-[#F2EFE8] p-8 sm:p-14 lg:p-20 overflow-hidden">
          <div className="absolute right-[-100px] top-[-150px] w-[380px] h-[380px] border border-[#F2EFE8]/10 rounded-full" />
          <div className="absolute right-[-30px] top-[-80px] w-[240px] h-[240px] border border-[#C65D3A]/40 rounded-full" />
          <div className="absolute right-20 bottom-[-180px] w-[300px] h-[300px] border border-[#F2EFE8]/10 rounded-full" />

          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-3 mb-7">
              <span className="w-8 h-px bg-[#C65D3A]" />
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A]">
                No idea is too early
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-heading tracking-tight leading-[0.98] mb-8">
              Let's make
              <br />
              <span className="italic text-[#C65D3A]">
                the next move.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#B8B5AA] leading-relaxed max-w-lg mb-10">
              The best projects don't always begin with a complete plan.
              Sometimes they begin with one good question.
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-8 bg-[#F2EFE8] text-[#252720] px-7 py-5 text-[10px] font-mono uppercase tracking-widest hover:bg-[#C65D3A] hover:text-white transition-colors group"
            >
              Email Veltro Labs
              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row justify-between gap-4 mt-20 pt-6 border-t border-[#F2EFE8]/15">
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#B8B5AA]">
              Veltro Labs / Start a conversation
            </span>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[9px] font-mono uppercase tracking-widest text-[#B8B5AA] hover:text-[#C65D3A] transition-colors"
            >
              More about our studio
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
