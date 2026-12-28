import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Calendar, GraduationCap, ShieldAlert, Cpu, Heart } from 'lucide-react';
import { FOUNDER_INFO } from '../data';

export default function AboutSection() {
  const skills = [
    { name: 'TypeScript & ESNext', level: '95%', icon: 'Code' },
    { name: 'React & Next.js Frameworks', level: '90%', icon: 'Laptop' },
    { name: 'Tailwind CSS UI Systems', level: '95%', icon: 'Paintbrush' },
    { name: 'Node.js & Restful APIs', level: '85%', icon: 'Server' },
    { name: 'Cybersecurity & SSL Shielding', level: '80%', icon: 'ShieldCheck' },
    { name: 'Server Deployments & DNS Map', level: '90%', icon: 'Globe' }
  ];

  const milestones = [
    {
      year: 'Core Web Engineering',
      title: 'Responsive Architecture Mastery',
      desc: 'Deep specialization in pixel-perfect fluid grids, accessibility, and client-side performance.'
    },
    {
      year: 'AI & Full-stack Sync',
      title: 'Google AI Studio Integrations',
      desc: 'Empowering local client solutions with Gemini models, automated routing systems, and advanced UX elements.'
    },
    {
      year: 'Cybersecurity Focus',
      title: 'OWASP Security Hardening',
      desc: 'Integrating advanced data-safety, safe sanitizations, SSL certificates, and client admin lockouts.'
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden" id="about-section">
      {/* Subtle glowing orb */}
      <div className="absolute -top-10 -right-10 w-72 h-72 bg-purple-600/5 rounded-full blur-[100px] -z-10" />

      {/* Main Grid Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">Our Founder & Mission</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
          The Developer Behind Nokwazi Tech Studio
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Biography Column */}
        <div className="lg:col-span-7 space-y-8">
          <div className="glass-card p-8 rounded-3xl relative overflow-hidden border border-white/5">
            {/* Ambient inner glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-blue-500" />
            
            <h3 className="font-display font-bold text-2xl text-white mb-2">{FOUNDER_INFO.name}</h3>
            <span className="text-sm font-mono text-purple-400 block mb-6">{FOUNDER_INFO.role}</span>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-sans font-light">
              {FOUNDER_INFO.about}
            </p>

            <div className="h-px bg-white/10 my-8" />

            {/* Quick Contact Portal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={`mailto:${FOUNDER_INFO.email}`}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-purple-500/20 hover:bg-purple-600/5 transition-all group"
                id="about-email-link"
              >
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Direct Email</span>
                  <span className="text-xs text-white group-hover:text-purple-400 transition-all block truncate">
                    {FOUNDER_INFO.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="flex gap-2">
                  <a
                    href={FOUNDER_INFO.github}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-purple-600/20 transition-all"
                    title="Founder GitHub Profile"
                    id="about-github-link"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={FOUNDER_INFO.linkedin}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-purple-600/20 transition-all"
                    title="Founder LinkedIn Profile"
                    id="about-linkedin-link"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Developer Socials</span>
                  <span className="text-xs text-slate-300 font-semibold block">Keep in touch</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Learning Ethos Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 to-purple-950/40 border border-indigo-500/20 flex gap-4 items-start">
            <Cpu className="w-6 h-6 text-indigo-400 shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-semibold text-white text-sm">Passionate Learning Journey</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                We believe that modern software is a continuous pursuit of refinement. Our studio documents technical growth and software commits directly on public repos, proving high quality engineering in every single deployment.
              </p>
            </div>
          </div>
        </div>

        {/* Skills & Journey Timeline Column */}
        <div className="lg:col-span-5 space-y-8">
          {/* Core Technical Capabilities */}
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5">
            <h4 className="font-display font-bold text-lg text-white mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-purple-400" />
              <span>Technical Capabilities</span>
            </h4>
            
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">{skill.name}</span>
                    <span className="text-purple-400 font-semibold">{skill.level}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Focus Milestones */}
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 relative">
            <h4 className="font-display font-bold text-lg text-white mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span>Studio Growth Focus</span>
            </h4>

            <div className="space-y-6 relative before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-0.5 before:bg-white/10">
              {milestones.map((item, idx) => (
                <div key={idx} className="flex gap-4 relative pl-1">
                  <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-purple-500/50 flex items-center justify-center shrink-0 z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider block font-semibold">
                      {item.year}
                    </span>
                    <h5 className="font-display font-bold text-sm text-white">{item.title}</h5>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
