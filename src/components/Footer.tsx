"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { name: "Github", url: "https://github.com/asifsiam2000", icon: "terminal" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/asif-ahamed-sheam/", icon: "share" },
    { name: "Email", url: "mailto:asifahamedsheam00@gmail.com", icon: "mail" },
  ];

  return (
    <footer className="px-6 py-24 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary-container/20 to-transparent"></div>
      
      <div className="max-w-container-max mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center text-on-primary-container shadow-lg shadow-primary-container/20">
            <span className="material-symbols-outlined font-bold">terminal</span>
          </div>
          <span className="text-xl font-black tracking-[0.3em] text-white uppercase font-manrope">SIAM</span>
        </motion.div>

        <div className="flex gap-8 mb-16">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, color: "#ff7e5f" }}
              className="text-slate-500 transition-all flex items-center gap-2 font-label-caps text-xs tracking-widest font-bold"
            >
              <span className="material-symbols-outlined text-lg">{link.icon}</span>
              {link.name}
            </motion.a>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <p className="text-slate-500 text-sm font-body-md uppercase tracking-widest">
            Handcrafted with precision &copy; {currentYear}
          </p>
          <p className="text-slate-700 text-[10px] font-label-caps tracking-[0.4em] uppercase">
            Built with Next.js & Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
