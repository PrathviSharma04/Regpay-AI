import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Regpay AI completely overhauled our legacy banking system without a single minute of downtime. Their expertise in secure fintech architecture is unparalleled.",
    name: "Rajesh S.",
    role: "CTO, Vanguard Nidhi Ltd.",
    initials: "RS"
  },
  {
    quote: "Working with them felt like an extension of our own team. They grasp complex data pipeline requirements instantly and execute with precision.",
    name: "Elena M.",
    role: "VP Engineering, HealthSync",
    initials: "EM"
  },
  {
    quote: "The only agency we trust with our enterprise smart contracts. Fast, incredibly secure, and code quality that genuinely impresses.",
    name: "David K.",
    role: "Founder, DefiFlow",
    initials: "DK"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="bg-surface-2 p-8 border border-primary/10 rounded-2xl relative"
          >
            <Quote size={48} className="text-primary/20 absolute top-6 left-6" />
            <p className="font-sans text-lg text-text-primary italic leading-relaxed relative z-10 mt-6 mb-8">
              "{t.quote}"
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-display font-bold text-lg border border-primary/30">
                {t.initials}
              </div>
              <div>
                <div className="font-display font-semibold text-[15px] text-text-primary">{t.name}</div>
                <div className="font-sans text-[12px] text-text-muted">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
