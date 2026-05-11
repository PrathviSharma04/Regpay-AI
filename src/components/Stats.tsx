import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';

const stats = [
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 11, suffix: '', label: 'Service Verticals' },
  { value: 98, suffix: '%', label: 'Client Retention' },
  { value: 7, suffix: '+', label: 'Years of Innovation' },
];

function CountUp({ target, duration }: { target: number, duration: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      // First, increment slowly if target is small, faster if large.
      const increment = target / (duration / 16); 
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [target, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export function Stats() {
  return (
    <section className="w-full bg-surface-1 border-t border-b border-primary/10 py-20 relative overflow-hidden">
      {/* Background Noise/Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
        {stats.map((stat, i) => (
          <motion.div 
             key={i}
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: i * 0.1, duration: 0.7 }}
             className="flex flex-col items-center gap-2"
          >
            <div className="font-display font-extrabold text-5xl md:text-6xl text-secondary">
              <CountUp target={stat.value} duration={1500} />
              {stat.suffix}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary/80 mt-2">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
