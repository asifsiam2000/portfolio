"use client";

import { motion } from "framer-motion";

export default function TopAppBar() {
  return (
    <header className="bg-slate-950/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-white/10 shadow-2xl shadow-orange-500/10">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-container-max mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-orange-500">terminal</span>
          <span className="text-lg font-black tracking-widest text-white uppercase font-manrope">JENSEN OMEGA</span>
        </motion.div>
        <motion.button 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileTap={{ scale: 0.9 }}
          className="text-slate-400 hover:text-orange-400 transition-colors"
        >
          <span className="material-symbols-outlined">menu</span>
        </motion.button>
      </div>
    </header>
  );
}
