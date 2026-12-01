import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '../data/mockData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#191816]/90 backdrop-blur-md border-b border-[#EFECE6]/10'
          : 'bg-[#191816] border-b border-[#EFECE6]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Editorial Logo with Terracotta Dot */}
        <Link to="/" className="flex items-center gap-1.5 group">
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#EFECE6] uppercase">
            VELTRO
            <span className="font-normal text-[#9A958E] group-hover:text-[#EFECE6] transition-colors">
              LABS
            </span>
          </span>
          <span className="w-2 h-2 rounded-full bg-[#D96B43] inline-block translate-y-[1px]" />
        </Link>

        {/* Desktop Navigation - Clean Editorial Index Style */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link, idx) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                `group relative py-1 text-xs uppercase tracking-[0.12em] font-medium transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#EFECE6]'
                    : 'text-[#8E8982] hover:text-[#EFECE6]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isActive
                        ? 'text-[#D96B43]'
                        : 'text-[#5C5852] group-hover:text-[#D96B43]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{link.name}</span>
                  {/* Subtle active dot */}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D96B43]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Side: Live Status + Sharp Architectural CTA */}
        <div className="hidden md:flex items-center gap-6">
          <div className="hidden xl:flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#8E8982]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D96B43] animate-pulse" />
            <span>Available for Q1</span>
          </div>

          <Link
            to="/contact"
            className="group px-5 py-2.5 rounded-sm bg-[#EFECE6] text-[#191816] hover:bg-[#D96B43] hover:text-[#EFECE6] font-medium text-xs uppercase tracking-[0.12em] transition-all duration-300 flex items-center gap-2"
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
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 text-[#EFECE6] hover:text-[#D96B43] transition-colors focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#191816] border-b border-[#EFECE6]/15 px-6 py-8 flex flex-col gap-5">
          {navLinks.map((link, idx) => (
            <NavLink
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-baseline gap-4 py-2 border-b border-[#EFECE6]/10 text-xl font-medium transition-colors ${
                  isActive ? 'text-[#D96B43]' : 'text-[#EFECE6]'
                }`
              }
            >
              <span className="font-mono text-xs text-[#D96B43]">
                0{idx + 1}
              </span>
              <span>{link.name}</span>
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-3 w-full py-3.5 rounded-sm bg-[#D96B43] text-[#EFECE6] font-medium text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}