import { Github, ArrowUpRight, Code2, Sparkles, Binary } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const projects = [
  {
    title: "Neuro-Symbolic API",
    description: "A lightweight framework combining LLM reasoning with deterministic symbolic execution for reliable AI outputs.",
    link: "https://github.com/Kunthive-Labs/neuro-symbolic-api",
    tag: "Core Framework",
    icon: <Binary className="text-purple-400" size={24} />
  },
  {
    title: "Vision-Language Embeddings",
    description: "Fast, local embedding models optimized for multimodal search pipelines and visual reasoning tasks.",
    link: "https://github.com/Kunthive-Labs/vision-embeddings",
    tag: "Computer Vision",
    icon: <Sparkles className="text-purple-400" size={24} />
  },
  {
    title: "Autonomous Agent Core",
    description: "Experimental runtime for long-lived, goal-oriented AI agents with persistent memory and tool-use capabilities.",
    link: "https://github.com/Kunthive-Labs/agent-core",
    tag: "Agentic AI",
    icon: <Code2 className="text-purple-400" size={24} />
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

function App() {
  return (
    <div className="relative min-h-screen bg-[#030005] text-[#f4f0f7] selection:bg-purple-500/30 overflow-hidden">
      {/* Background Decor */}
      <div className="bg-glow" />
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
        <div className="absolute top-[60%] -right-[10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* Left Column: Fixed Header on Desktop */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit space-y-12">
          <motion.header 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-block">
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-purple-400/60 mb-4 block">
                Research & Development
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-purple-400/50 leading-tight">
                Kunthive <br /> Labs
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-purple-100/60 leading-relaxed font-light max-w-lg">
              Architecting the next generation of <span className="text-white font-medium">autonomous intelligence</span>. 
              We build tools that bridge the gap between neural reasoning and symbolic logic.
            </p>

            <div className="flex items-center gap-8 pt-4">
              <a 
                href="mailto:contact@kunthive.com" 
                className="group flex flex-col gap-1 transition-colors duration-300"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400/40 group-hover:text-purple-400/80">Connect</span>
                <span className="text-sm font-medium border-b border-transparent group-hover:border-purple-400/50 pb-1">Email</span>
              </a>
              <a 
                href="https://github.com/Kunthive-Labs" 
                target="_blank"
                className="group flex flex-col gap-1 transition-colors duration-300"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400/40 group-hover:text-purple-400/80">Follow</span>
                <span className="text-sm font-medium border-b border-transparent group-hover:border-purple-400/50 pb-1">GitHub</span>
              </a>
            </div>
          </motion.header>
        </div>

        {/* Right Column: Scrollable Projects */}
        <div className="lg:col-span-7 space-y-24">
          <motion.section 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-16"
          >
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-purple-500/20 to-transparent" />
              <h2 className="font-mono text-[10px] uppercase tracking-[0.4em] text-purple-400/60 whitespace-nowrap">
                Current Initiatives
              </h2>
            </div>

            <div className="space-y-32 lg:space-y-48">
              {projects.map((project, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  className="group relative"
                >
                  <div className="flex flex-col space-y-6">
                    <div className="flex items-start justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          {project.icon}
                          <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-1 bg-purple-500/10 rounded text-purple-400/80">
                            {project.tag}
                          </span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-semibold text-white/90 group-hover:text-white transition-colors duration-500">
                          {project.title}
                        </h3>
                      </div>
                      <a 
                        href={project.link} 
                        className="p-3 rounded-full border border-white/5 bg-white/[0.02] text-white/40 group-hover:text-purple-400 group-hover:border-purple-500/30 transition-all duration-500 hover:scale-110"
                      >
                        <ArrowUpRight size={22} />
                      </a>
                    </div>
                    
                    <p className="text-lg md:text-xl text-purple-100/50 leading-relaxed font-light group-hover:text-purple-100/70 transition-colors duration-500">
                      {project.description}
                    </p>

                    <div className="pt-4 flex items-center gap-6">
                      <a 
                        href={project.link} 
                        className="text-xs font-mono uppercase tracking-[0.2em] text-purple-400/60 hover:text-purple-400 transition-colors duration-300"
                      >
                        Explore Repository
                      </a>
                      <div className="h-px w-12 bg-purple-500/20 group-hover:w-20 transition-all duration-500" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Footer / Collaboration Call */}
          <motion.footer 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="pt-32 pb-12 space-y-12"
          >
            <div className="p-8 lg:p-12 rounded-3xl border border-purple-500/10 bg-gradient-to-b from-purple-500/[0.03] to-transparent backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Code2 size={120} strokeWidth={0.5} />
              </div>
              
              <div className="relative z-10 space-y-8 max-w-lg">
                <h2 className="text-3xl font-semibold tracking-tight">Let's build together.</h2>
                <p className="text-lg text-purple-100/50 font-light">
                  We are open to collaboration on open-source projects, research papers, and experimental AI tools. 
                </p>
                <div className="flex gap-4">
                  <a 
                    href="mailto:contact@kunthive.com"
                    className="px-6 py-3 rounded-full bg-white text-black font-medium text-sm hover:bg-purple-200 transition-colors duration-300"
                  >
                    Contact Us
                  </a>
                  <a 
                    href="https://github.com/Kunthive-Labs"
                    className="px-6 py-3 rounded-full border border-white/10 text-white font-medium text-sm hover:bg-white/5 transition-colors duration-300 flex items-center gap-2"
                  >
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-purple-400/30 px-4">
              <span>© 2026 Kunthive Labs</span>
              <div className="flex gap-6">
                <span className="hover:text-purple-400/60 cursor-default">Privacy</span>
                <span className="hover:text-purple-400/60 cursor-default">Terms</span>
              </div>
            </div>
          </motion.footer>
        </div>
      </main>

      {/* Decorative vertical lines */}
      <div className="fixed top-0 left-[5%] lg:left-[8%] w-px h-full bg-gradient-to-b from-purple-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="fixed top-0 right-[5%] lg:right-[8%] w-px h-full bg-gradient-to-b from-transparent via-purple-500/10 to-transparent pointer-events-none" />
    </div>
  );
}

export default App;
