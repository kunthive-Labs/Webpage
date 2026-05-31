import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

// --- Components: Geometric Illustrations ---

const DiagramOne = () => (
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-40">
    <rect x="50" y="50" width="300" height="200" stroke="#333" strokeWidth="1" />
    <line x1="50" y1="100" x2="350" y2="100" stroke="#333" strokeWidth="1" />
    <line x1="50" y1="150" x2="350" y2="150" stroke="#333" strokeWidth="1" />
    <line x1="50" y1="200" x2="350" y2="200" stroke="#333" strokeWidth="1" />
    <line x1="150" y1="50" x2="150" y2="250" stroke="#333" strokeWidth="1" />
    <circle cx="250" cy="125" r="40" stroke="#666" strokeWidth="1" strokeDasharray="4 4" />
    <path d="M150 150L250 125L350 150" stroke="#FFF" strokeWidth="0.5" />
  </svg>
);

const DiagramTwo = () => (
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-40">
    <circle cx="200" cy="150" r="100" stroke="#333" strokeWidth="1" />
    <circle cx="200" cy="150" r="70" stroke="#444" strokeWidth="1" />
    <circle cx="200" cy="150" r="40" stroke="#666" strokeWidth="1" />
    <line x1="200" y1="50" x2="200" y2="250" stroke="#333" strokeWidth="1" />
    <line x1="100" y1="150" x2="300" y2="150" stroke="#333" strokeWidth="1" />
    <rect x="180" y="130" width="40" height="40" stroke="#FFF" strokeWidth="0.5" transform="rotate(45 200 150)" />
  </svg>
);

const DiagramThree = () => (
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-40">
    <path d="M50 250L150 50L250 250L350 50" stroke="#333" strokeWidth="1" />
    <rect x="140" y="40" width="20" height="20" stroke="#FFF" strokeWidth="1" />
    <rect x="240" y="240" width="20" height="20" stroke="#FFF" strokeWidth="1" />
    <line x1="50" y1="50" x2="350" y2="250" stroke="#222" strokeWidth="1" />
    <line x1="50" y1="250" x2="350" y2="50" stroke="#222" strokeWidth="1" />
  </svg>
);

// --- Data ---

const projects = [
  {
    id: "01",
    title: "Neuro-Symbolic API",
    description: "A specialized bridge for integrating large language models with deterministic symbolic reasoning. Designed for mission-critical AI applications requiring zero-shot reliability.",
    status: "Production",
    github: "https://github.com/Kunthive-Labs/neuro-symbolic-api",
    illustration: <DiagramOne />
  },
  {
    id: "02",
    title: "Vision-Language Embeddings",
    description: "Multimodal embedding models optimized for edge device inference. Achieving state-of-the-art retrieval performance across diverse visual-textual datasets.",
    status: "Alpha",
    github: "https://github.com/Kunthive-Labs/vision-embeddings",
    illustration: <DiagramTwo />
  },
  {
    id: "03",
    title: "Autonomous Agent Core",
    description: "The architectural foundation for long-context autonomous agents. Featuring hierarchical goal decomposition and persistent state management.",
    status: "Experimental",
    github: "https://github.com/Kunthive-Labs/agent-core",
    illustration: <DiagramThree />
  }
];

// --- Animation Variants ---

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }
  }
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.1 } }
};

// --- Main Component ---

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
      
      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col justify-center py-[120px]">
        <div className="container-custom">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-12"
          >
            <motion.h1 
              variants={fadeIn}
              className="hero-heading font-bold text-white max-w-[900px]"
            >
              Architecting the next<br />
              generation of autonomous<br />
              intelligence.
            </motion.h1>
            
            <motion.p 
              variants={fadeIn}
              className="text-xl md:text-2xl text-[#A1A1AA] font-normal leading-relaxed max-w-[640px]"
            >
              Kunthive Labs is an AI research and product collective. We build high-performance systems that bridge the gap between neural reasoning and symbolic logic.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section-border">
        {projects.map((project) => (
          <div key={project.id} className="section-border first:border-t-0 py-[80px]">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] gap-20 items-start">
                
                {/* Left Column */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeIn}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-4 text-xs font-medium tracking-[0.2em] text-[#52525B] uppercase">
                    <span>{project.id}</span>
                    <div className="w-1 h-1 bg-[#27272A] rounded-full" />
                    <span>{project.status}</span>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">{project.title}</h3>
                    <p className="text-lg text-[#A1A1AA] leading-relaxed font-normal max-w-[540px]">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-medium text-white transition-all"
                    >
                      <span className="link-underline">View on GitHub</span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>

                {/* Right Column: Illustration */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, delay: 0.2 }}
                  className="h-[300px] md:h-[360px] bg-[#0A0A0A] border border-[#1A1A1A] rounded-[2px] flex items-center justify-center overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(#1A1A1A_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
                  <div className="relative w-full h-full max-w-[80%] max-h-[80%]">
                    {project.illustration}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Build With Us (Collaboration) Section */}
      <section className="section-border pt-[100px] pb-[120px]">
        <div className="container-custom">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-16"
          >
            <motion.h2 
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold tracking-tight"
            >
              Build with us.
            </motion.h2>
            
            <motion.p 
              variants={fadeIn}
              className="text-xl md:text-2xl text-[#A1A1AA] leading-relaxed max-w-[640px] font-normal"
            >
              We are actively seeking collaborators for open-source AI initiatives, research explorations, and experimental tool development. 
            </motion.p>

            <motion.div 
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-10 sm:gap-20 pt-8"
            >
              <div className="group flex flex-col gap-3">
                <span className="text-xs font-medium tracking-[0.2em] text-[#52525B] uppercase">Email</span>
                <a 
                  href="mailto:contact@kunthive.com"
                  className="text-lg font-medium hover:text-[#A1A1AA] transition-colors border-b border-transparent hover:border-[#1A1A1A] pb-1 w-fit"
                >
                  contact@kunthive.com
                </a>
              </div>
              
              <div className="group flex flex-col gap-3">
                <span className="text-xs font-medium tracking-[0.2em] text-[#52525B] uppercase">GitHub</span>
                <a 
                  href="https://github.com/Kunthive-Labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#A1A1AA] transition-colors border-b border-transparent hover:border-[#1A1A1A] pb-1 w-fit"
                >
                  <span className="text-lg font-medium">@Kunthive-Labs</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="section-border py-12">
        <div className="container-custom flex justify-between items-center text-[11px] font-medium tracking-[0.2em] text-[#52525B] uppercase">
          <span>Kunthive Labs © 2026</span>
          <div className="hidden sm:flex gap-8">
            <span className="hover:text-white cursor-default transition-colors">Neural reasoning</span>
            <span className="hover:text-white cursor-default transition-colors">Symbolic logic</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
