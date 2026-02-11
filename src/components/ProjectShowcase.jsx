import { motion } from 'framer-motion';

export default function ProjectShowcase() {
  const projects = [
    { title: "Ai chat", tech: ["React", "Node"], color: "bg-blue-600" },
    { title: "FinTech App", tech: ["Next.js", "Tailwind"], color: "bg-purple-600" },
    { title: "Portfolio V2", tech: ["Framer", "Vite"], color: "bg-rose-600" },
    { title: "Portfolio V2", tech: ["Framer", "Vite"], color: "bg-rose-600" },
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-black mb-12 dark:text-white text-center md:text-left tracking-tighter">
        PROJECT <span className="text-indigo-600">GALLERY.</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group relative h-80 md:h-96 bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg"
          >
            {/* Project Image/Color Area */}
            <div className={`h-1/2 ${p.color} transition-transform duration-500 group-hover:scale-110`} />
            
            <div className="p-8 h-1/2 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold dark:text-white">{p.title}</h3>
                <div className="flex gap-2 mt-2">
                  {p.tech.map(t => <span key={t} className="text-[10px] font-bold text-slate-400 uppercase">{t}</span>)}
                </div>
              </div>
              <button className="text-indigo-600 dark:text-indigo-400 font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                View Project <span>→</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}