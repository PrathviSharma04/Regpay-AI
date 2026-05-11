import { motion } from 'motion/react';
import { Building, Vault, Rocket, ShoppingCart, Activity, Landmark, Users, Database } from 'lucide-react';

const industries = [
  { icon: Landmark, title: 'Banking & Finance', desc: 'Core systems & integrations' },
  { icon: Vault, title: 'NBFC & Nidhi', desc: 'Loan & deposit management' },
  { icon: Rocket, title: 'Fintech Startups', desc: 'Agile MVP to scaling' },
  { icon: ShoppingCart, title: 'E-commerce', desc: 'Secure retail platforms' },
  { icon: Activity, title: 'Healthcare IT', desc: 'Compliant health tech' },
  { icon: Building, title: 'Government & PSU', desc: 'Large-scale public infra' },
  { icon: Users, title: 'MLM & Network', desc: 'Hierarchical databases' },
  { icon: Database, title: 'SaaS Platforms', desc: 'Multi-tenant architectures' },
];

export function Industries() {
  return (
    <section id="industries" className="py-32 bg-surface-1 border-t border-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-mono text-[11px] uppercase tracking-[0.2em] mb-4"
          >
            Where We Excel
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight text-text-primary"
          >
            Industries We Power
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group bg-surface-2 p-8 border border-primary/10 hover:border-primary/30 transition-colors relative overflow-hidden flex flex-col items-center text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <ind.icon size={36} className="text-secondary mb-4 group-hover:scale-110 group-hover:text-primary transition-all duration-300" strokeWidth={1.5} />
              <h3 className="font-display font-semibold text-lg text-text-primary mb-2 relative z-10">{ind.title}</h3>
              <p className="font-sans text-sm text-text-muted relative z-10">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
