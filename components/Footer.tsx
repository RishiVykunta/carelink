import React from 'react';
import { Play, Rss } from 'lucide-react';

// Inline SVGs for brand icons removed from lucide-react
const AppleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 20.6c-1.7 0-3.3-1-4.2-2.3-3.6-5.4-2.1-12 2.3-12 1.5 0 2.9.9 3.7.9.8 0 2.4-1.1 4.2-1.1 1.7 0 3.3.8 4.3 2.1-2 1.3-3.2 3.5-3.2 5.9 0 2.7 1.9 4.9 4.4 5.9-1 3-3.1 5.6-5.4 5.6-1.5 0-2.8-.9-3.7-.9-.9 0-2.3.9-3.8.9zM15 4.3c.9-1.1 1.6-2.7 1.6-4.3-1.6.2-3.4 1.2-4.4 2.3-.9 1.1-1.6 2.7-1.4 4.3 1.5-.1 3.2-1.1 4.2-2.3z" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="relative pb-16 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(110deg,#5a65a3_0%,#98557b_50%,#df514b_100%)]" />

      {/* Decorative Wave SVG (Top edge separator) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
        <svg viewBox="0 0 1440 280" preserveAspectRatio="none" className="w-full h-[180px] md:h-[280px]">
          {/* Faint Red/Orange Line */}
          <path 
            d="M0,100 C400,-50 900,320 1440,100" 
            fill="none" 
            stroke="#ef4444" 
            strokeWidth="1.5" 
            opacity="0.4"
          />
          {/* Faint Blue Line */}
          <path 
            d="M0,80 C400,-70 950,300 1440,130" 
            fill="none" 
            stroke="#6366f1" 
            strokeWidth="1.5" 
            opacity="0.5"
          />
          {/* Maint Solid White Mask */}
          <path 
            d="M0,0 L1440,0 L1440,150 C950,320 400,-60 0,110 Z" 
            fill="#fdfaf4" 
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-20 pt-[140px] md:pt-[220px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
          
          {/* Column 1: Health */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-[15px] tracking-wide">Health</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">CareLink Gold</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Book Medicines</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Doctor Consultation</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Book a Lab test</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Covid Essential Items</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Surgery Care</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Dental</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Cancer Care</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Partner with CareLink</a></li>
            </ul>
          </div>

          {/* Column 2: Hospitalization & Policies */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-[15px] tracking-wide">Hospitalization</h4>
            <ul className="space-y-4 mb-10">
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Locate hospital</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Download eCard</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Track claim</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">FAQs</a></li>
            </ul>

            <h4 className="font-bold text-white mb-6 uppercase text-[15px] tracking-wide">Our Policies</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Terms of Use</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Grievance Redressal</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Cancellation & Refund Policy</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Security at CareLink</a></li>
            </ul>
          </div>

          {/* Column 3: ABOUT */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-[15px] tracking-wide">About</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Overview</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Tailored Corporate Plans</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Testimonials</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Contact</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Blog</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Careers</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">Security</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors leading-relaxed inline-block">Medical Value Travel<br/>Facilitator</a></li>
              <li><a href="#" className="text-white/80 hover:text-white text-[13px] font-medium transition-colors">CareLink Beliefs</a></li>
            </ul>
          </div>

          {/* Column 4: App & Socials */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase text-[11px] tracking-widest">Download App</h4>
            <div className="flex items-center gap-3 mb-10">
              <a href="#" className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors">
                <AppleIcon className="w-4 h-4 text-white" />
              </a>
            </div>

            <h4 className="font-bold text-white mb-4 uppercase text-[11px] tracking-widest">Follow Us</h4>
            <div className="flex items-center gap-3 flex-wrap">
              <a href="#" className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors">
                <FacebookIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors">
                <LinkedinIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors">
                <TwitterIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Rss className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-white/20 flex items-center justify-between">
          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} CareLink Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
