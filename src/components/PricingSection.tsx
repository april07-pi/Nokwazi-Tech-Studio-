import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, Info, HelpCircle, CalendarDays, Calculator, Mail, Copy, CheckCircle, 
  Sparkles, ShieldCheck, Heart, Handshake, ChevronRight, Server, Globe, Settings 
} from 'lucide-react';
import { PRICING_PLANS, ADD_ONS, MAINTENANCE_PLANS, FOUNDER_INFO } from '../data';
import { PricingPlan } from '../types';

interface PricingProps {
  preselectedServiceId?: string | null;
  onClearPreselection?: () => void;
}

export default function PricingSection({ preselectedServiceId, onClearPreselection }: PricingProps) {
  // Calculator States
  const [selectedPlanId, setSelectedPlanId] = useState<string>('business');
  const [pagesCount, setPagesCount] = useState<number>(5);
  const [includeHosting, setIncludeHosting] = useState<boolean>(false);
  const [includeDomain, setIncludeDomain] = useState<boolean>(false);
  const [maintenanceLevel, setMaintenanceLevel] = useState<'none' | 'monthly' | 'hourly'>('none');
  const [copied, setCopied] = useState<boolean>(false);

  // Auto-apply preselection if passed down from services section
  useEffect(() => {
    if (preselectedServiceId) {
      const exists = PRICING_PLANS.some(p => p.id === preselectedServiceId);
      if (exists) {
        setSelectedPlanId(preselectedServiceId);
        // Set typical page counts based on package
        if (preselectedServiceId === 'landing') {
          setPagesCount(1);
        } else if (preselectedServiceId === 'portfolio') {
          setPagesCount(3);
        } else if (preselectedServiceId === 'business') {
          setPagesCount(5);
        } else if (preselectedServiceId === 'booking') {
          setPagesCount(6);
        } else if (preselectedServiceId === 'ecommerce') {
          setPagesCount(10);
        }
      } else {
        // If they selected a non-core package (like hosting), we can just toggle those options
        if (preselectedServiceId === 'hosting') setIncludeHosting(true);
        if (preselectedServiceId === 'domain') setIncludeDomain(true);
        if (preselectedServiceId === 'maintenance') setMaintenanceLevel('monthly');
      }
      
      // Clean up preselection
      if (onClearPreselection) onClearPreselection();
    }
  }, [preselectedServiceId]);

  const activePlan = PRICING_PLANS.find(p => p.id === selectedPlanId) || PRICING_PLANS[2];

  // Calculated estimates
  const baseMin = activePlan.minPrice;
  const baseMax = activePlan.maxPrice;

  // Extra pages calculations (R350 per page beyond package base)
  const getBasePages = (id: string) => {
    if (id === 'landing') return 1;
    if (id === 'portfolio') return 3;
    if (id === 'business') return 5;
    if (id === 'booking') return 6;
    return 10; // ecommerce
  };

  const basePages = getBasePages(selectedPlanId);
  const extraPages = Math.max(0, pagesCount - basePages);
  const extraMinPrice = extraPages * 350;
  const extraMaxPrice = extraPages * 500;

  // Addons calculations
  const hostingMin = includeHosting ? 500 : 0;
  const hostingMax = includeHosting ? 1000 : 0;

  const domainMin = includeDomain ? 300 : 0;
  const domainMax = includeDomain ? 500 : 0;

  // Maintenance additions
  const maintenanceMin = maintenanceLevel === 'monthly' ? 500 : maintenanceLevel === 'hourly' ? 300 : 0;
  const maintenanceMax = maintenanceLevel === 'monthly' ? 1200 : maintenanceLevel === 'hourly' ? 500 : 0;

  // Totals
  const finalMinTotal = baseMin + extraMinPrice + hostingMin + domainMin;
  const finalMaxTotal = baseMax + extraMaxPrice + hostingMax + domainMax;

  // Total Timeline
  const calculateTimeline = () => {
    let baseDays = activePlan.timeline;
    if (extraPages > 5) return 'Adds 2–3 working days';
    return baseDays;
  };

  // Compose Proposal Draft text
  const composeProposal = () => {
    const addonsText = [
      includeHosting ? 'Hosting Setup' : null,
      includeDomain ? 'Domain Connection' : null,
      maintenanceLevel === 'monthly' ? 'Monthly Maintenance Contract' : maintenanceLevel === 'hourly' ? 'Hourly Technical Support' : null
    ].filter(Boolean).join(', ');

    return `Hi Nokwazi Tech Studio,

I am requesting a customized project quote for:
- Package: ${activePlan.name}
- Page Count: ${pagesCount} pages (${extraPages} additional)
- Add-ons selected: ${addonsText || 'None'}
- Estimated Timeline: ${calculateTimeline()}

Estimated Budget Range: R${finalMinTotal.toLocaleString('en-ZA')} – R${finalMaxTotal.toLocaleString('en-ZA')}${maintenanceLevel === 'monthly' ? ' (plus monthly contract support)' : ''}

Please review this configuration and contact me with a formal proposal. 

Thank you!`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(composeProposal());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getMailtoLink = () => {
    const subject = encodeURIComponent(`Project Quote Request: ${activePlan.name}`);
    const body = encodeURIComponent(composeProposal());
    return `mailto:${FOUNDER_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto" id="pricing-section">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">Honest Pricing</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
          Transparent, Cost-Effective Packages
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 font-sans font-light">
          No hidden fees. We offer premium development packages scoped in South African Rands (ZAR), tailored for immediate business growth.
        </p>
        <div className="h-1.5 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      {/* Package Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start mb-20">
        {PRICING_PLANS.map((plan) => {
          const isPopular = plan.badge === 'Popular';
          return (
            <div
              key={plan.id}
              className={`glass-card p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between border ${
                isPopular 
                  ? 'border-purple-500/50 shadow-xl shadow-purple-600/10' 
                  : 'border-white/5'
              }`}
              id={`plan-card-${plan.id}`}
            >
              {isPopular && (
                <div className="absolute top-0 right-0 bg-purple-600 text-white font-mono text-[10px] uppercase font-bold py-1 px-4 rounded-bl-xl tracking-wider shadow">
                  Most Requested
                </div>
              )}

              <div>
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block mb-1">Package</span>
                <h3 className="font-display font-bold text-xl text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-xs min-h-[40px] leading-relaxed mb-6 font-light">{plan.description}</p>
                
                {/* Price tag */}
                <div className="mb-6 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                    {plan.priceRange}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 mt-1 flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-purple-400" />
                    <span>Est. Timeline: {plan.timeline}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">What is included:</span>
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-300">
                      <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => {
                  setSelectedPlanId(plan.id);
                  setPagesCount(getBasePages(plan.id));
                  const calcElement = document.getElementById('project-calculator');
                  if (calcElement) calcElement.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full py-3.5 rounded-2xl font-semibold text-xs text-center transition-all cursor-pointer ${
                  isPopular 
                    ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/20 hover:scale-[1.01]' 
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 hover:border-purple-500/30'
                }`}
                id={`plan-btn-${plan.id}`}
              >
                Configure This Plan
              </button>
            </div>
          );
        })}
      </div>

      {/* Addons & Maintenance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
        {/* Optional Addons */}
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5">
          <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center gap-2">
            <Server className="w-5 h-5 text-purple-400" />
            <span>Optional Technical Add-ons</span>
          </h3>
          <div className="space-y-4">
            {ADD_ONS.map((add) => (
              <div key={add.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-purple-500/20 transition-all flex justify-between items-start gap-4">
                <div>
                  <h4 className="font-display font-semibold text-sm text-white">{add.name}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed font-light">{add.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-mono font-bold text-purple-400 block">{add.priceRange}</span>
                  <span className="text-[9px] font-mono text-slate-500 block mt-0.5">Setup fee</span>
                </div>
              </div>
            ))}
            <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 text-xs text-indigo-300">
              <span className="font-semibold block mb-0.5">Handover Guarantee:</span>
              Complete admin access and database panel ownership are handed over to you with no lock-ins.
            </div>
          </div>
        </div>

        {/* Support Plans */}
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5">
          <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-400" />
            <span>Website Maintenance Contracts</span>
          </h3>
          <div className="space-y-4">
            {MAINTENANCE_PLANS.map((plan) => (
              <div key={plan.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-purple-500/20 transition-all flex justify-between items-start gap-4">
                <div>
                  <h4 className="font-display font-semibold text-sm text-white">{plan.name}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed font-light">{plan.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-mono font-bold text-blue-400 block">{plan.priceRange}</span>
                  <span className="text-[9px] font-mono text-slate-500 block mt-0.5">Flexible model</span>
                </div>
              </div>
            ))}
            <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/20 text-xs text-purple-300 flex items-start gap-2">
              <Handshake className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">Fixed Agency Partnership:</span>
                We offer tailored developer retainer rates for agencies requiring ongoing monthly web design services.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Cost Calculator & Proposal Draft Center */}
      <div className="glass-card p-8 md:p-10 rounded-3xl border border-purple-500/20 relative overflow-hidden" id="project-calculator">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[60px] -z-10" />
        
        {/* Header inside card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/5">
          <div>
            <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-[10px] font-mono text-purple-300 border border-purple-500/20 inline-flex items-center gap-1.5 mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Project Budget Tool</span>
            </span>
            <h3 className="font-display font-extrabold text-2xl text-white">Interactive Quote Estimator</h3>
            <p className="text-xs text-slate-400 mt-1">Configure your design specifications below to compose an instant, copy-ready quote request.</p>
          </div>
          
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-right min-w-[200px]">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Est. ZAR Budget Range</span>
            <span className="text-xl sm:text-2xl font-display font-extrabold text-white">
              R{finalMinTotal.toLocaleString('en-ZA')} – R{finalMaxTotal.toLocaleString('en-ZA')}
            </span>
            <span className="text-[10px] text-purple-400 block font-mono mt-0.5">Est. Timeline: {calculateTimeline()}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Base Package */}
            <div className="space-y-3">
              <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-widest block">
                1. Select Core Website Package
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PRICING_PLANS.map((p) => {
                  const isSelected = selectedPlanId === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedPlanId(p.id);
                        setPagesCount(getBasePages(p.id));
                      }}
                      className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-purple-600/20 border-purple-500 text-white shadow-lg shadow-purple-600/5' 
                          : 'bg-white/[0.02] border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200'
                      }`}
                      id={`calc-select-plan-${p.id}`}
                    >
                      <span className="block truncate">{p.name}</span>
                      <span className="block font-mono text-[10px] text-purple-400 mt-1">From R{p.minPrice.toLocaleString('en-ZA')}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Page Customizer */}
            <div className="space-y-3 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono font-semibold text-slate-400 uppercase tracking-widest">
                  2. Customize Total Pages
                </span>
                <span className="font-mono text-purple-400 font-bold bg-purple-500/10 px-2 py-0.5 rounded-md">
                  {pagesCount} Pages Selected
                </span>
              </div>
              
              <div className="pt-2">
                <input
                  type="range"
                  min={basePages}
                  max={30}
                  value={pagesCount}
                  onChange={(e) => setPagesCount(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer h-1 bg-white/10 rounded-lg appearance-none"
                  id="calc-pages-slider"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                  <span>Package Base ({basePages} pgs)</span>
                  {extraPages > 0 && <span className="text-purple-400">+{extraPages} additional pages (+R{extraMinPrice.toLocaleString('en-ZA')} est.)</span>}
                  <span>Max 30 pgs</span>
                </div>
              </div>
            </div>

            {/* Step 3: Server Add-ons */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-widest block">
                3. Select Deployment & DNS Add-ons
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setIncludeHosting(!includeHosting)}
                  className={`p-4 rounded-2xl border text-left flex gap-3 items-center transition-all cursor-pointer ${
                    includeHosting 
                      ? 'bg-purple-600/20 border-purple-500 text-white' 
                      : 'bg-white/[0.02] border-white/5 text-slate-400 hover:border-white/10'
                  }`}
                  id="calc-addon-hosting"
                >
                  <div className={`p-1.5 rounded-lg border ${includeHosting ? 'bg-purple-500/20 border-purple-400 text-purple-300' : 'bg-white/5 border-white/10 text-slate-500'}`}>
                    <Server className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-display font-bold text-xs text-white block">Hosting Setup</span>
                    <span className="font-mono text-[10px] text-slate-500 block mt-0.5">+R500 - R1,000</span>
                  </div>
                </button>

                <button
                  onClick={() => setIncludeDomain(!includeDomain)}
                  className={`p-4 rounded-2xl border text-left flex gap-3 items-center transition-all cursor-pointer ${
                    includeDomain 
                      ? 'bg-purple-600/20 border-purple-500 text-white' 
                      : 'bg-white/[0.02] border-white/5 text-slate-400 hover:border-white/10'
                  }`}
                  id="calc-addon-domain"
                >
                  <div className={`p-1.5 rounded-lg border ${includeDomain ? 'bg-purple-500/20 border-purple-400 text-purple-300' : 'bg-white/5 border-white/10 text-slate-500'}`}>
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-display font-bold text-xs text-white block">Domain Mapping</span>
                    <span className="font-mono text-[10px] text-slate-500 block mt-0.5">+R300 - R500</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Step 4: Maintenance Integration */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-widest block">
                4. Ongoing Maintenance Preference
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'none', label: 'No Support Needed', sub: 'Self managed' },
                  { id: 'monthly', label: 'Monthly Retainer', sub: '+R500 – R1,200/mo' },
                  { id: 'hourly', label: 'Ad-hoc Hourly', sub: '+R300 – R500/hr' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMaintenanceLevel(m.id as any)}
                    className={`p-3 rounded-xl text-left border text-xs font-semibold transition-all cursor-pointer ${
                      maintenanceLevel === m.id
                        ? 'bg-purple-600/20 border-purple-500 text-white'
                        : 'bg-white/[0.02] border-white/5 text-slate-400 hover:border-white/10'
                    }`}
                    id={`calc-maint-${m.id}`}
                  >
                    <span className="block truncate font-display font-bold">{m.label}</span>
                    <span className="block font-mono text-[9px] text-slate-500 mt-1">{m.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Draft Composer output */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-widest block">
              5. Live Proposal Draft Output
            </span>

            <div className="relative">
              <textarea
                readOnly
                value={composeProposal()}
                className="w-full h-80 p-5 rounded-2xl bg-slate-950/80 border border-white/10 text-xs font-mono text-slate-300 leading-relaxed focus:outline-none resize-none select-text"
                id="calc-proposal-output-box"
              />
              
              {/* Floating Copy Confirmation bubble */}
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-0 bg-slate-950/95 rounded-2xl flex flex-col items-center justify-center gap-2 border border-purple-500/50"
                  >
                    <CheckCircle className="w-10 h-10 text-purple-400" />
                    <span className="text-sm font-semibold text-white">Copied to Clipboard!</span>
                    <span className="text-[10px] text-slate-400 text-center px-4 mt-1">You can now open your preferred mail app and paste it directly.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quote actions */}
            <div className="flex gap-3">
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/30 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
                id="calc-copy-proposal-btn"
              >
                <Copy className="w-4 h-4 text-slate-400" />
                <span>Copy Draft Spec</span>
              </button>

              <a
                href={getMailtoLink()}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-xs font-semibold text-white transition-all shadow-lg shadow-purple-600/10 cursor-pointer"
                id="calc-send-proposal-btn"
              >
                <Mail className="w-4 h-4" />
                <span>Email Nokwazi</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
