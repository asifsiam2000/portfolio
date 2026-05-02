"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section className="px-6 mb-section-gap max-w-container-max mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-h2 text-5xl text-white"
        >
            About me
        </motion.h2>
        <div className="h-px flex-1 bg-white/10"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative aspect-square md:aspect-video bg-surface-container rounded-3xl overflow-hidden border border-white/5 group"
        >
            <Image
              src="/profile.png"
              alt="Siam Profile"
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            {/* Animated Border */}
            <div className="absolute inset-0 border-2 border-primary-container/0 group-hover:border-primary-container/20 transition-all duration-700 rounded-3xl" />
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
        >
            <div className="bg-surface-container-low border-l-4 border-primary-container p-8 rounded-r-3xl">
                <p className="font-body-lg text-xl text-slate-300 leading-relaxed">
                    I am a highly disciplined software engineer specializing in high-performance web applications. My approach combines technical precision with a creative eye.
                </p>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed px-2">
                Ensuring that every project is not only functionally robust but also visually immersive and user-centric. I focus on clean code, performance, and delivering state-of-the-art digital experiences.
            </p>
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex gap-4 pt-4"
            >
                <div className="flex flex-col">
                    <span className="text-primary-container font-black text-2xl">05+</span>
                    <span className="text-slate-500 text-xs uppercase tracking-widest">Awards</span>
                </div>
                <div className="w-px h-10 bg-white/10 mx-4" />
                <div className="flex flex-col">
                    <span className="text-primary-container font-black text-2xl">2+</span>
                    <span className="text-slate-500 text-xs uppercase tracking-widest">Clients</span>
                </div>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
