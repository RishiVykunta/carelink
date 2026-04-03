import React from 'react';
import { HeartPulse, Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[linear-gradient(110deg,#5a65a3_0%,#98557b_50%,#df514b_100%)] shadow-md transition-all">
      <div className="container mx-auto px-6 h-[72px] flex items-center justify-between">
        
        {/* Left: Logo */}
        <a href="#home" className="flex items-center gap-2.5 group outline-none">
          <div className="w-[34px] h-[34px] rounded-[10px] bg-white text-[#98557b] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
            <HeartPulse className="h-[18px] w-[18px]" strokeWidth={2.5} />
          </div>
          <span className="text-[19px] font-extrabold text-white tracking-tight">
            Care<span className="text-white/80 font-bold">Link</span>
          </span>
        </a>

        {/* Center: Desktop Navigation with Borders */}
        <nav className="hidden md:flex items-center gap-3 absolute left-1/2 -translate-x-1/2">
          {['Home', 'Approach', 'Support Portal'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-[13px] font-bold tracking-wide text-white border border-white/40 hover:bg-white/10 hover:border-white px-5 py-2 rounded-full transition-all duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right: CTA */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+1234567890"
            className="hidden lg:inline-flex items-center gap-2 text-white border border-white/40 font-bold text-[13px] px-5 py-2.5 rounded-full hover:bg-white/10 hover:border-white transition-all duration-200"
          >
            <Phone className="h-3.5 w-3.5" />
            Call
          </a>
          <a
            href="#support"
            className="hidden sm:inline-flex items-center justify-center bg-white text-[#df514b] text-[14px] font-bold px-6 py-2.5 rounded-full hover:bg-slate-50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
          >
            Get Help
          </a>
        </div>
        
      </div>
    </header>
  );
}
