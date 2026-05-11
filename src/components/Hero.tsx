import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg-base">
      {/* Subtle Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-surface-2 via-bg-base to-bg-base opacity-40 pointer-events-none" />

      {/* Constraints Container */}
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center justify-center h-full pt-16">
        
        {/* Floating elements mimicking the reference top labels */}
        <div className="absolute top-8 left-6 md:top-12 md:left-12">
           <div className="text-text-muted text-[10px] md:text-xs tracking-widest uppercase font-sans leading-tight">
             Creative<br/>studio
           </div>
        </div>

        <div className="absolute top-8 right-6 md:top-12 md:right-12">
           <div className="text-text-primary hover:text-primary transition-colors cursor-pointer interactive">
             <ArrowUpRight size={28} strokeWidth={2} />
           </div>
        </div>

        {/* Central Headline Area */}
        <div className="flex flex-col items-center text-center w-full mt-12 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center leading-[0.85] md:leading-[0.9]"
          >
            <h1 className="font-display font-medium text-[clamp(60px,10vw,140px)] tracking-[-0.04em] text-text-primary">
              WE ARE
            </h1>
            <h1 className="font-display font-medium text-[clamp(60px,10vw,140px)] tracking-[-0.04em] text-text-primary mt-1 md:mt-2">
              FULL-SERVICE
            </h1>
            
            <div className="flex flex-col md:flex-row items-center justify-center w-full mt-4 md:mt-2 gap-6 md:gap-16 md:pl-32">
               <h1 className="font-serif italic font-normal text-[clamp(70px,11vw,160px)] tracking-[-0.02em] text-text-primary">
                 AGENCY
               </h1>
               
               <p className="font-sans text-xs md:text-sm text-text-muted max-w-[260px] text-left leading-relaxed pb-4 md:pb-6">
                 The premier full-stack technology firm integrating AI and cutting-edge infrastructure to deliver best-in-class enterprise experiences.
               </p>
            </div>
          </motion.div>
        </div>

        {/* Scroll Badge */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.2, duration: 1 }}
           className="absolute bottom-12 md:bottom-16 flex items-center justify-center w-28 h-28"
        >
           {/* Text circle rotating */}
           <motion.div 
             className="absolute inset-0"
             animate={{ rotate: 360 }}
             transition={{ duration: 12, ease: "linear", repeat: Infinity }}
           >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                <text className="fill-text-muted uppercase text-[9px] tracking-[0.2em] font-mono">
                  <textPath href="#circlePath" startOffset="0%">
                     SCROLL TO EXPLORE • SCROLL TO EXPLORE •
                  </textPath>
                </text>
              </svg>
           </motion.div>
           
           <div className="w-10 h-10 rounded-full border border-text-muted/30 flex items-center justify-center text-text-primary backdrop-blur-sm z-10 interactive group hover:border-primary transition-colors">
              <ArrowDown size={16} strokeWidth={1.5} className="group-hover:translate-y-1 transition-transform group-hover:text-primary" />
           </div>
        </motion.div>

      </div>
    </section>
  );
}
