"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function TopAppBar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(10, 15, 20, 0)", "rgba(10, 15, 20, 0.8)"]
  );

  return (
    <motion.header 
      style={{ backgroundColor }}
      className="backdrop-blur-xl fixed top-0 w-full z-50 border-b border-white/5 transition-colors duration-300"
    >
      <div className="flex justify-between items-center px-6 py-5 w-full max-w-container-max mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center text-on-primary-container shadow-lg shadow-primary-container/20">
            <span className="material-symbols-outlined font-bold">terminal</span>
          </div>
          <span className="text-xl font-black tracking-[0.3em] text-white uppercase font-manrope">SIAM</span>
        </motion.div>
        
        <motion.button 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.1, color: "#ff7e5f" }}
          whileTap={{ scale: 0.9 }}
          className="text-slate-400 transition-all p-2 hover:bg-white/5 rounded-full"
        >
          <span className="material-symbols-outlined text-3xl">menu</span>
        </motion.button>
      </div>
    </motion.header>
  );
}
