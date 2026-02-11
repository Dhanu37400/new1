import { motion } from 'framer-motion';

const SKILLS = ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'PostgreSQL', 'Framer Motion', 'Vite', 'Docker', 'AWS', 'GraphQL'];

export default function TechStack() {
  return (
    <section id="skills" className="py-20 overflow-hidden bg-slate-50 dark:bg-slate-900">
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 items-center"
        >
          {[...SKILLS, ...SKILLS].map((skill, i) => (
            <span 
              key={i} 
              className="text-5xl md:text-7xl font-black text-slate-200 dark:text-slate-800 hover:text-indigo-500/50 transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}