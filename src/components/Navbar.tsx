import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { FOUNDER_INFO } from '../data';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: { id: string; label: string }[];
}

export default function Navbar({ activeTab, setActiveTab, tabs }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="glass-nav fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleTabClick('home')}
          className="flex items-center gap-2 group text-left focus:outline-none"
          id="nav-logo"
        >
          <div className="p-2 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400 group-hover:bg-purple-600/30 group-hover:border-purple-500/50 transition-all duration-300">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display font-bold text-lg md:text-xl tracking-tight text-white block">
              Nokwazi <span className="text-purple-400">Tech Studio</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block -mt-1">
              South Africa
            </span>
          </div>
        </button>

        {/* Desktop Tabs */}
        <div className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-300 focus:outline-none cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
                id={`tab-${tab.id}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-purple-600 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Connect Links */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={FOUNDER_INFO.github}
            target="_blank"
            referrerPolicy="no-referrer"
            className="p-2 rounded-lg bg-white/5 hover:bg-purple-600/20 hover:text-purple-400 border border-white/10 hover:border-purple-500/30 transition-all text-slate-400"
            title="Founder GitHub"
            id="desktop-github"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={FOUNDER_INFO.linkedin}
            target="_blank"
            referrerPolicy="no-referrer"
            className="p-2 rounded-lg bg-white/5 hover:bg-purple-600/20 hover:text-purple-400 border border-white/10 hover:border-purple-500/30 transition-all text-slate-400"
            title="Founder LinkedIn"
            id="desktop-linkedin"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${FOUNDER_INFO.email}`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-lg shadow-purple-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            id="desktop-contact-btn"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Request Quote</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all"
          aria-label="Toggle navigation menu"
          id="mobile-nav-toggle"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mt-4 overflow-hidden"
          >
            <div className="flex flex-col gap-1.5 p-3 rounded-2xl bg-slate-950/90 border border-white/10 backdrop-blur-xl">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    activeTab === tab.id
                      ? 'bg-purple-600 text-white font-semibold'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                  id={`mob-tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}

              <div className="h-px bg-white/10 my-2" />

              <div className="flex items-center justify-between px-2 pt-1">
                <span className="text-xs font-mono text-slate-500">Connect with Founder</span>
                <div className="flex items-center gap-3">
                  <a
                    href={FOUNDER_INFO.github}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-purple-600/20"
                    id="mob-github"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={FOUNDER_INFO.linkedin}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-purple-600/20"
                    id="mob-linkedin"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${FOUNDER_INFO.email}`}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-purple-600/20"
                    id="mob-email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
