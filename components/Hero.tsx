"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, Stethoscope, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: Stethoscope,
    title: 'Expert Consultations',
    desc: 'Get connected with verified medical professionals instantly. Tailored support for your specific health needs.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: ShieldCheck,
    title: 'Talk to Doctor',
    desc: 'Instantly connect with a verified healthcare professional for reliable medical guidance and care.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: Clock,
    title: 'Fast Response',
    desc: 'Our intelligent routing ensures your request reaches the medical team fast—often within minutes.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80'
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-slide effect
  useEffect(() => {
    if (isHovered) return; // Pause on hover

    const interval = setInterval(() => {
      setActiveIndex((current) => (current === features.length - 1 ? 0 : current + 1));
    }, 4000); // 4 seconds

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">

          {/* Left Content */}
          <div className="animate-fade-in-up text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/10 hover:border-primary/30 transition-colors cursor-default">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
              Serverless Healthcare Platform
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text-main leading-tight tracking-tight mb-6">
              Medical support,{' '}
              <br className="hidden md:block" />
              <span className="text-primary relative inline-block">
                simplified.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span>
            </h1>

            <p className="text-lg text-text-muted leading-relaxed mb-10 max-w-lg font-medium">
              Connect directly with verified healthcare professionals and NGO volunteers through a single, secure request. Completely free, fast, and always accessible.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#support"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold text-base px-8 py-4 rounded-xl hover:bg-primary-hover shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all w-full sm:w-auto justify-center"
              >
                Submit a Request
                <ArrowRight className="h-5 w-5" />
              </a>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new Event('open-chatbot'));
                }}
                className="inline-flex items-center gap-2 text-text-main bg-white border border-border font-semibold text-base px-8 py-4 rounded-xl hover:bg-surface hover:border-surface-border transition-all w-full sm:w-auto justify-center cursor-pointer focus:outline-none"
              >
                Chat with us
              </button>
            </div>

            <div className="mt-8 flex items-center justify-start gap-6 text-sm font-medium text-text-muted">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> Free for Patients</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> Secure & Private</span>
            </div>
          </div>

          {/* Right Content: Interactive Features Carousel */}
          <div
            id="features"
            className="w-full flex flex-col gap-6 animate-fade-in-up"
            style={{ animationDelay: '150ms' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* The Image Slider Card */}
            <div className="w-full h-[380px] sm:h-[450px] relative rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] bg-slate-900 group">
              <div
                className="flex w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {features.map((item, idx) => (
                  <div key={idx} className="w-full h-full shrink-0 relative flex items-center">

                    {/* Background Image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover z-0"
                      loading="lazy"
                    />

                    {/* Dark Gradient Overlay for Readability */}
                    <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,rgba(0,0,0,0.7)_.5%,rgba(0,0,0,0.4)_50%,rgba(0,0,0,0.1)_100%)]" />

                    {/* Content Layers */}
                    <div className="relative z-20 w-full sm:w-[85%] px-8 sm:px-12 flex flex-col justify-center">
                      <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 shadow-sm">
                        <item.icon className="h-6 w-6 text-white/90" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-[15px] sm:text-base text-white/80 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator (Below the card) */}
            <div className="flex items-center justify-center gap-2.5 mt-2">
              {features.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-1 ${activeIndex === idx ? 'w-8 bg-primary' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
