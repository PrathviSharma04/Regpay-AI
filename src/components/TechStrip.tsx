import { motion } from 'motion/react';

const techs1 = ['React', 'Angular', 'Vue', 'Flutter', 'Node.js', 'Python', 'Django', 'AWS', 'Azure', 'GCP'];
const techs2 = ['Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'TensorFlow', 'Solidity', 'Ethereum', 'Stripe', 'Razorpay'];

export function TechStrip() {
  return (
    <section className="py-20 border-y border-primary/5 bg-surface-1 overflow-hidden flex flex-col gap-6">
      <div className="text-center text-primary font-mono text-[11px] uppercase tracking-[0.2em] mb-4">
        Our Tech Stack
      </div>

      <div className="relative flex overflow-x-hidden group">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: 'linear', duration: 30, repeat: Infinity }}
        >
          {[...techs1, ...techs1].map((tech, i) => (
            <div key={i} className="mx-8 font-display font-bold text-4xl text-surface-3 transition-colors duration-300 hover:text-text-primary cursor-default interactive">
              {tech}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative flex overflow-x-hidden group mt-4">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['-50%', '0%'] }}
          transition={{ ease: 'linear', duration: 35, repeat: Infinity }}
        >
          {[...techs2, ...techs2].map((tech, i) => (
            <div key={i} className="mx-8 font-display font-bold text-4xl text-surface-3 transition-colors duration-300 hover:text-secondary cursor-default interactive">
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
