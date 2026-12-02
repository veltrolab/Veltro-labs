import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUp, Check, Copy } from 'lucide-react';
import { navLinks } from '../data/mockData';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('contact@veltrolabs.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF8F5] border-t border-[#181815]/10 pt-20 pb-12 text-[#6E6A63]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Brand Info (Span 4) */}
        <div className="flex flex-col gap-5 md:col-span-4">
          <Link
            to="/"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 group w-fit cursor-pointer"
          >
            <span className="font-heading text-2xl font-bold tracking-[0.14em] text-[#181815] uppercase">
              VELTRO
              <span className="font-normal text-[#6E6A63] group-hover:text-[#181815] transition-colors">
                LABS
              </span>
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D66A43] inline-block translate-y-[1px]" />
          </Link>
          <p className="text-sm leading-relaxed text-[#6E6A63] max-w-sm">
            Independent digital engineering. We turn ambitious ideas into useful, scalable, and high-performance digital products.
          </p>
          <Link
            to="/contact"
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D66A43] hover:text-[#181815] transition-colors mt-2 w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D66A43] animate-pulse" />
            <span>Start a Project →</span>
          </Link>
        </div>

        {/* Quick Links / Index (Span 3) */}
        <div className="flex flex-col gap-3.5 md:col-span-3">
          <h4 className="font-heading text-[#181815] font-semibold text-xs uppercase tracking-[0.14em]">
            Index / Navigation
          </h4>
          <div className="flex flex-col gap-2.5">
            {navLinks.slice(0, 5).map((link, idx) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm text-[#6E6A63] hover:text-[#181815] transition-colors flex items-center gap-2 group"
              >
                <span className="text-[10px] font-mono text-[#D66A43]">
                  0{idx + 1}
                </span>
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Legal & Policies (Span 2) */}
        <div className="flex flex-col gap-3.5 md:col-span-2">
          <h4 className="font-heading text-[#181815] font-semibold text-xs uppercase tracking-[0.14em]">
            Legal & Info
          </h4>
          <div className="flex flex-col gap-2.5">
            <Link to="/privacy" className="text-sm text-[#6E6A63] hover:text-[#181815] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-[#6E6A63] hover:text-[#181815] transition-colors">
              Terms of Service
            </Link>
            <Link to="/insights" className="text-sm text-[#6E6A63] hover:text-[#181815] transition-colors">
              Insights & Blog
            </Link>
            <Link to="/contact" className="text-sm text-[#6E6A63] hover:text-[#181815] transition-colors">
              Support & Contact
            </Link>
          </div>
        </div>

        {/* Direct Contact with Copy Action (Span 3) */}
        <div className="flex flex-col gap-3.5 md:col-span-3">
          <h4 className="font-heading text-[#181815] font-semibold text-xs uppercase tracking-[0.14em]">
            Direct Contact
          </h4>
          <div className="flex flex-col gap-3 text-sm text-[#6E6A63]">
            <div className="flex items-center justify-between gap-2 border border-[#181815]/10 bg-white px-3 py-2 rounded-sm shadow-2xs">
              <a
                href="mailto:contact@veltrolabs.com"
                className="flex items-center gap-2 hover:text-[#181815] transition-colors truncate"
              >
                <Mail size={14} className="text-[#D66A43] shrink-0" />
                <span className="truncate">contact@veltrolabs.com</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy Email"
                className="text-[#6E6A63] hover:text-[#D66A43] transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
              </button>
            </div>

            <a
              href="tel:+919999999999"
              className="flex items-center gap-2.5 hover:text-[#181815] transition-colors px-1"
            >
              <Phone size={15} className="text-[#D66A43]" />
              <span>+91 (Official Number)</span>
            </a>

            <div className="flex items-center gap-2.5 px-1">
              <MapPin size={15} className="text-[#D66A43]" />
              <span>India & Global Reach</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar with Back-To-Top Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#181815]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A756D]">
        <p>© {new Date().getFullYear()} Veltro Labs. All rights reserved.</p>

        <button
          type="button"
          onClick={scrollToTop}
          className="group flex items-center gap-2 font-mono uppercase tracking-widest text-[#181815] hover:text-[#D66A43] transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <span className="p-1.5 border border-[#181815]/20 group-hover:border-[#D66A43] rounded-sm transition-colors bg-white">
            <ArrowUp size={13} />
          </span>
        </button>
      </div>
    </footer>
  );
}