import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Send, Github, Linkedin, ShieldCheck, 
  Sparkles, CheckCircle2, User, Phone, FileText, Globe 
} from 'lucide-react';
import { FOUNDER_INFO } from '../data';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: 'Web Development Proposal',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }

    setLoading(true);
    // Simulate SMTP network call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Save query locally to simulate persistent backup
      const submissions = JSON.parse(localStorage.getItem('nokwazi_inquiries') || '[]');
      submissions.push({ ...formData, date: new Date().toISOString() });
      localStorage.setItem('nokwazi_inquiries', JSON.stringify(submissions));
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      subject: 'Web Development Proposal',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto" id="contact-section">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">Let's Connect</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
          Kickstart Your Digital Project
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 font-sans font-light">
          Have an idea or ready to request a detailed design quote? Reach out to Nokwazi Tech Studio today and let’s construct something amazing.
        </p>
        <div className="h-1.5 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Info Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-8 rounded-3xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600" />
            
            <h3 className="font-display font-bold text-xl text-white mb-6">Studio Headquarters</h3>
            
            <div className="space-y-6">
              {/* Direct email link */}
              <a
                href={`mailto:${FOUNDER_INFO.email}`}
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] hover:bg-purple-600/10 border border-white/5 hover:border-purple-500/30 transition-all group"
                id="contact-direct-email"
              >
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">General Enquiries</span>
                  <span className="text-sm text-white font-semibold block group-hover:text-purple-400 mt-1 transition-all">
                    {FOUNDER_INFO.email}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">Response within 12–24 hours</span>
                </div>
              </a>

              {/* GitHub Link */}
              <a
                href={FOUNDER_INFO.github}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] hover:bg-purple-600/10 border border-white/5 hover:border-purple-500/30 transition-all group"
                id="contact-github-link"
              >
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-all">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">GitHub Repositories</span>
                  <span className="text-sm text-white font-semibold block group-hover:text-purple-400 mt-1 transition-all">
                    april07-pi
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">Review our open source codebase</span>
                </div>
              </a>

              {/* LinkedIn Link */}
              <a
                href={FOUNDER_INFO.linkedin}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] hover:bg-purple-600/10 border border-white/5 hover:border-purple-500/30 transition-all group"
                id="contact-linkedin-link"
              >
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-all">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Professional Networks</span>
                  <span className="text-sm text-white font-semibold block group-hover:text-purple-400 mt-1 transition-all">
                    Nokwazi Nobuhle Xaba
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">Connect for corporate contracts</span>
                </div>
              </a>
            </div>
          </div>

          {/* Secure Trust Stamp */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-950/20 to-indigo-950/20 border border-purple-500/20 flex gap-4 items-start">
            <ShieldCheck className="w-6 h-6 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display font-semibold text-white text-xs">Secure Handshake SLA</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                All client proposals, source code files, database structures, and personal credentials submitted to Nokwazi Tech Studio are bound by standard South African NDA procedures. Your code and assets remain entirely private.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/5">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  id="studio-contact-form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Your Name *</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Nokwazi Xaba"
                          className="w-full pl-10 pr-4 py-3 bg-slate-950/50 rounded-xl border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="client@company.co.za"
                          className="w-full pl-10 pr-4 py-3 bg-slate-950/50 rounded-xl border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Company */}
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-light">Company (Optional)</label>
                      <div className="relative">
                        <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          id="company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Global Brands SA"
                          className="w-full pl-10 pr-4 py-3 bg-slate-950/50 rounded-xl border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-light">Phone Contact (Optional)</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+27 71 234 5678"
                          className="w-full pl-10 pr-4 py-3 bg-slate-950/50 rounded-xl border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Subject selector */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Regarding Matter</label>
                    <div className="relative">
                      <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-slate-950/50 rounded-xl border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-all appearance-none cursor-pointer"
                      >
                        <option value="Web Development Proposal" className="bg-slate-950 text-white">Custom Web Development Proposal</option>
                        <option value="Website Redesign Enquiry" className="bg-slate-950 text-white">Website Redesign Overhaul</option>
                        <option value="Ongoing Maintenance Retainer" className="bg-slate-950 text-white">Monthly Maintenance Retainer</option>
                        <option value="Technical Consulting/AI Integration" className="bg-slate-950 text-white">Consulting & AI Integrations</option>
                        <option value="Partnership / White label Support" className="bg-slate-950 text-white">Agency Partnership Contract</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Project Narrative *</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Detail your target timeline, pages, features, and specific business goals here..."
                      className="w-full p-4 bg-slate-950/50 rounded-xl border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold text-xs tracking-wide uppercase transition-all shadow-lg shadow-purple-600/20 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    id="submit-contact-form-btn"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <span>Broadcasting Secure Packet...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Proposal Request</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="w-16 h-16 bg-purple-600/20 border border-purple-500 text-purple-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-white">Inquiry Broadcasted Successfully!</h3>
                    <p className="text-slate-400 text-xs sm:text-sm mt-2 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Nokwazi Tech Studio, <span className="text-purple-300 font-semibold">{formData.name}</span>! Your proposal details have been safely logged. We will review your scope and follow up within 12–24 hours.
                    </p>
                  </div>

                  {/* Summary card */}
                  <div className="bg-slate-950/60 border border-white/5 p-5 rounded-2xl max-w-md mx-auto text-left space-y-2.5 text-xs font-mono">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Receipt Summary</span>
                    <div><span className="text-slate-500">Sender:</span> <span className="text-white">{formData.email}</span></div>
                    <div><span className="text-slate-500">Subject:</span> <span className="text-purple-300">{formData.subject}</span></div>
                    <div><span className="text-slate-500">Matter:</span> <span className="text-slate-400 line-clamp-2">{formData.message}</span></div>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-slate-300 cursor-pointer"
                    >
                      Compose Another Inquiry
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
