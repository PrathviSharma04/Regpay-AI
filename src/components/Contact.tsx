import { motion } from 'motion/react';
import { Shield, Lock, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden flex items-center justify-center">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-primary rounded-full blur-[120px] opacity-[0.06]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 items-center">
        
        {/* Left Column */}
        <div className="flex flex-col items-start text-left">
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-mono text-[11px] uppercase tracking-[0.2em] mb-6"
          >
            Let's Build Together
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-[clamp(40px,5vw,72px)] tracking-tight text-text-primary leading-[1.1] mb-8"
          >
            Ready to Transform Your Business?
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button className="bg-primary hover:bg-primary/90 text-white font-sans text-[14px] font-semibold uppercase tracking-wide px-8 py-4 rounded-full transition-all interactive">
              Start a Project
            </button>
            <button className="border border-secondary text-secondary hover:bg-secondary/10 font-sans text-[14px] font-semibold uppercase tracking-wide px-8 py-4 rounded-full transition-all interactive">
              Schedule a Call
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 text-text-muted font-sans text-sm"
          >
            <div className="flex items-center gap-2"><Shield size={18} className="text-primary" /> NDA Protected</div>
            <div className="flex items-center gap-2"><Lock size={18} className="text-tertiary" /> ISO-grade Security</div>
            <div className="flex items-center gap-2"><Clock size={18} className="text-secondary" /> 24/7 Support</div>
          </motion.div>
        </div>

        {/* Right Column (Form) */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="bg-surface-2 border border-primary/20 rounded-2xl p-8 lg:p-10 shadow-2xl shadow-bg-base/50"
        >
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">Name</label>
              <input type="text" className="w-full bg-surface-1 border border-primary/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans text-sm" placeholder="John Doe" />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">Email</label>
              <input type="email" className="w-full bg-surface-1 border border-primary/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans text-sm" placeholder="john@company.com" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">Service Needed</label>
              <select className="w-full bg-surface-1 border border-primary/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans text-sm appearance-none">
                <option value="">Select a service category</option>
                <option value="web">Web Development</option>
                <option value="mobile">Mobile Apps</option>
                <option value="enterprise">Enterprise Software</option>
                <option value="ai">AI/ML Solutions</option>
                <option value="fintech">Blockchain / Fintech</option>
                <option value="cloud">Cloud & DevOps</option>
                <option value="banking">Banking Tech/Nidhi</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">Message</label>
              <textarea rows={4} className="w-full bg-surface-1 border border-primary/10 rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans text-sm resize-none" placeholder="Tell us about your project..."></textarea>
            </div>

            <button type="submit" className="mt-2 w-full bg-primary hover:bg-primary/80 text-white font-sans text-[14px] font-semibold uppercase tracking-wide px-8 py-4 rounded-lg transition-all shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] interactive">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
