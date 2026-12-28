import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Coffee, Code, CheckCircle, Ship, Calendar, 
  ChevronRight, ArrowRight, Hourglass, Check 
} from 'lucide-react';
import { PROCESS_STEPS } from '../data';

export default function ProcessSection() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const activeStep = PROCESS_STEPS[activeStepIdx];

  const getStepIcon = (index: number) => {
    switch (index) {
      case 0: return <Coffee className="w-5 h-5 text-purple-400" />;
      case 1: return <Sparkles className="w-5 h-5 text-fuchsia-400" />;
      case 2: return <Code className="w-5 h-5 text-blue-400" />;
      case 3: return <CheckCircle className="w-5 h-5 text-indigo-400" />;
      default: return <Ship className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto" id="process-section">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">Our Workflow</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
          The 10-Day Studio Blueprint
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 font-sans font-light">
          A highly structured, fast-paced development workflow designed to launch your web platform in record time without compromising security or code quality.
        </p>
        <div className="h-1.5 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Stepper Buttons Column */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2 pl-2">Workflow milestones</span>
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStepIdx(idx)}
                className={`w-full p-4.5 rounded-2xl border text-left flex items-center gap-4 transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-purple-600/10 border-purple-500 text-white shadow-lg shadow-purple-600/5' 
                    : 'bg-white/[0.01] border-white/5 text-slate-400 hover:bg-white/[0.03] hover:border-white/10 hover:text-slate-200'
                }`}
                id={`process-step-btn-${idx}`}
              >
                {/* Step indicator index bubble */}
                <div className={`w-8 h-8 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                  isActive 
                    ? 'bg-purple-600 text-white border-purple-500' 
                    : 'bg-slate-900 text-slate-500 border-white/10'
                }`}>
                  {step.number}
                </div>

                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center gap-2">
                    <span className="font-display font-bold text-sm block truncate">{step.title}</span>
                    <span className="text-[10px] font-mono text-purple-400 shrink-0 font-semibold bg-purple-500/10 px-2 py-0.5 rounded-md">
                      {step.duration}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 block truncate mt-0.5 font-light">{step.description}</span>
                </div>

                <ChevronRight className={`w-4 h-4 text-slate-600 shrink-0 transition-transform ${isActive ? 'rotate-90 text-purple-400' : ''}`} />
              </button>
            );
          })}
        </div>

        {/* Detailed Pane Column */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStepIdx}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-8 md:p-10 rounded-3xl border border-white/10 relative overflow-hidden min-h-[380px] flex flex-col justify-between"
              id="active-process-detail-card"
            >
              {/* Floating element decorative */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/5 rounded-full blur-[50px] -z-10" />

              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-purple-600/15 border border-purple-500/20">
                      {getStepIcon(activeStepIdx)}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-semibold">Active Workflow Phase</span>
                      <h4 className="font-display font-extrabold text-xl text-white">{activeStep.title}</h4>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-slate-300 font-mono text-xs">
                    <Hourglass className="w-3.5 h-3.5 text-slate-500" />
                    <span>Est. {activeStep.duration}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans font-light">
                    {activeStep.description}
                  </p>
                  
                  <div className="h-px bg-white/5" />
                  
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-light">
                    {activeStep.details}
                  </p>
                </div>
              </div>

              {/* Bottom Assurance Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 pt-6 border-t border-white/5 text-xs text-slate-400">
                <div className="flex gap-2 items-center">
                  <div className="w-4 h-4 rounded bg-purple-600/10 text-purple-400 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Continuous communication</span>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="w-4 h-4 rounded bg-purple-600/10 text-purple-400 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>100% Client handover ownership</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
