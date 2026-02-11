import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-6 dark:text-white tracking-tighter">
            ABOUT <span className="text-indigo-600">ME.</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
            I am <span className="font-bold text-slate-900 dark:text-white">Your Name</span>. 
            Currently pursuing my degree at <span className="text-indigo-500 font-semibold">Your College Name</span>. 
            I specialize in bridging the gap between complex code and intuitive design.
          </p>
          
          {/* Responsive College Card */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl">
            <h4 className="text-indigo-600 font-bold uppercase text-xs tracking-widest mb-2">Education</h4>
            <p className="text-xl font-bold dark:text-white">B.Tech in Computer Science</p>
            <p className="text-slate-500">Class of 2026 • 9.0 CGPA</p>
          </div>
        </motion.div>

        {/* Visual Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-indigo-600 rotate-6 rounded-[3rem] opacity-20 animate-pulse" />
            <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 rounded-[3rem] overflow-hidden border-4 border-white dark:border-slate-700 shadow-2xl">
               <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-7xl">
                 👨‍💻
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}