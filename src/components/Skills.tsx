"use client";

import { motion } from "framer-motion";

const skills = ["HTML5", "CSS", "Javascript", "Node.js", "React", "Git", "TypeScript", "Next.js", "TailwindCSS"];

export default function Skills() {
  return (
    <section className="mb-section-gap overflow-hidden py-12">
      <motion.div 
        initial={{ x: "100%" }}
        animate={{ x: "-100%" }}
        transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
        }}
        className="flex whitespace-nowrap gap-stack-lg"
      >
        {[...skills, ...skills].map((skill, index) => (
          <motion.div
            key={`${skill}-${index}`}
            whileHover={{ 
                scale: 1.1, 
                backgroundColor: "rgba(255, 126, 95, 0.2)",
                borderColor: "rgba(255, 126, 95, 0.4)"
            }}
            className="flex items-center gap-3 bg-surface-container-high px-8 py-4 rounded-2xl border border-white/5 transition-all duration-300"
          >
            <span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_10px_#ff7e5f]"></span>
            <span className="font-label-caps text-on-surface whitespace-nowrap uppercase tracking-widest font-bold">{skill}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
