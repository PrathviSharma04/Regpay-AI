import { motion } from 'motion/react';
import { 
  MonitorSmartphone, 
  Smartphone, 
  Building2, 
  BrainCircuit, 
  Bitcoin, 
  CloudCog, 
  Wand2, 
  BarChart4, 
  TestTube2, 
  Landmark, 
  CreditCard 
} from 'lucide-react';

const services = [
  { icon: MonitorSmartphone, title: 'Web Development', points: ['React & Next.js', 'Angular & Vue', 'Progressive Web Apps', 'Custom API Integration', 'Performance Tuning'] },
  { icon: Smartphone, title: 'Mobile App Development', points: ['iOS / Swift', 'Android / Kotlin', 'Flutter & React Native', 'Wearable Tech Apps', 'App Store Deployment'] },
  { icon: Building2, title: 'Enterprise Solutions', points: ['ERP Development', 'CRM Systems', 'HRMS Integration', 'Custom Dashboards', 'Legacy Modernization'] },
  { icon: BrainCircuit, title: 'AI & Machine Learning', points: ['Generative AI Models', 'Predictive Analytics', 'NLP & Chatbots', 'Computer Vision', 'Data Pipeling'] },
  { icon: Bitcoin, title: 'Blockchain & Fintech', points: ['Smart Contracts', 'Crypto Wallets', 'DeFi Protocols', 'Payment Gateways', 'Tokenization'] },
  { icon: CloudCog, title: 'Cloud & DevOps', points: ['AWS / Azure / GCP', 'CI/CD Pipelines', 'Docker & Kubernetes', 'Serverless Arch', 'Infrastructure as Code'] },
  { icon: Wand2, title: 'UI/UX Design', points: ['Wireframing & Prototyping', 'Design Systems', 'User Research', 'Usability Testing', 'Interactive Design'] },
  { icon: BarChart4, title: 'Data & Analytics', points: ['Data Warehousing', 'Business Intelligence', 'Real-time Dashboards', 'ETL Processes', 'Big Data Arch'] },
  { icon: TestTube2, title: 'Testing & QA', points: ['Automated Testing', 'Manual QA', 'Security Audits', 'Load & Stress Testing', 'Compliance Checks'] },
  { icon: Landmark, title: 'Nidhi Company Services', points: ['Core Banking Software', 'Member Management', 'Loan Origination', 'Deposit Management', 'Regulatory Compliance'] },
  { icon: CreditCard, title: 'ATM & Banking Tech', points: ['Switch Integration', 'ATM Monitoring', 'Card Issuance', 'ISO 8583 Messaging', 'Fraud Detection'] },
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-primary font-mono text-[11px] uppercase tracking-[0.2em] mb-4"
        >
          What We Build
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-4xl md:text-5xl tracking-tight text-text-primary"
        >
          End-to-End Technology Services
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group block bg-surface-2 border border-primary/10 rounded-2xl p-8 hover:-translate-y-1.5 transition-all duration-500 hover:border-primary/40 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full blur-2xl group-hover:bg-primary/20 transition-all duration-500" />
            
            <service.icon size={28} strokeWidth={1.5} className="text-primary mb-6 group-hover:scale-110 transition-transform duration-500" />
            
            <h3 className="font-display font-semibold text-xl text-text-primary mb-4">
              {service.title}
            </h3>
            
            <ul className="space-y-2.5 mb-8">
              {service.points.map((point, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-text-secondary font-sans relative pl-3">
                   <div className="absolute left-0 top-1.5 w-1 h-1 bg-secondary/50 rounded-full" />
                   {point}
                </li>
              ))}
            </ul>
            
            <div className="flex items-center gap-2 text-primary font-sans text-sm font-semibold mt-auto absolute bottom-8">
              Learn More 
              <motion.span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</motion.span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
