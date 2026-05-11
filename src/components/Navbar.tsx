import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 h-[80px] flex items-center ${
        scrolled
          ? 'bg-bg-base/92 backdrop-blur-md border-b border-surface-3/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
        
        {/* Left Nav (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 w-1/3">
          <a href="#about" className="group relative text-text-primary font-sans text-xs font-medium tracking-wide interactive">
            About
          </a>
          <a href="#services" className="group relative text-text-primary font-sans text-xs font-medium tracking-wide interactive">
            Services
          </a>
        </nav>

        {/* Center Logo */}
        <div className="flex items-center justify-center w-auto md:w-1/3">
          <div className="relative flex items-center justify-center interactive">
            <span className="font-display font-medium text-lg md:text-xl tracking-tight text-text-primary uppercase">
              REGPAY AI
            </span>
          </div>
        </div>

        {/* Right Nav (Desktop) */}
        <nav className="hidden md:flex items-center justify-end gap-8 w-1/3">
          <a href="#work" className="group relative text-text-primary font-sans text-xs font-medium tracking-wide interactive">
            Cases
          </a>
          <a href="#contact" className="group relative text-text-primary font-sans text-xs font-medium tracking-wide interactive">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-text-primary interactive"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-surface-1 border-b border-surface-3 flex flex-col items-center py-8 gap-6 md:hidden">
          <a href="#about" className="text-text-primary font-sans text-sm font-medium tracking-wide" onClick={() => setIsOpen(false)}>About</a>
          <a href="#services" className="text-text-primary font-sans text-sm font-medium tracking-wide" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#work" className="text-text-primary font-sans text-sm font-medium tracking-wide" onClick={() => setIsOpen(false)}>Cases</a>
          <a href="#contact" className="text-text-primary font-sans text-sm font-medium tracking-wide" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </header>
  );
}
