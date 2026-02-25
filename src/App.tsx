/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Hero from './components/Hero';
import Quote from './components/Quote';
import DashboardShowcase from './components/DashboardShowcase';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-orange-500/30">
      <Hero />
      <Quote />
      <DashboardShowcase />
      
      <footer className="py-24 text-center text-white/20 font-mono text-xs">
        <p>© {new Date().getFullYear()} GRUPO VORP. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </main>
  );
}
