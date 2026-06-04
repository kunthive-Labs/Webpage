import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import logo from './assets/klab-logo.png';

// --- Components: Icons ---

const Github = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Mail = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ArrowRight = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const DiscordIcon = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M18 6a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7l-4 4v-4H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h13z" />
    <circle cx="8" cy="12" r="1" fill="currentColor" />
    <circle cx="16" cy="12" r="1" fill="currentColor" />
  </svg>
);

const Menu = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const X = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

// --- Components: Geometric Illustrations ---

const SaravaposIllustration = () => (
  <div className="w-full h-full flex items-center justify-center p-4">
    <svg viewBox="0 0 1000 600" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>{`
          .line-s { fill: none; stroke: #6b7280; stroke-width: 1; vector-effect: non-scaling-stroke; }
          .soft-s { stroke: #374151; }
          .float-s { animation: float-saravapos 6s ease-in-out infinite; }
          .float2-s { animation: float-saravapos 7s ease-in-out infinite; }
          .float3-s { animation: float-saravapos 8s ease-in-out infinite; }
          .dataflow-s { stroke-dasharray: 8; animation: flow-saravapos 2s linear infinite; }
          @keyframes flow-saravapos { to { stroke-dashoffset: -16; } }
          @keyframes float-saravapos { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        `}</style>
      </defs>
      <g className="float-s">
        <polygon className="line-s" points="140,210 240,160 340,210 240,260" />
        <polygon className="line-s soft-s" points="140,210 140,330 240,380 240,260" />
        <polygon className="line-s soft-s" points="240,260 240,380 340,330 340,210" />
        <polygon className="line-s" points="140,330 240,280 340,330 240,380" />
        <line className="line-s soft-s" x1="170" y1="300" x2="310" y2="300" />
        <line className="line-s soft-s" x1="185" y1="285" x2="295" y2="285" />
      </g>
      <g className="float2-s">
        <polygon className="line-s" points="430,180 500,145 570,180 500,215" />
        <polygon className="line-s" points="430,180 430,290 500,325 500,215" />
        <polygon className="line-s" points="500,215 500,325 570,290 570,180" />
        <polygon className="line-s" points="430,290 500,255 570,290 500,325" />
        <polygon className="line-s soft-s" points="450,205 500,180 550,205 500,230" />
        <polygon className="line-s soft-s" points="450,265 500,240 550,265 500,290" />
      </g>
      <g className="float3-s">
        <polygon className="line-s" points="660,210 760,160 860,210 760,260" />
        <polygon className="line-s soft-s" points="660,210 660,330 760,380 760,260" />
        <polygon className="line-s soft-s" points="760,260 760,380 860,330 860,210" />
        <polygon className="line-s" points="660,330 760,280 860,330 760,380" />
        <line className="line-s soft-s" x1="690" y1="300" x2="830" y2="300" />
        <line className="line-s soft-s" x1="705" y1="285" x2="815" y2="285" />
      </g>
      <line className="line-s dataflow-s" x1="340" y1="270" x2="430" y2="235" />
      <line className="line-s dataflow-s" x1="570" y1="235" x2="660" y2="270" />
      <text x="240" y="430" fill="#6b7280" textAnchor="middle" fontSize="16">Chess Expert</text>
      <text x="500" y="390" fill="#6b7280" textAnchor="middle" fontSize="16">Saravapos Protocol</text>
      <text x="760" y="430" fill="#6b7280" textAnchor="middle" fontSize="16">Formula 1 Fan</text>
      <circle cx="385" cy="250" r="2" fill="#6b7280">
        <animate attributeName="cx" values="350;420;350" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="615" cy="250" r="2" fill="#6b7280">
        <animate attributeName="cx" values="580;650;580" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  </div>
);

const MarganaIllustration = () => (
  <div className="w-full h-full flex items-center justify-center p-8">
    <svg viewBox="0 0 1200 900" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>{`
          .wire-m{fill:none;stroke:#52525b;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;}
          .soft-m{opacity:.35;}
        `}</style>
      </defs>
      <polygon className="wire-m" points="180,180 250,140 320,180 250,220" />
      <polygon className="wire-m" points="180,180 180,280 250,320 250,220" />
      <polygon className="wire-m" points="250,220 250,320 320,280 320,180" />
      <polygon className="wire-m" points="530,90 600,50 670,90 600,130" />
      <polygon className="wire-m" points="530,90 530,190 600,230 600,130" />
      <polygon className="wire-m" points="600,130 600,230 670,190 670,90" />
      <polygon className="wire-m" points="880,180 950,140 1020,180 950,220" />
      <polygon className="wire-m" points="880,180 880,280 950,320 950,220" />
      <polygon className="wire-m" points="950,220 950,320 1020,280 1020,180" />
      <polygon className="wire-m" points="480,380 600,310 720,380 600,450" />
      <polygon className="wire-m" points="480,380 480,520 600,590 600,450" />
      <polygon className="wire-m" points="600,450 600,590 720,520 720,380" />
      <path className="wire-m" d="M250 300 C330 340 420 360 480 430" />
      <path className="wire-m" d="M600 230 C600 280 600 320 600 380" />
      <path className="wire-m" d="M950 300 C870 340 780 360 720 430" />
      <rect x="420" y="700" width="360" height="140" rx="12" className="wire-m" />
      <rect x="440" y="720" width="320" height="100" rx="8" className="wire-m" />
    </svg>
  </div>
);

const ArthaiveIllustration = () => (
  <div className="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 1200 900" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>{`
          .wire-a{stroke:#52525b;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;fill:none;}
        `}</style>
      </defs>
      <polygon className="wire-a" points="180,170 250,130 320,170 250,210"/>
      <polygon className="wire-a" points="180,170 180,260 250,300 250,210"/>
      <polygon className="wire-a" points="250,210 250,300 320,260 320,170"/>
      <polygon className="wire-a" points="530,90 600,50 670,90 600,130"/>
      <polygon className="wire-a" points="530,90 530,180 600,220 600,130"/>
      <polygon className="wire-a" points="600,130 600,220 670,180 670,90"/>
      <polygon className="wire-a" points="880,170 950,130 1020,170 950,210"/>
      <polygon className="wire-a" points="880,170 880,260 950,300 950,210"/>
      <polygon className="wire-a" points="950,210 950,300 1020,260 1020,170"/>
      <polygon className="wire-a" points="470,350 600,280 730,350 600,420"/>
      <polygon className="wire-a" points="470,350 470,500 600,570 600,420"/>
      <polygon className="wire-a" points="600,420 600,570 730,500 730,350"/>
    </svg>
  </div>
);

// --- Data ---

const projects = [
  {
    id: "01",
    title: "Saravapos",
    tagline: "An open protocol for worldview-aware communication.",
    description: "Saravapos translates ideas between different mental models while preserving factual meaning. It adapts explanations to match a person's expertise, analogies, and cognitive style.",
    highlights: ["Protocol-first architecture", "Portable YAML persona profiles", "Multi-provider LLM support", "Local-first ownership"],
    tech: ["TypeScript", "Node.js", "Anthropic", "Ollama"],
    status: "Alpha",
    github: "https://github.com/Kunthive-Labs/saravapos",
    illustration: <SaravaposIllustration />
  },
  {
    id: "02",
    title: "Margana",
    tagline: "Terminal-native multi-network realtime chat.",
    description: "Margana unifies multiple communication networks into a single terminal experience. Users interact through one consistent TUI while adapters handle Discord and Matrix.",
    highlights: ["Unified event stream architecture", "Matrix direct integration", "Terminal-first UX", "Pluggable network adapters"],
    tech: ["Go", "Bubble Tea", "Matrix", "Discord"],
    status: "Active Development",
    github: "https://github.com/Kunthive-Labs/margana",
    illustration: <MarganaIllustration />
  },
  {
    id: "03",
    title: "Arthaive",
    tagline: "India's open startup funding intelligence platform.",
    description: "Arthaive is a free, source-backed platform tracking startup funding across India. Every funding record is verified, structured, and linked to original sources.",
    highlights: ["1,600+ verified funding records", "Startup and investor intelligence", "Public REST API", "AI-powered trend summaries"],
    tech: ["Next.js", "TypeScript", "Supabase", "Python"],
    status: "Live",
    github: "https://github.com/Kunthive-Labs/arthaive",
    illustration: <ArthaiveIllustration />
  }
];

// --- Animation Variants ---

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const sectionFade: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
  }
};

const navFade: Variants = {
  hidden: { y: -20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.8, delay: 0.2, ease: [0.21, 0.45, 0.32, 0.9] }
  }
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.15 } }
};

// --- Main Component ---

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Artificial delay to ensure a smooth transition even on fast connections
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black font-inter">
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-6"
            >
              <img src={logo} alt="Loading" className="h-20 w-auto invert opacity-80" />
              <div className="h-[1px] w-12 bg-white/10 overflow-hidden relative">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-white/40"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Navigation */}
            <motion.nav 
              initial="hidden"
              animate="visible"
              variants={navFade}
              className="fixed top-0 left-0 w-full z-50 py-2 px-6 bg-[#050505]/95 border-b border-white/[0.05]"
            >
              <div className="container-custom flex justify-between items-center">
                <button onClick={() => scrollTo('home')} className="cursor-pointer hover:opacity-80 transition-opacity flex items-center relative z-[60]">
                  <img src={logo} alt="Kunthive Labs" className="h-16 w-auto invert" />
                </button>
                
                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-12 text-[17px] font-semibold text-[#A1A1AA]">
                  <button onClick={() => scrollTo('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
                  <button onClick={() => scrollTo('labs')} className="hover:text-white transition-colors cursor-pointer">Lab</button>
                  <button onClick={() => scrollTo('collaborate')} className="hover:text-white transition-colors cursor-pointer">Collaborate</button>
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="md:hidden relative z-[60] p-2 text-[#A1A1AA] hover:text-white transition-colors"
                  aria-label="Toggle Menu"
                >
                  {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
              </div>

              {/* Mobile Menu Overlay */}
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center gap-8 md:hidden"
                  >
                    <button 
                      onClick={() => scrollTo('home')} 
                      className="text-4xl font-bold hover:text-[#A1A1AA] transition-colors"
                    >
                      Home
                    </button>
                    <button 
                      onClick={() => scrollTo('labs')} 
                      className="text-4xl font-bold hover:text-[#A1A1AA] transition-colors"
                    >
                      Lab
                    </button>
                    <button 
                      onClick={() => scrollTo('collaborate')} 
                      className="text-4xl font-bold hover:text-[#A1A1AA] transition-colors"
                    >
                      Collaborate
                    </button>
                    
                    <div className="flex gap-8 mt-12">
                      <a href="https://github.com/kunthive-Labs" target="_blank" rel="noopener noreferrer" className="text-[#A1A1AA] hover:text-white transition-colors">
                        <Github size={24} />
                      </a>
                      <a href="mailto:kunthive@gmail.com" target="_blank" rel="noopener noreferrer" className="text-[#A1A1AA] hover:text-white transition-colors">
                        <Mail size={24} />
                      </a>
                      <a href="https://discord.gg/kunthive" target="_blank" rel="noopener noreferrer" className="text-[#A1A1AA] hover:text-white transition-colors">
                        <DiscordIcon size={24} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.nav>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex flex-col justify-center pt-32 pb-24">
              <div className="container-custom">
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={stagger}
                  className="space-y-10 text-center md:text-left flex flex-col items-center md:items-start"
                >
                  <motion.h1 
                    variants={fadeIn}
                    className="hero-heading font-bold text-white max-w-[1100px] tracking-[-0.04em]"
                  >
                    Building the future of intelligent software.
                  </motion.h1>
                  
                  <motion.p 
                    variants={fadeIn}
                    className="text-xl md:text-2xl text-[#A1A1AA] font-normal leading-relaxed max-w-[720px]"
                  >
                    Kunthive Labs is an AI research and product collective. We build high-performance systems that bridge the gap between neural reasoning and symbolic logic.
                  </motion.p>
                </motion.div>
              </div>
            </section>

            {/* Projects Section */}
            <section id="labs" className="section-border">
              {projects.map((project) => (
                <motion.div 
                  key={project.id} 
                  id={project.title.toLowerCase()}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                  variants={sectionFade}
                  className="section-border first:border-t-0 py-[100px] md:py-[120px]"
                >
                  <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_600px] gap-20 items-center">
                      
                      {/* Left Column */}
                      <motion.div 
                        variants={stagger}
                        className="space-y-10 flex flex-col items-center lg:items-start text-center lg:text-left"
                      >
                        <motion.div variants={fadeIn} className="flex items-center gap-4 text-xs font-medium tracking-[0.2em] text-[#52525B] uppercase">
                          <span>{project.id}</span>
                          <div className="w-1 h-1 bg-[#27272A] rounded-full" />
                          <span>{project.status}</span>
                        </motion.div>
                        
                        <div className="space-y-6 flex flex-col items-center lg:items-start">
                          <div className="space-y-2">
                            <motion.h3 variants={fadeIn} className="text-3xl md:text-4xl font-semibold tracking-tight">{project.title}</motion.h3>
                            <motion.p variants={fadeIn} className="text-sm text-[#52525B] font-medium uppercase tracking-wider">{project.tagline}</motion.p>
                          </div>
                          
                          <motion.p variants={fadeIn} className="text-lg text-[#A1A1AA] leading-relaxed font-normal max-w-[540px]">
                            {project.description}
                          </motion.p>

                          <motion.ul variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-[#71717A] text-left">
                            {project.highlights.map((highlight, index) => (
                              <motion.li key={index} variants={fadeIn} className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-[#3F3F46] rounded-full" />
                                {highlight}
                              </motion.li>
                            ))}
                          </motion.ul>
                        </div>

                        <motion.div variants={fadeIn} className="pt-4">
                          <a 
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 text-sm font-medium text-white transition-all"
                          >
                            <Github size={18} className="text-[#A1A1AA] group-hover:text-white transition-colors" />
                            <span className="link-underline">View Project</span>
                            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                          </a>
                        </motion.div>
                      </motion.div>

                      {/* Right Column: Illustration */}
                      <motion.div 
                        variants={fadeIn}
                        className="h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center relative group/illustration"
                      >
                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.6, ease: [0.21, 0.45, 0.32, 0.9] }}
                          className="relative w-full h-full"
                        >
                          {project.illustration}
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </section>

            {/* Collaborate Section */}
            <section id="collaborate" className="section-border py-48 md:py-64">
              <div className="container-custom text-center">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, margin: "-100px" }}
                  variants={stagger}
                  className="space-y-16 max-w-[800px] mx-auto"
                >
                  <motion.h2 
                    variants={fadeIn}
                    className="text-4xl md:text-6xl font-bold tracking-tight text-white"
                  >
                    Build with us.
                  </motion.h2>
                  
                  <motion.p 
                    variants={fadeIn}
                    className="text-xl md:text-2xl text-[#A1A1AA] leading-relaxed font-normal"
                  >
                    We are actively seeking collaborators for open-source AI initiatives, research explorations, and experimental tool development. 
                  </motion.p>

                  <motion.div 
                    variants={fadeIn}
                    className="flex justify-center gap-12 sm:gap-20 pt-8"
                  >
                    <a 
                      href="https://github.com/kunthive-Labs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#52525B] hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="GitHub"
                    >
                      <Github size={32} />
                    </a>

                    <a 
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=kunthive@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#52525B] hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="Email"
                    >
                      <Mail size={32} />
                    </a>
                    
                    <a 
                      href="https://discord.gg/kunthive" // Placeholder link
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#52525B] hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="Discord"
                    >
                      <DiscordIcon size={32} />
                    </a>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Minimal Footer */}
            <motion.footer 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              variants={fadeIn}
              className="section-border py-12"
            >
              <div className="container-custom flex justify-between items-center text-[11px] font-medium tracking-[0.2em] text-[#52525B] uppercase">
                <span>Kunthive Labs © 2026</span>
                <div className="hidden sm:flex gap-12">
                  {projects.map((project) => (
                    <button 
                      key={project.id}
                      onClick={() => scrollTo(project.title.toLowerCase())}
                      className="hover:text-white cursor-pointer transition-colors"
                    >
                      {project.title}
                    </button>
                  ))}
                </div>
              </div>
            </motion.footer>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
