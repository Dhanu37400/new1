import { motion } from 'framer-motion';

const JOBS = [
  { company: "Tech Flow", role: "Senior Frontend", period: "2023 - Present" },
  { company: "Cloud Nexus", role: "Web Developer", period: "2021 - 2023" },
  { company: "StartUp Inc", role: "Junior Developer", period: "2019 - 2021" },
];

export default function Experience() {
  return (
    <section className="py-24 px-4">
      <h2 className="text-4xl font-black mb-16 text-center">Experience</h2>
      <div className="max-w-3xl mx-auto relative border-l-2 border-indigo-500/30 ml-4 md:ml-auto">
        {JOBS.map((job, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12 ml-8 relative"
          >
            {/* The Dot */}
            <div className="absolute -left-[41px] top-1 w-4 h-4 bg-indigo-500 rounded-full border-4 border-white dark:border-slate-900" />
            
            <span className="text-sm font-bold text-indigo-500 uppercase">{job.period}</span>
            <h3 className="text-2xl font-bold dark:text-white">{job.role}</h3>
            <p className="text-gray-500 dark:text-gray-400">{job.company}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}