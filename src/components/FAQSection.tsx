import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Search, Filter } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq1'); // Default first expanded

  const categories = ['All', 'Timeline', 'Pricing', 'Control', 'Process', 'Technical'];

  const filteredFaqs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpand = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto" id="faq-section">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">Common Enquiries</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
          Frequently Answered Questions
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      {/* Control panel (Search & filter categories) */}
      <div className="space-y-4 mb-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search our FAQ files... (e.g., pricing, hosting, domain)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-slate-950/90 rounded-2xl border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all"
            id="faq-search-input"
          />
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border border-white/5'
              }`}
              id={`faq-filter-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-purple-500/25"
                id={`faq-accordion-item-${faq.id}`}
              >
                {/* Accordion header button */}
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full p-6 text-left flex justify-between items-start gap-4 cursor-pointer focus:outline-none"
                  id={`faq-btn-${faq.id}`}
                >
                  <div className="flex gap-3.5 items-start">
                    <div className="p-1.5 rounded-lg bg-purple-600/10 text-purple-400 shrink-0 mt-0.5 border border-purple-500/10">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono font-semibold text-purple-400 block uppercase tracking-wider mb-1">
                        {faq.category}
                      </span>
                      <h4 className="font-display font-bold text-sm sm:text-base text-white hover:text-purple-300 transition-colors">
                        {faq.question}
                      </h4>
                    </div>
                  </div>

                  <ChevronDown className={`w-5 h-5 text-slate-500 shrink-0 mt-1 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-purple-400' : ''}`} />
                </button>

                {/* Accordion expandable body */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-300 text-xs sm:text-sm font-light leading-relaxed pl-[46px] border-t border-white/[0.03]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="text-center py-16 bg-white/[0.01] rounded-2xl border border-white/5 font-sans text-slate-400 text-sm">
            No matching questions found in this category. Search another topic!
          </div>
        )}
      </div>
    </section>
  );
}
