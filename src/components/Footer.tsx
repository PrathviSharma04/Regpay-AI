import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-bg-base border-t border-primary/20 pt-20 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Col */}
        <div className="col-span-1 md:col-span-1 flex flex-col items-start gap-4">
          <div className="font-display font-bold text-xl tracking-tight text-text-primary flex items-center">
            REGPAY AI<span className="w-1.5 h-1.5 bg-primary rounded-full ml-1" />
          </div>
          <p className="font-sans text-sm text-text-muted leading-relaxed">
            Premium technology partner engineering the digital infrastructure of tomorrow.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="#" className="text-text-muted hover:text-primary transition-colors interactive">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-text-muted hover:text-primary transition-colors interactive">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-text-muted hover:text-primary transition-colors interactive">
              <Github size={20} />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-semibold text-text-primary mb-4">Services</h4>
          <ul className="flex flex-col gap-2 font-sans text-sm text-text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">Enterprise Software</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">AI & Machine Learning</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Blockchain & Fintech</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Cloud & DevOps</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Core Banking Systems</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-display font-semibold text-text-primary mb-4">Company</h4>
          <ul className="flex flex-col gap-2 font-sans text-sm text-text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Case Studies</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold text-text-primary mb-4">Contact</h4>
          <ul className="flex flex-col gap-2 font-sans text-sm text-text-muted">
            <li>Regpay AI Private Limited</li>
            <li>Level 4, Cyber Park</li>
            <li>hello@regpayai.com</li>
            <li>+91 (000) 000-0000</li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-sans text-xs text-text-muted">
          &copy; {new Date().getFullYear()} Regpay AI Private Limited. All rights reserved.
        </div>
        <div className="flex gap-6 font-sans text-xs text-text-muted">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
