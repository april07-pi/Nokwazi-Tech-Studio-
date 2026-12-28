import { Code2, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { FOUNDER_INFO } from '../data';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  tabs: { id: string; label: string }[];
}

export default function Footer({ setActiveTab, tabs }: FooterProps) {
  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5 py-16 px-4 md:px-8 mt-20 relative overflow-hidden">
      {/* Subtle bottom ambient gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] bg-purple-600/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12">
        {/* Brand identity column */}
        <div className="md:col-span-5 space-y-4">
          <button
            onClick={() => handleTabClick('home')}
            className="flex items-center gap-2 group text-left focus:outline-none cursor-pointer"
            id="footer-logo"
          >
            <div className="p-2 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400 group-hover:bg-purple-600/30 group-hover:border-purple-500/50 transition-all duration-300">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight text-white block">
                Nokwazi <span className="text-purple-400">Tech Studio</span>
              </span>
              <span className="text-[9px] text-slate-500 font-mono tracking-wider uppercase block -mt-1">
                South Africa
              </span>
            </div>
          </button>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-sans font-light max-w-sm">
            High-performance custom web development and visual design solutions. Empowering South African local businesses, entrepreneurs, and startups with elegant, secure, and responsive web platforms.
          </p>

          {/* Social icons */}
          <div className="flex gap-2.5 pt-2">
            <a
              href={FOUNDER_INFO.github}
              target="_blank"
              referrerPolicy="no-referrer"
              className="p-2.5 rounded-lg bg-white/5 hover:bg-purple-600/20 hover:text-purple-400 border border-white/5 hover:border-purple-500/30 transition-all text-slate-400"
              title="Founder GitHub Profile"
              id="footer-github"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={FOUNDER_INFO.linkedin}
              target="_blank"
              referrerPolicy="no-referrer"
              className="p-2.5 rounded-lg bg-white/5 hover:bg-purple-600/20 hover:text-purple-400 border border-white/5 hover:border-purple-500/30 transition-all text-slate-400"
              title="Founder LinkedIn Profile"
              id="footer-linkedin"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${FOUNDER_INFO.email}`}
              className="p-2.5 rounded-lg bg-white/5 hover:bg-purple-600/20 hover:text-purple-400 border border-white/5 hover:border-purple-500/30 transition-all text-slate-400"
              title="Direct Studio Email"
              id="footer-email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Directory links column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-sm text-white tracking-wide">Studio Directory</h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className="text-left text-xs text-slate-400 hover:text-purple-400 transition-colors focus:outline-none cursor-pointer"
                id={`footer-dir-btn-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Contacts column */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-display font-bold text-sm text-white tracking-wide">Work Inquiry Pointer</h4>
          <p className="text-slate-400 text-xs font-light leading-relaxed">
            Ready to request a design layout draft or budget quote? Send your outline to our founder directly. We reply in under 12–24 hours.
          </p>
          <a
            href={`mailto:${FOUNDER_INFO.email}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-md transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            id="footer-cta-email"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>nokwazitechstudio@gmail.com</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[10px] sm:text-xs font-mono">
        <div>
          &copy; {new Date().getFullYear()} Nokwazi Tech Studio. All Rights Reserved.
        </div>
        <div className="flex gap-4 items-center">
          <span>Johannesburg &bull; Cape Town &bull; Durban</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer flex items-center justify-center border border-white/5"
            title="Scroll back to top"
            id="footer-scroll-up"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
