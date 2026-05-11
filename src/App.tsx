/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Industries } from './components/Industries';
import { Projects } from './components/Projects';
import { Testimonials } from './components/Testimonials';
import { TechStrip } from './components/TechStrip';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <div className="noise-overlay" />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Stats />
        <About />
        <Industries />
        <Projects />
        <Testimonials />
        <TechStrip />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
