import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export default function Quote() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section className="h-[50vh] flex items-center justify-center bg-black relative z-10">
      <div ref={ref} className="max-w-4xl mx-auto px-6 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-medium leading-tight font-display text-white"
        >
          <span className="text-white/30">"</span>
          Quem não mede, <span className="text-orange-500">não gerencia</span>.
          <span className="text-white/30">"</span>
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 text-white/40 font-mono text-sm"
        >
          — W. Edwards Deming
        </motion.p>
      </div>
    </section>
  );
}
