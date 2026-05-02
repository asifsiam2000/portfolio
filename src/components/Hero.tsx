"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Any specific GSAP hero animations can go here
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  return (
    <section 
      ref={containerRef}
      className="px-6 flex flex-col items-center text-center mb-section-gap relative pt-12 min-h-[80vh] justify-center"
    >
      {/* Decorative Glow with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-container/10 blur-[120px] rounded-full -z-10"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring",
          damping: 15,
          stiffness: 100,
          duration: 1 
        }}
        style={{ y: y2 }}
        className="relative mb-stack-lg"
      >
        <div className="absolute inset-0 bg-primary-container rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="relative group cursor-pointer">
            <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative z-10"
            >
                <Image
                src="/profile.png"
                alt="Siam Profile"
                width={256}
                height={256}
                className="w-56 h-56 object-cover rounded-full border-2 border-primary-container/30 relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
                priority
                />
            </motion.div>
            <div className="absolute -inset-2 bg-gradient-to-r from-primary-container to-orange-500 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity }}
      >
        <motion.h1 
          variants={itemVariants}
          className="font-h1 text-[56px] md:text-[84px] leading-none mb-stack-sm text-white font-black"
        >
          Hello, I'm <span className="text-primary-container relative">
            Siam
            <motion.span 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-[4px] bg-primary-container/30 -z-10"
            />
          </span>
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="font-h3 text-xl md:text-2xl text-secondary mb-stack-lg tracking-[0.2em] uppercase font-light"
        >
          Software Developer
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto"
        >
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 126, 95, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 bg-primary-container text-on-primary-fixed font-bold py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all"
          >
            Got a project?
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 126, 95, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 border border-primary-container text-primary-container py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all"
          >
            My resume
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
