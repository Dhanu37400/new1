import { motion } from 'framer-motion';

export default function ProjectCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ y: -12, scale: 1.02 }}
      className="group relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[2.5rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      <div className="aspect-video bg-slate-100 dark:bg-slate-900 rounded-[2rem] overflow-hidden mb-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 group-hover:opacity-0 transition-opacity" />
        <div className="flex items-center justify-center h-full text-5xl opacity-50">💻</div>
      </div>
      
      <div className="px-4 pb-4">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold dark:text-white">{project.title}</h3>
          <span className="text-xs font-mono text-slate-400">0{project.id}</span>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="text-[10px] font-bold tracking-widest uppercase py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-slate-900 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}