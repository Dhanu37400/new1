import { motion } from 'framer-motion';

export default function Hero() {
  const containerVars = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.3 } 
    }
  };

  const itemVars = {
    initial: { y: 20, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.8, 
        // Using a standard ease curve to prevent WAAPI errors
        ease: "easeOut" 
      } 
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
      <motion.div variants={containerVars} initial="initial" animate="animate" className="text-center z-10">
        <motion.h1 variants={itemVars} className="text-6xl md:text-9xl font-black mb-8 tracking-tighter dark:text-white">
          Building the <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-500">Modern Web.</span>
        </motion.h1>
        {/* ... rest of your hero code */}
      </motion.div>
    </section>
  );
}