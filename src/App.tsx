import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, ArrowRight, ShieldCheck, Zap, Laptop, Award, Cpu, 
  HelpCircle, Sparkles, MessageSquare, Briefcase, Play, CalendarDays 
} from 'lucide-react';

// Core content datasets
import { SERVICES, FOUNDER_INFO } from './data';

// Custom subcomponents
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PricingSection from './components/PricingSection';
import PortfolioSection from './components/PortfolioSection';
import ProcessSection from './components/ProcessSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Founder' },
    { id: 'services', label: 'Studio Services' },
    { id: 'pricing', label: 'ZAR Pricing' },
    { id: 'portfolio', label: 'Client Works' },
    { id: 'process', label: '10-Day Process' },
    { id: 'faq', label: 'Common FAQs' },
    { id: 'contact', label: 'Get Quote' }
  ];

  const handleSelectServiceFromCatalog = (serviceId: string) => {
    // Stage preselected service
    setPreselectedService(serviceId);
    // Move to pricing calculator tab
    setActiveTab('pricing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearPreselection = () => {
    setPreselectedService(null);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-purple-600 selection:text-white">
      {/* Decorative Grid Line System */}
      <div className="fixed inset-0 tech-grid opacity-30 pointer-events-none -z-20" />

      {/* Persistent Glassmorphism Navigation Bar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} />

      {/* Main Multi-Screen Stage Wrapper */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="pt-16"
          >
            {/* HOME VIEW: Compilation master landing page */}
            {activeTab === 'home' && (
              <div className="space-y-12">
                {/* 1. Immersive Hero Screen */}
                <Hero onCtaClick={setActiveTab} />

                {/* 2. Services Overview Panel */}
                <div className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-purple-400">Core Expertise Overview</span>
                    <h2 className="font-display font-extrabold text-3xl text-white mt-2">
                      Professional Studio Capabilities
                    </h2>
                    <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                      We craft lightning-fast React platforms optimized for conversions, booking automation, and secure payment processing.
                    </p>
                  </div>

                  {/* Top 3 Core services highlighted for preview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {SERVICES.filter(s => ['business', 'booking', 'ecommerce'].includes(s.id)).map((service, idx) => (
                      <div
                        key={service.id}
                        className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col justify-between group hover:border-purple-500/20 transition-all duration-300"
                      >
                        <div>
                          <div className="w-11 h-11 rounded-xl bg-purple-600/15 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-5 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                            {service.id === 'business' && <Briefcase className="w-5 h-5" />}
                            {service.id === 'booking' && <CalendarDays className="w-5 h-5" />}
                            {service.id === 'ecommerce' && <Sparkles className="w-5 h-5" />}
                          </div>
                          <h3 className="font-display font-bold text-lg text-white mb-2">{service.title}</h3>
                          <p className="text-slate-400 text-xs leading-relaxed font-light mb-4">{service.description}</p>
                        </div>
                        <button
                          onClick={() => handleSelectServiceFromCatalog(service.id)}
                          className="flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 hover:translate-x-1 transition-all mt-4 text-left cursor-pointer"
                        >
                          <span>Explore Package Specs</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="text-center mt-12">
                    <button
                      onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold border border-white/10 hover:border-purple-500/30 transition-all cursor-pointer"
                      id="home-view-all-services-btn"
                    >
                      <span>View All 9 Studio Offerings</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 3. Why Choose Us (WCAG, Secure, Handover, Speed) */}
                <div className="py-20 bg-slate-950/60 border-y border-white/5 px-4 md:px-8 relative">
                  <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] -z-10" />
                  
                  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left text Column */}
                    <div className="lg:col-span-5 space-y-5">
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-400">Why Nokwazi Tech Studio</span>
                      <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
                        Engineered to Help Your Business Excel
                      </h2>
                      <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                        We build high-performance web systems tailored specifically to convert browsers into paying leads. We reject bloated page-builders and hand-code fast, compliant platforms.
                      </p>

                      <div className="space-y-3 pt-2">
                        {[
                          'No-lock-in complete ownership handovers',
                          'Direct email & social contact with our founder',
                          'Tailor-made designs - no cookie-cutter layouts',
                          'Strict security setups with DNS protection'
                        ].map((txt, index) => (
                          <div key={index} className="flex gap-2.5 items-center text-xs text-slate-300 font-sans">
                            <div className="w-4 h-4 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3" />
                            </div>
                            <span>{txt}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right visual Column */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Grid Item 1: Speed */}
                      <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-3">
                        <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit">
                          <Zap className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-bold text-white text-sm">Lightning Loading Speed</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-light">
                          Our lightweight React code ensures lightning load speeds, even on fluctuating 3G/4G South African cellular networks.
                        </p>
                      </div>

                      {/* Grid Item 2: WCAG accessibility */}
                      <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-3">
                        <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 w-fit">
                          <Laptop className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-bold text-white text-sm">WCAG Accessible UI</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-light">
                          Our interfaces adhere strictly to web accessibility parameters, supporting screen readers and high color contrast.
                        </p>
                      </div>

                      {/* Grid Item 3: Safety */}
                      <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-3">
                        <div className="p-2.5 rounded-lg bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20 w-fit">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-bold text-white text-sm">Security Guardrails</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-light">
                          From secure sanitizations to SSL configurations, your server deployments are shielded against OWASP common threats.
                        </p>
                      </div>

                      {/* Grid Item 4: Admin handoffs */}
                      <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-3">
                        <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 w-fit">
                          <Award className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-bold text-white text-sm">Full Ownership & Handoff</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-light">
                          We hand over complete admin and domain controls with simplified tutorials, letting you manage your portal independently.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Development Process Preview */}
                <div className="py-12">
                  <ProcessSection />
                </div>

                {/* 5. Pricing Preview Panel */}
                <div className="py-20 bg-slate-950/40 border-t border-white/5 px-4 md:px-8 text-center">
                  <div className="max-w-xl mx-auto space-y-4">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-purple-400">Budget Blueprint</span>
                    <h2 className="font-display font-extrabold text-3xl text-white">Interactive Budget Cost Estimate</h2>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                      Calculate exact ZAR budgets with our interactive project quote composer. Select pages, servers, and support preferences instantly.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={() => { setActiveTab('pricing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm shadow-lg shadow-purple-600/20 cursor-pointer"
                        id="home-calc-cta-btn"
                      >
                        <span>Launch Cost Calculator</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 6. High Impact Contact CTA */}
                <div className="py-24 px-4 md:px-8 max-w-5xl mx-auto">
                  <div className="glass-card p-8 md:p-12 rounded-3xl border border-purple-500/20 relative overflow-hidden text-center space-y-6">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[60px] -z-10" />
                    
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-purple-300">Ready to Accelerate?</span>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white max-w-2xl mx-auto leading-tight">
                      Let's Build a Modern Digital Platform for Your Brand
                    </h2>
                    <p className="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
                      Send a proposal scope to founder Nokwazi Nobuhle Xaba. Let's design and code a beautiful, responsive, secure web platform today.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                      <button
                        onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-slate-950 hover:bg-purple-200 transition-all font-semibold text-xs uppercase tracking-wider shadow-lg cursor-pointer"
                        id="home-contact-cta-btn"
                      >
                        Request Developer Consultation
                      </button>
                      <a
                        href={`mailto:${FOUNDER_INFO.email}`}
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-purple-500/30 transition-all font-semibold text-xs uppercase tracking-wider cursor-pointer"
                      >
                        nokwazitechstudio@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ABOUT VIEW */}
            {activeTab === 'about' && <AboutSection />}

            {/* SERVICES VIEW */}
            {activeTab === 'services' && (
              <ServicesSection onSelectService={handleSelectServiceFromCatalog} />
            )}

            {/* PRICING VIEW */}
            {activeTab === 'pricing' && (
              <PricingSection 
                preselectedServiceId={preselectedService} 
                onClearPreselection={clearPreselection} 
              />
            )}

            {/* PORTFOLIO VIEW */}
            {activeTab === 'portfolio' && <PortfolioSection />}

            {/* PROCESS VIEW */}
            {activeTab === 'process' && <ProcessSection />}

            {/* FAQ VIEW */}
            {activeTab === 'faq' && <FAQSection />}

            {/* CONTACT VIEW */}
            {activeTab === 'contact' && <ContactSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Professional Footer */}
      <Footer setActiveTab={setActiveTab} tabs={tabs} />
    </div>
  );
}
