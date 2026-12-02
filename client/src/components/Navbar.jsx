import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '../data/mockData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Route change hone par top par scroll aur mobile drawer close
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#181815]/10 shadow-xs'
          : 'bg-[#FAF8F5] border-b border-[#181815]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Editorial Logo with Terracotta Dot */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1.5 group cursor-pointer"
        >
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#181815] uppercase">
            VELTRO
            <span className="font-normal text-[#6E6A63] group-hover:text-[#181815] transition-colors">
              LABS
            </span>
          </span>
          <span className="w-2 h-2 rounded-full bg-[#D66A43] inline-block translate-y-[1px]" />
        </Link>

        {/* Desktop Navigation - Clean Editorial Index Style */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link, idx) => (
            <NavLink
              key={link.name}
              to={link.href}
              end={link.href === '/'}
              className={({ isActive }) =>
                `group relative py-1 text-xs uppercase tracking-[0.12em] font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'text-[#181815] font-semibold'
                    : 'text-[#6E6A63] hover:text-[#181815]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isActive
                        ? 'text-[#D66A43]'
                        : 'text-[#8D887E] group-hover:text-[#D66A43]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{link.name}</span>
                  {/* Subtle active dot */}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D66A43]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Side: Status + Sharp Architectural CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/contact"
            className="hidden xl:flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#6E6A63] hover:text-[#181815] transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D66A43] animate-pulse" />
            <span>Available for Projects</span>
          </Link>

          <Link
            to="/contact"
            className="group px-5 py-2.5 rounded-sm bg-[#181815] text-white hover:bg-[#D66A43] font-medium text-xs uppercase tracking-[0.12em] transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <span>Let's Talk</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
          className="lg:hidden p-2 text-[#181815] hover:text-[#D66A43] transition-colors focus:outline-none cursor-pointer"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#181815]/15 px-6 py-8 flex flex-col gap-5 shadow-xl">
          {navLinks.map((link, idx) => (
            <NavLink
              key={link.name}
              to={link.href}
              end={link.href === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-baseline gap-4 py-2 border-b border-[#181815]/10 text-xl font-medium transition-colors ${
                  isActive ? 'text-[#D66A43] font-semibold' : 'text-[#181815]'
                }`
              }
            >
              <span className="font-mono text-xs text-[#D66A43]">
                0{idx + 1}
              </span>
              <span>{link.name}</span>
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-3 w-full py-3.5 rounded-sm bg-[#D66A43] text-white font-medium text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}