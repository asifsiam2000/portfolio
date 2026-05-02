"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="px-6 mb-section-gap">
      <div className="flex items-center gap-4 mb-stack-lg">
        <h2 className="font-h2 text-3xl text-white">About me</h2>
        <div className="h-px flex-1 bg-white/10"></div>
      </div>
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-low border-l-4 border-primary-container p-6 rounded-r-xl"
      >
        <p className="font-body-lg text-slate-300">
          I am a highly disciplined software engineer specializing in high-performance web applications. My approach combines technical precision with a creative eye, ensuring that every project is not only functionally robust but also visually immersive and user-centric.
        </p>
      </motion.div>
    </section>
  );
}
