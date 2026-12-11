
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Search,
  Clock3,
  CalendarDays,
  X,
  BookOpen,
  Sparkles,
  MoveUpRight,
  ChevronRight,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const articlesData = [
  {
    id: "scaling-webgl-dashboards",
    number: "01",
    title: "Architecting 60FPS WebGL Financial Dashboards in React 19",
    category: "Engineering & Performance",
    readTime: "6 min read",
    date: "Nov 18, 2026",
    summary:
      "Why traditional DOM-based tables struggle with high-frequency data streams, and how GPU-accelerated rendering can create smoother, more responsive financial interfaces.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    featured: true,
    label: "Performance engineering",
    intro:
      "Financial interfaces are expected to communicate complex information without slowing the people who depend on them. As data becomes more dynamic, the architecture behind the interface matters just as much as the design.",
  },
  {
    id: "production-rag-pipelines",
    number: "02",
    title: "Beyond the Hype: Building Production-Grade RAG Pipelines",
    category: "AI & Automation",
    readTime: "8 min read",
    date: "Nov 10, 2026",
    summary:
      "A look at the architecture behind retrieval-augmented generation, from vector indexing and chunking strategies to reliable enterprise knowledge retrieval.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
    featured: false,
    label: "Applied intelligence",
    intro:
      "A useful AI system needs more than a capable language model. It needs dependable access to the right information, a thoughtful retrieval strategy and an architecture that can be maintained in production.",
  },
  {
    id: "zero-downtime-kubernetes",
    number: "03",
    title: "Zero-Downtime Deployments: Designing for Resilient Releases",
    category: "Cloud DevOps",
    readTime: "5 min read",
    date: "Oct 29, 2026",
    summary:
      "Exploring deployment strategies, automated health checks and traffic management techniques that help teams release software with greater confidence.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop",
    featured: false,
    label: "Infrastructure",
    intro:
      "Shipping new software should not mean interrupting the experience of existing users. Resilient release processes make deployments predictable, observable and easier to recover.",
  },
  {
    id: "headless-commerce-speed",
    number: "04",
    title: "Why Headless Commerce Is Changing Digital Experiences",
    category: "Frontend Architecture",
    readTime: "4 min read",
    date: "Oct 15, 2026",
    summary:
      "How separating the customer-facing experience from commerce infrastructure creates more flexibility for design, content and product development.",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1600&auto=format&fit=crop",
    featured: false,
    label: "Digital commerce",
    intro:
      "An online store is more than a product catalogue. It is a complete customer experience. Separating the frontend from commerce services can give teams more control over how that experience evolves.",
  },
];

const categories = [
  "All Articles",
  "Engineering & Performance",
  "AI & Automation",
  "Cloud DevOps",
  "Frontend Architecture",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Insights() {
  const shouldReduceMotion = useReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [activeArticle, setActiveArticle] = useState(null);

  const featuredArticles = articlesData;

  const filteredArticles = useMemo(() => {
    return articlesData.filter((article) => {
      const matchesCategory =
        selectedCategory === "All Articles" ||
        article.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const currentFeatured = featuredArticles[featuredIndex];

  const displayedArticles = filteredArticles.filter(
    (article) =>
      selectedCategory !== "All Articles" ||
      searchQuery.trim() !== "" ||
      article.id !== currentFeatured.id
  );

  const changeFeatured = (direction) => {
    setFeaturedIndex((current) => {
      if (direction === "next") {
        return (current + 1) % featuredArticles.length;
      }

      return (
        (current - 1 + featuredArticles.length) % featuredArticles.length
      );
    });
  };

  useEffect(() => {
    if (!activeArticle) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveArticle(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeArticle]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      setFeaturedIndex((current) => (current + 1) % featuredArticles.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, featuredArticles.length]);

  const openArticle = (article) => {
    setActiveArticle(article);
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
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-7">
                <span className="w-8 h-[1px] bg-[#C65D3A]" />
                <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#C65D3A]">
                  The Veltro Journal / 2026
                </p>
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-heading text-[clamp(3.3rem,8vw,7.5rem)] leading-[0.91] tracking-[-0.075em] font-medium max-w-5xl"
            >
              Ideas that
              <br />
              <span className="italic font-normal text-[#C65D3A]">
                move technology.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-9 max-w-xl text-[#77766D] text-base sm:text-lg leading-relaxed"
            >
              A closer look at the thinking, engineering and decisions behind
              better digital products. Written from the perspective of people
              who build them.
            </motion.p>
          </div>

          <motion.div
            variants={fadeUp}
            className="lg:col-span-4 lg:justify-self-end w-full lg:max-w-xs"
          >
            <div className="border-t border-[#252720]/20 pt-5">
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#77766D]">
                  Inside the journal
                </span>
                <BookOpen size={17} strokeWidth={1.4} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-4xl font-heading tracking-tight">
                    0{articlesData.length}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-[#77766D] mt-2">
                    Articles
                  </p>
                </div>

                <div>
                  <p className="text-4xl font-heading tracking-tight">
                    0{categories.length - 1}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-[#77766D] mt-2">
                    Topics
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2 text-xs text-[#77766D]">
                <span className="w-2 h-2 rounded-full bg-[#C65D3A]" />
                Ideas, research & engineering notes
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURED CAROUSEL */}
      {selectedCategory === "All Articles" && !searchQuery.trim() && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-28">
          <div className="flex justify-between items-end mb-7">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A] mb-3">
                01 / Editor's selection
              </p>
              <h2 className="text-2xl sm:text-3xl font-heading tracking-tight">
                Worth your attention.
              </h2>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <span className="text-xs font-mono text-[#77766D] tabular-nums">
                0{featuredIndex + 1} / 0{featuredArticles.length}
              </span>

              <button
                onClick={() => changeFeatured("prev")}
                aria-label="Previous featured article"
                className="w-11 h-11 border border-[#252720]/20 rounded-full flex items-center justify-center hover:bg-[#252720] hover:text-[#F2EFE8] transition-all"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                onClick={() => changeFeatured("next")}
                aria-label="Next featured article"
                className="w-11 h-11 bg-[#252720] text-[#F2EFE8] rounded-full flex items-center justify-center hover:bg-[#C65D3A] transition-all"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentFeatured.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
              className="grid lg:grid-cols-12 bg-[#E8E3D9] overflow-hidden"
            >
              <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[460px] overflow-hidden group">
                <img
                  src={currentFeatured.image}
                  alt={currentFeatured.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/65 via-transparent to-transparent" />

                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-[#F2EFE8] text-[#252720] text-[10px] font-mono uppercase tracking-widest">
                    Featured / {currentFeatured.label}
                  </span>
                </div>

                <div className="absolute bottom-7 left-7 text-[#F2EFE8]">
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-80 mb-2">
                    Veltro Engineering Journal
                  </p>
                  <p className="text-5xl sm:text-7xl font-heading tracking-tight">
                    {currentFeatured.number}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-wider text-[#77766D] mb-8">
                    <span className="text-[#C65D3A]">
                      {currentFeatured.category}
                    </span>
                    <span>—</span>
                    <span>{currentFeatured.date}</span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-heading leading-[1.08] tracking-tight mb-6">
                    {currentFeatured.title}
                  </h3>

                  <p className="text-sm text-[#77766D] leading-[1.9]">
                    {currentFeatured.summary}
                  </p>
                </div>

                <div className="mt-12">
                  <div className="flex items-center justify-between border-t border-[#252720]/15 pt-5 mb-7">
                    <span className="flex items-center gap-2 text-xs text-[#77766D] font-mono">
                      <Clock3 size={14} />
                      {currentFeatured.readTime}
                    </span>

                    <span className="text-[10px] uppercase tracking-widest text-[#77766D]">
                      Selected reading
                    </span>
                  </div>

                  <button
                    onClick={() => openArticle(currentFeatured)}
                    className="w-full flex items-center justify-between group/link bg-[#252720] text-[#F2EFE8] px-6 py-5 hover:bg-[#C65D3A] transition-colors"
                  >
                    <span className="text-xs font-mono uppercase tracking-widest">
                      Explore article
                    </span>
                    <ArrowUpRight
                      size={19}
                      className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* CAROUSEL INDICATORS */}
          <div className="flex gap-2 mt-5">
            {featuredArticles.map((article, index) => (
              <button
                key={article.id}
                onClick={() => setFeaturedIndex(index)}
                aria-label={`Show featured article ${index + 1}`}
                className={`h-[3px] transition-all duration-300 ${
                  featuredIndex === index
                    ? "w-12 bg-[#C65D3A]"
                    : "w-6 bg-[#252720]/20 hover:bg-[#252720]/50"
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* ARTICLE LIBRARY */}
      <section
        id="article-library"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A] mb-3">
              02 / The library
            </p>
            <h2 className="text-3xl sm:text-5xl font-heading tracking-tight">
              Explore the thinking.
            </h2>
          </div>

          <p className="text-sm text-[#77766D] max-w-xs leading-relaxed">
            Ideas across engineering, intelligent systems and digital
            architecture.
          </p>
        </div>

        {/* SEARCH */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-y border-[#252720]/20 py-5 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-[#252720] text-[#F2EFE8]"
                      : "text-[#77766D] hover:text-[#252720] hover:bg-[#E8E3D9]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search
              size={16}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-[#77766D]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search the journal..."
              className="w-full bg-transparent border-b border-[#252720]/25 py-3 pl-7 pr-2 text-sm text-[#252720] placeholder:text-[#99958B] focus:outline-none focus:border-[#C65D3A] transition-colors"
            />
          </div>
        </div>

        {/* RESULT COUNT */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#77766D]">
            Showing {displayedArticles.length} of {articlesData.length} entries
          </p>

          {(selectedCategory !== "All Articles" || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory("All Articles");
                setSearchQuery("");
              }}
              className="text-[10px] font-mono uppercase tracking-widest text-[#C65D3A] hover:underline"
            >
              Clear filters ×
            </button>
          )}
        </div>

        {/* ARTICLES */}
        <AnimatePresence mode="wait">
          {displayedArticles.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${searchQuery}`}
              variants={stagger}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14"
            >
              {displayedArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  variants={fadeUp}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                  }}
                  className="group cursor-pointer"
                  onClick={() => openArticle(article)}
                >
                  <div className="relative aspect-[1.35/1] overflow-hidden bg-[#E8E3D9] mb-6">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-[#252720]/10 group-hover:bg-transparent transition-colors" />

                    <div className="absolute top-4 left-4 bg-[#F2EFE8] px-3 py-2 text-[9px] font-mono uppercase tracking-widest text-[#252720]">
                      {article.category}
                    </div>

                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#F2EFE8] flex items-center justify-center text-[#252720] translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-wider text-[#99958B] mb-4">
                    <span>{article.date}</span>
                    <span className="w-1 h-1 rounded-full bg-[#C65D3A]" />
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading leading-[1.2] tracking-tight mb-4 group-hover:text-[#C65D3A] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-[#77766D] leading-[1.85] mb-6">
                    {article.summary}
                  </p>

                  <div className="flex items-center justify-between border-t border-[#252720]/15 pt-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#77766D]">
                      Veltro Journal / {article.number}
                    </span>

                    <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#C65D3A]">
                      Read more
                      <ArrowUpRight
                        size={14}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    </span>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-24 text-center border-y border-[#252720]/15"
            >
              <Search
                size={28}
                strokeWidth={1.2}
                className="mx-auto text-[#C65D3A] mb-5"
              />

              <h3 className="text-2xl font-heading mb-3">
                Nothing found this time.
              </h3>

              <p className="text-sm text-[#77766D] mb-6">
                Try another keyword or explore a different topic.
              </p>

              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Articles");
                }}
                className="text-xs font-mono uppercase tracking-widest text-[#C65D3A] border-b border-[#C65D3A] pb-1"
              >
                Reset journal filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* STUDIO NOTE */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mt-32">
        <div className="grid lg:grid-cols-12 gap-10 border-t border-[#252720]/20 pt-10">
          <div className="lg:col-span-4">
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A] mb-4">
              03 / A studio note
            </p>

            <h2 className="text-3xl sm:text-4xl font-heading tracking-tight leading-tight">
              Good technology starts with better questions.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-7">
            <p className="text-[#77766D] leading-[1.9] text-sm sm:text-base mb-7">
              We believe engineering is more than choosing a framework or
              shipping another feature. It is about understanding the problem,
              challenging assumptions and making deliberate decisions that
              stand the test of time.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#252720] border-b border-[#C65D3A] pb-2 hover:text-[#C65D3A] transition-colors"
            >
              Discover how we think
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mt-28">
        <div className="relative overflow-hidden bg-[#252720] text-[#F2EFE8] p-8 sm:p-14 lg:p-20">
          <div className="absolute -right-16 -top-28 w-80 h-80 rounded-full border border-[#F2EFE8]/10" />
          <div className="absolute -right-4 -top-16 w-56 h-56 rounded-full border border-[#F2EFE8]/10" />
          <div className="absolute right-20 -bottom-36 w-72 h-72 rounded-full border border-[#C65D3A]/40" />

          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-3 mb-7">
              <Sparkles size={15} className="text-[#C65D3A]" />
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C65D3A]">
                Beyond the journal
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-heading tracking-tight leading-[0.98] mb-8">
              Have a problem
              <br />
              <span className="italic text-[#C65D3A]">worth solving?</span>
            </h2>

            <p className="text-[#B8B5AA] text-sm sm:text-base leading-relaxed max-w-lg mb-10">
              Let's turn an ambitious idea into something tangible. Tell us
              what you're building and let's explore what's possible.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-8 bg-[#F2EFE8] text-[#252720] px-7 py-5 text-[10px] font-mono uppercase tracking-widest hover:bg-[#C65D3A] hover:text-white transition-colors group"
            >
              Start a conversation
              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </Link>
          </div>

          <div className="relative z-10 mt-16 pt-6 border-t border-[#F2EFE8]/15 flex justify-between items-center text-[9px] font-mono uppercase tracking-widest text-[#B8B5AA]">
            <span>Veltro Labs / Ideas into systems</span>
            <span className="hidden sm:block">Built with intention.</span>
          </div>
        </div>
      </section>

      {/* ARTICLE PREVIEW MODAL */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#171914]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative bg-[#F2EFE8] text-[#252720] w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveArticle(null)}
                aria-label="Close article preview"
                className="sticky top-4 float-right z-20 mr-4 mt-4 w-10 h-10 rounded-full bg-[#252720] text-[#F2EFE8] flex items-center justify-center hover:bg-[#C65D3A] transition-colors"
              >
                <X size={18} />
              </button>

              <div className="h-56 sm:h-80 relative overflow-hidden">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/50 to-transparent" />
                <span className="absolute bottom-5 left-6 text-[10px] font-mono uppercase tracking-widest text-white">
                  Veltro Journal / {activeArticle.number}
                </span>
              </div>

              <div className="p-7 sm:p-12">
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-[#77766D] mb-6">
                  <span className="text-[#C65D3A]">
                    {activeArticle.category}
                  </span>
                  <span>—</span>
                  <span>{activeArticle.date}</span>
                  <span>—</span>
                  <span>{activeArticle.readTime}</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-heading leading-[1.08] tracking-tight mb-8">
                  {activeArticle.title}
                </h2>

                <div className="border-l-2 border-[#C65D3A] pl-5 mb-9">
                  <p className="text-base sm:text-lg text-[#55564E] leading-relaxed">
                    {activeArticle.intro}
                  </p>
                </div>

                <p className="text-sm text-[#77766D] leading-[1.9] mb-10">
                  {activeArticle.summary}
                </p>

                <div className="border-t border-[#252720]/15 pt-7">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#C65D3A] mb-4">
                    Continue the conversation
                  </p>

                  <p className="text-sm text-[#77766D] leading-relaxed mb-7">
                    Interested in this area of engineering? Let's discuss how
                    similar ideas could support your next digital product.
                  </p>

                  <Link
                    to="/contact"
                    onClick={() => setActiveArticle(null)}
                    className="inline-flex items-center gap-4 bg-[#252720] text-[#F2EFE8] px-6 py-4 text-[10px] font-mono uppercase tracking-widest hover:bg-[#C65D3A] transition-colors"
                  >
                    Talk to our team
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
