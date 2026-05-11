import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    category: 'Fintech · React · Node.js',
    title: 'Nexus Core Banking Platform',
    desc: 'A complete core banking solution for modern NBFCs capable of handling 100k+ transactions per second.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    colSpan: 'col-span-12 lg:col-span-7',
    delay: 0
  },
  {
    category: 'AI/ML · Python · React',
    title: 'Aura Fraud Detection API',
    desc: 'Real-time anomaly detection for ATM switch networks using predictive ML models.',
    tech: ['TensorFlow', 'FastAPI', 'Redis'],
    colSpan: 'col-span-12 lg:col-span-5',
    delay: 0.1
  },
  {
    category: 'Enterprise · Vue · .NET',
    title: 'Global Supply Chain Dash',
    desc: 'Live tracking & predictive supply chain logistics dashboard for a Fortune 500 retailer.',
    tech: ['Vue.js', '.NET Core', 'Azure Cloud'],
    colSpan: 'col-span-12 lg:col-span-5',
    delay: 0
  },
  {
    category: 'Blockchain · Solidity · Next.js',
    title: 'DefiPay Secure Gateway',
    desc: 'Decentralized payment gateway enabling cross-border B2B crypto settlements.',
    tech: ['Next.js', 'Solidity', 'Ethereum'],
    colSpan: 'col-span-12 lg:col-span-7',
    delay: 0.1
  }
];

export function Projects() {
  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-start mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-mono text-[11px] uppercase tracking-[0.2em] mb-4"
        >
          Featured Work
        </motion.div>
        <div className="flex w-full justify-between items-end flex-wrap gap-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight text-text-primary max-w-2xl"
          >
            Architecting the Future of Digital Infrastructure
          </motion.h2>
          <motion.button
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="text-text-primary border border-primary/30 hover:border-primary hover:bg-primary/5 px-6 py-3 rounded-full font-sans text-sm font-semibold transition-all flex items-center gap-2"
          >
            See All Projects <ArrowRight size={16} />
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: project.delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={`${project.colSpan} group block relative rounded-2xl overflow-hidden bg-surface-2 border border-primary/10`}
          >
            {/* Image Placeholder area */}
            <div className="relative h-[320px] md:h-[400px] w-full bg-surface-3 overflow-hidden">
               {/* Simulated Image Background */}
               <div className="absolute inset-0 bg-gradient-to-br from-surface-3 to-bg-base transition-transform duration-1000 group-hover:scale-105" />
               <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0ibm9uZSI+PC9yZWN0Pgo8Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSI+PC9jaXJjbGU+Cjwvc3ZnPg==')] opacity-30" />
               
               {/* Hover Overlay */}
               <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm z-10">
                  <div className="flex items-center gap-2 text-white font-display font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    View Case Study <ArrowRight size={24} />
                  </div>
               </div>

               {/* Badges & Content */}
               <div className="absolute top-6 left-6 z-0">
                  <div className="bg-surface-1/80 backdrop-blur text-secondary font-mono text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded border border-white/5">
                    {project.category}
                  </div>
               </div>
               
            </div>
            
            <div className="p-8">
              <h3 className="font-display font-bold text-2xl text-text-primary mb-3">
                {project.title}
              </h3>
              <p className="font-sans text-text-secondary text-base mb-6 max-w-xl">
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="bg-surface-1 text-text-muted text-xs font-mono px-2 py-1 rounded border border-primary/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
