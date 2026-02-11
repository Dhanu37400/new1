import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto bg-indigo-600 rounded-3xl p-8 md:p-16 text-white text-center shadow-2xl shadow-indigo-500/20">
        <h2 className="text-4xl md:text-5xl font-black mb-6">Let’s build something <br/> amazing together.</h2>
        <p className="text-indigo-100 mb-10 text-lg">Currently available for freelance work and full-time positions.</p>
        
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          <input 
            type="text" 
            placeholder="Name" 
            className="p-4 rounded-xl bg-indigo-700 border border-indigo-400 placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
          <input 
            type="email" 
            placeholder="Email" 
            className="p-4 rounded-xl bg-indigo-700 border border-indigo-400 placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-white transition"
          />
          <textarea 
            placeholder="Your Message" 
            rows="4" 
            className="p-4 rounded-xl bg-indigo-700 border border-indigo-400 placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-white transition md:col-span-2"
          />
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="md:col-span-2 bg-white text-indigo-600 font-bold py-4 rounded-xl hover:bg-slate-100 transition shadow-lg"
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </section>
  );
}