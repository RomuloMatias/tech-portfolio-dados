import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { useRef, FC } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Overview Sales",
    category: "Comercial",
    image: "https://placehold.co/1920x1080/050505/FF6321?text=Overview+Sales+Dashboard"
  },
  {
    id: 2,
    title: "Overview Metas",
    category: "Estratégico",
    image: "https://placehold.co/1920x1080/050505/FF6321?text=Overview+Metas+Dashboard"
  },
  {
    id: 3,
    title: "Análise RFM",
    category: "CRM",
    image: "https://placehold.co/1920x1080/050505/FF6321?text=Analise+RFM+Dashboard"
  },
  {
    id: 4,
    title: "Carteira de Clientes",
    category: "Gestão",
    image: "https://placehold.co/1920x1080/050505/FF6321?text=Carteira+de+Clientes+Dashboard"
  },
  {
    id: 5,
    title: "Acompanhamento Diário",
    category: "Operacional",
    image: "https://placehold.co/1920x1080/050505/FF6321?text=Acompanhamento+Diario+Dashboard"
  }
];

interface CardProps {
  project: Project;
  i: number;
  progress: MotionValue<number>;
  range: number[];
  targetScale: number;
}

const Card: FC<CardProps> = ({ project, i, progress, range, targetScale }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  
  // 3D Rotation effect based on scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [45, 0, -15]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 1], [0, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ 
          scale, 
          rotateX: rotateX,
          opacity,
          y,
          transformPerspective: 1000
        }} 
        className="relative w-[90vw] max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-neutral-900 origin-bottom"
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
        
        <motion.div style={{ scale: imageScale }} className="w-full h-full">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-orange-500 uppercase border border-orange-500/30 rounded-full bg-orange-500/10 backdrop-blur-md"
          >
            {project.category}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl font-bold text-white font-display"
          >
            {project.title}
          </motion.h2>
        </div>
      </motion.div>
    </div>
  );
}

export default function DashboardShowcase() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <div ref={container} className="relative mt-[20vh]">
      {projects.map((project, i) => {
        const targetScale = 1 - ((projects.length - i) * 0.05);
        return (
          <Card 
            key={project.id} 
            i={i} 
            project={project} 
            progress={scrollYProgress} 
            range={[i * 0.25, 1]} 
            targetScale={targetScale} 
          />
        );
      })}
    </div>
  );
}
