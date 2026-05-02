"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="px-6 flex flex-col items-center text-center mb-section-gap relative pt-12">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-container/20 blur-[80px] rounded-full -z-10"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative mb-stack-lg"
      >
        <div className="absolute inset-0 bg-primary-container rounded-full blur-2xl opacity-30 animate-pulse"></div>
        <Image
          src="https://lh3.googleusercontent.com/aida/ADBb0ui6y4MyhwHT-JeUy1e3Zui_YStRSsGdytTeH2XC8sKEYWB47SjaINm0dmhpLwZSxAmjz6QB_gUeHCf3XkSTiiQzyQI0Of6J9ByfZ_rvPG22qMqyFSE-1lmBsg3WvmrkG91BpqxqFnrMYuDEMFn9PQJloDZoJdQOoe3JR1WQp8RGIn-jPpmofQeIk6HCegZfIJxfq88PdeTTVn7Dw2eWNy25VijKt2uUTNt1vuIvU-ZVqLxt-X2z2zqvJOAi3C1_8-Ucj8K0X8Hrqw"
          alt="Jensen Omega Profile"
          width={192}
          height={192}
          className="w-48 h-48 object-cover rounded-full border-2 border-primary-container/50 relative z-10"
          priority
        />
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-h1 text-[42px] leading-tight mb-stack-sm text-white"
      >
        Hello, I'm <span className="text-primary-container">Jensen</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-h3 text-xl text-secondary mb-stack-lg tracking-tight uppercase"
      >
        Software Developer
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col gap-4 w-full max-w-xs"
      >
        <button className="bg-primary-container text-on-primary-fixed py-4 px-8 rounded-xl font-bold uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary-container/20">
          Got a project?
        </button>
        <button className="border border-primary-container text-primary-container py-4 px-8 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-primary-container/5 transition-all">
          My resume
        </button>
      </motion.div>
    </section>
  );
}
