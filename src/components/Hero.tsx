import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Server, Laptop, ShieldCheck } from 'lucide-react';
import { FOUNDER_INFO } from '../data';

interface HeroProps {
  onCtaClick: (tabId: string) => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden tech-grid px-4 md:px-8">
      {/* Decorative Radial Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-600/10 rounded-full blur-[100px] md:blur-[150px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse [animation-delay:2s]" />

      <div className="max-w-5xl mx-auto text-center z-10">
        {/* Startup Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin [animation-duration:4s]" />
          <span>Proudly South African Digital Studio</span>
        </motion.div>

        {/* Display Typography Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-tight text-white max-w-4xl mx-auto"
        >
          Designing <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400">Digital Experiences</span>
        </motion.h1>

        {/* Dynamic Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-slate-300 text-base sm:text-lg md:text-xl font-sans font-light mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          Building websites that help businesses grow. We combine modern aesthetics, clean React code, and secure cloud setups to accelerate your brand.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button
            onClick={() => onCtaClick('pricing')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-all shadow-lg shadow-purple-600/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            id="hero-cta-quote"
          >
            <span>Estimate Project Cost</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onCtaClick('services')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-purple-500/30 font-semibold transition-all cursor-pointer"
            id="hero-cta-services"
          >
            <span>Explore Studio Services</span>
          </button>
        </motion.div>

        {/* Professional Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-20 pt-10 border-t border-white/5 text-slate-400 text-xs font-mono"
        >
          <div className="flex items-center justify-center gap-3 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
            <Laptop className="w-5 h-5 text-purple-400 shrink-0" />
            <div className="text-left">
              <span className="block text-white font-semibold font-display text-sm">Responsive UI</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">Pixel-perfect on all displays</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
            <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
            <div className="text-left">
              <span className="block text-white font-semibold font-display text-sm">Secure Coding</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">Built on OWASP practices</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
            <Server className="w-5 h-5 text-fuchsia-400 shrink-0" />
            <div className="text-left">
              <span className="block text-white font-semibold font-display text-sm">Cloud Scale</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">Fast hosting & custom DNS</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
