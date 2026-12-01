import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#191816] border-t border-[#EFECE6]/10 pt-20 pb-12 text-[#9A958E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Brand Info (Span 4) */}
        <div className="flex flex-col gap-5 md:col-span-4">
          <Link to="/" className="flex items-center gap-1.5 group w-fit">
            <span className="font-heading text-2xl font-bold tracking-[0.14em] text-[#EFECE6] uppercase">
              VELTRO
              <span className="font-normal text-[#9A958E] group-hover:text-[#EFECE6] transition-colors">
                LABS
              </span>
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D96B43] inline-block translate-y-[1px]" />
          </Link>
          <p className="text-sm leading-relaxed text-[#9A958E] max-w-sm">
            Independent digital engineering. We turn ambitious ideas into useful, scalable, and high-performance digital products.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D96B43] mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D96B43] animate-pulse" />
            <span>Est. 2024 / Global Delivery</span>
          </div>
        </div>

        {/* Quick Links (Span 3) */}
        <div className="flex flex-col gap-3.5 md:col-span-3">
          <h4 className="font-heading text-[#EFECE6] font-medium text-xs uppercase tracking-[0.14em]">
            Index / Navigation
          </h4>
          <div className="flex flex-col gap-2.5">
            <Link to="/services" className="text-sm text-[#9A958E] hover:text-[#EFECE6] transition-colors flex items-center gap-1 group">
              <span className="text-[10px] font-mono text-[#D96B43]">01</span>
              <span>Services & Offerings</span>
            </Link>
            <Link to="/solutions" className="text-sm text-[#9A958E] hover:text-[#EFECE6] transition-colors flex items-center gap-1 group">
              <span className="text-[10px] font-mono text-[#D96B43]">02</span>
              <span>Industry Solutions</span>
            </Link>
            <Link to="/portfolio" className="text-sm text-[#9A958E] hover:text-[#EFECE6] transition-colors flex items-center gap-1 group">
              <span className="text-[10px] font-mono text-[#D96B43]">03</span>
              <span>Our Work & Portfolio</span>
            </Link>
            <Link to="/about" className="text-sm text-[#9A958E] hover:text-[#EFECE6] transition-colors flex items-center gap-1 group">
              <span className="text-[10px] font-mono text-[#D96B43]">04</span>
              <span>About Veltro Labs</span>
            </Link>
          </div>
        </div>

        {/* Legal & Policies (Span 2) */}
        <div className="flex flex-col gap-3.5 md:col-span-2">
          <h4 className="font-heading text-[#EFECE6] font-medium text-xs uppercase tracking-[0.14em]">
            Legal
          </h4>
          <div className="flex flex-col gap-2.5">
            <Link to="/privacy" className="text-sm text-[#9A958E] hover:text-[#EFECE6] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-sm text-[#9A958E] hover:text-[#EFECE6] transition-colors">Terms of Service</Link>
            <Link to="/contact" className="text-sm text-[#9A958E] hover:text-[#EFECE6] transition-colors">Support & Contact</Link>
          </div>
        </div>

        {/* Connect Details (Span 3) */}
        <div className="flex flex-col gap-3.5 md:col-span-3">
          <h4 className="font-heading text-[#EFECE6] font-medium text-xs uppercase tracking-[0.14em]">
            Direct Contact
          </h4>
          <div className="flex flex-col gap-3 text-sm text-[#9A958E]">
            <a href="mailto:contact@veltrolabs.com" className="flex items-center gap-2.5 hover:text-[#EFECE6] transition-colors">
              <Mail size={15} className="text-[#D96B43]" /> contact@veltrolabs.com
            </a>
            <div className="flex items-center gap-2.5">
              <Phone size={15} className="text-[#D96B43]" /> +91 (Official Number)
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin size={15} className="text-[#D96B43]" /> India & Global Reach
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#EFECE6]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9A958E]">
        <p>© {new Date().getFullYear()} Veltro Labs. All rights reserved.</p>
        <p className="mt-3 sm:mt-0 font-mono uppercase tracking-widest text-[#D96B43] flex items-center gap-1.5">
          <span>Ideas into working things</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D96B43]" />
        </p>
      </div>
    </footer>
  );
}