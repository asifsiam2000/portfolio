"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Completed Projects", value: "120+" },
  { label: "Client satisfaction", value: "95%" },
  { label: "Years of experience", value: "10+" },
];

export default function Stats() {
  return (
    <section className="px-6 mb-section-gap grid grid-cols-1 gap-stack-lg">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="bg-surface-container border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center"
        >
          <span className="font-h1 text-4xl text-primary-container mb-2">{stat.value}</span>
          <span className="font-label-caps text-slate-400 uppercase tracking-widest text-xs">{stat.label}</span>
        </motion.div>
      ))}
    </section>
  );
}
