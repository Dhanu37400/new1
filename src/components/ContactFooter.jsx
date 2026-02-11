export default function ContactFooter() {
  return (
    <footer id="contact" className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div className="col-span-2">
          <h2 className="text-5xl font-black mb-6 tracking-tighter italic">Let's create.</h2>
          <p className="text-slate-400 text-lg mb-8 max-w-md">
            I'm currently looking for internships and freelance projects. 
            Feel free to reach out for a chat!
          </p>
          <div className="flex gap-6 text-indigo-400 font-bold">
            <a href="mailto:your.email@example.com" className="hover:text-white transition-colors">your.email@college.edu</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
        
        <div className="flex flex-col justify-end items-end space-y-2">
          <div className="text-right">
            <p className="text-slate-500 uppercase tracking-widest text-xs font-bold">Location</p>
            <p className="font-medium">City, Country</p>
          </div>
          <div className="text-right pt-6">
            <p className="text-indigo-500 font-black text-2xl uppercase tracking-tighter">YOUR NAME</p>
            <p className="text-slate-500 text-sm">© {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}