import { motion } from 'motion/react';
import { Lightbulb, ShieldCheck, Maximize, Zap, Handshake, ScrollText } from 'lucide-react';

const values = [
  { icon: Lightbulb, title: 'Innovation' },
  { icon: ShieldCheck, title: 'Security' },
  { icon: Maximize, title: 'Scalability' },
  { icon: Zap, title: 'Speed' },
  { icon: Handshake, title: 'Trust' },
  { icon: ScrollText, title: 'Compliance' },
];

export function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
        
        {/* Left Column - 5 cols */}
        <div className="lg:col-span-5 flex flex-col items-start gap-8">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-mono text-[11px] uppercase tracking-[0.2em] mb-4"
            >
              Who We Are
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.1] text-text-primary"
            >
              Powering Financial & Digital Ecosystems
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-4">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.05), duration: 0.5 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-surface-2 border border-primary/20 flex items-center justify-center text-secondary">
                  <v.icon size={20} strokeWidth={1.5} />
                </div>
                <span className="font-sans text-sm font-medium text-text-secondary">{v.title}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column - 7 cols */}
        <div className="lg:col-span-7 lg:pl-12 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="prose prose-invert max-w-none font-sans text-lg text-text-secondary leading-[1.8]"
          >
            <p>
              Regpay AI is a premium full-stack technology firm dedicated to engineering the digital backbones of modern enterprises. We specialize in partnering with NBFCs, banks, ambitious startups, and global enterprises to deliver regulated, zero-downtime, high-performance software systems.
            </p>
            <p className="mt-4">
              With deep domain expertise in fintech, core banking solutions, scalable cloud architectures, and machine learning integrators, we don't just build apps. We build secure, compliant, and scalable digital ecosystems designed to process millions of transactions and drive sustainable business growth.
            </p>
          </motion.div>

          {/* Timeline abstraction via horizontal list */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
             className="w-full mt-8 pt-8 border-t border-primary/10 overflow-x-auto pb-4"
          >
             <div className="flex items-start gap-12 min-w-max">
                {[
                  { year: '2017', text: 'Foundation & Initial Services' },
                  { year: '2019', text: 'Expansion into Core Fintech' },
                  { year: '2021', text: 'Enterprise AI & Cloud Division' },
                  { year: '2023', text: 'Global Banking Partnerships' },
                  { year: '2025', text: 'Next-Gen Blockchain Integrations' },
                ].map((milestone, i) => (
                  <div key={i} className="flex flex-col gap-2 relative">
                    <div className="w-3 h-3 bg-primary rounded-full mb-1 relative z-10" />
                    {i !== 4 && <div className="absolute top-1.5 left-3 w-48 h-[1px] bg-primary/20" />}
                    <div className="font-mono text-sm text-secondary font-bold">{milestone.year}</div>
                    <div className="font-sans text-xs text-text-muted max-w-[120px]">{milestone.text}</div>
                  </div>
                ))}
             </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
