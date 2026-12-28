import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, Paintbrush, CalendarDays, ShoppingBag, Zap, Cpu, Layers, Server, Globe, 
  ArrowRight, Check, Clock, Coins, Search, Sparkles 
} from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'websites' | 'infrastructure' | 'support'>('all');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Briefcase': return <Briefcase className="w-6 h-6" />;
      case 'Paintbrush': return <Paintbrush className="w-6 h-6" />;
      case 'CalendarDays': return <CalendarDays className="w-6 h-6" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      case 'Server': return <Server className="w-6 h-6" />;
      case 'Globe': return <Globe className="w-6 h-6" />;
      default: return <Briefcase className="w-6 h-6" />;
    }
  };

  const getServiceCategory = (id: string): 'websites' | 'infrastructure' | 'support' => {
    if (['business', 'portfolio', 'booking', 'ecommerce', 'landing'].includes(id)) {
      return 'websites';
    }
    if (['hosting', 'domain'].includes(id)) {
      return 'infrastructure';
    }
    return 'support'; // maintenance, redesign
  };

  const filteredServices = SERVICES.filter(service => {
    const category = getServiceCategory(service.id);
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeCategory === 'all') return matchesSearch;
    return category === activeCategory && matchesSearch;
  });

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto" id="services-section">
      {/* Title block */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">Our Expertise</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
          Specialized Digital Agency Services
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 font-sans font-light">
          We construct high-fidelity websites engineered to run fast, convert leads, and provide beautiful mobile usability.
        </p>
        <div className="h-1.5 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      {/* Control Panel (Search & Filter) */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
        {/* Tab Filters */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {[
            { id: 'all', label: 'All Offerings' },
            { id: 'websites', label: 'Custom Websites' },
            { id: 'infrastructure', label: 'Hosting & Server' },
            { id: 'support', label: 'Support & Redesign' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
              id={`filter-cat-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 rounded-xl border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all"
            id="service-search-input"
          />
        </div>
      </div>

      {/* Grid listing */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => {
            const isWebPackage = ['business', 'portfolio', 'booking', 'ecommerce', 'landing'].includes(service.id);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass-card p-6 md:p-8 rounded-3xl flex flex-col justify-between glass-card-hover relative overflow-hidden group border border-white/5"
                id={`service-card-${service.id}`}
              >
                {/* Visual Accent Layer */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-[40px] group-hover:bg-purple-600/10 transition-all duration-500" />
                
                <div>
                  {/* Icon & Core Info */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-purple-600/10 text-purple-400 border border-purple-500/20 group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-500 group-hover:shadow-lg group-hover:shadow-purple-500/20 transition-all duration-500">
                      {getIcon(service.icon)}
                    </div>
                    {isWebPackage && (
                      <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-[10px] font-mono text-purple-300 border border-purple-500/20 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>Core Web Package</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-xl text-white group-hover:text-purple-300 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-400 text-xs md:text-sm font-light mt-3 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-3 my-6 pt-5 border-t border-white/5 text-[11px] font-mono">
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span className="truncate" title="Timeline">{service.typicalTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-purple-300 font-semibold">
                      <Coins className="w-3.5 h-3.5 text-purple-400" />
                      <span className="truncate" title="Pricing">{service.basePrice}</span>
                    </div>
                  </div>

                  {/* Features bullet list */}
                  <div className="space-y-2 mt-2">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex gap-2 items-start text-xs text-slate-300 font-sans">
                        <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Trigger Action */}
                <div className="mt-8 pt-5 border-t border-white/5">
                  <button
                    onClick={() => onSelectService(service.id)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-white/[0.02] hover:bg-purple-600 border border-white/5 hover:border-purple-500 hover:text-white transition-all text-xs font-semibold text-slate-300 group-hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    id={`service-cta-btn-${service.id}`}
                  >
                    <span>{isWebPackage ? 'Configure Package Estimate' : 'Inquire This Offering'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/[0.01] rounded-3xl border border-white/5 max-w-xl mx-auto">
          <p className="text-slate-400 font-sans">No matching studio services found. Try typing another keyword!</p>
          <button
            onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
            className="mt-4 text-xs font-semibold text-purple-400 hover:text-purple-300 underline"
          >
            Reset filter searches
          </button>
        </div>
      )}
    </section>
  );
}
