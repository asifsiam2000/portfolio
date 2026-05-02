"use client";

import { motion } from "framer-motion";

const skills = ["HTML5", "CSS", "Javascript", "Node.js", "React", "Git"];

export default function Skills() {
  return (
    <section className="mb-section-gap overflow-hidden">
      <div className="flex overflow-x-auto hide-scrollbar px-6 gap-stack-lg">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 bg-surface-container-high px-6 py-3 rounded-full border border-white/5 flex-shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-primary-container"></span>
            <span className="font-label-caps text-on-surface whitespace-nowrap uppercase">{skill}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
