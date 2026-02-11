import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-[100] backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-900/70 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-xl font-bold tracking-tighter dark:text-white"
        >
          DHANRAJ<span className="text-indigo-600">.DEV</span>
        </motion.div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 text-sm font-medium dark:text-slate-300">
            {['Projects', 'Skills', 'Experience'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-indigo-600 transition-colors">
                {item}
              </a>
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.9, rotate: 15 }}
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-yellow-400 border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            {darkMode ? '☀️' : '🌙'}
          </motion.button>
        </div>
      </div>
    </nav>
  );
}