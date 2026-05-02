"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

const stats = [
  { label: "Completed Projects", value: 120, suffix: "+" },
  { label: "Client satisfaction", value: 95, suffix: "%" },
  { label: "Years of experience", value: 10, suffix: "+" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((_, i) => {
        const target = document.getElementById(`stat-value-${i}`);
        if (target) {
          gsap.from(target, {
            innerText: 0,
            duration: 2,
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: target,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 mb-section-gap grid grid-cols-1 md:grid-cols-3 gap-stack-lg max-w-container-max mx-auto">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-surface-container border border-white/5 p-8 rounded-3xl flex flex-col items-center text-center group hover:border-primary-container/30 transition-colors relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary-container/0 group-hover:bg-primary-container/5 transition-colors duration-500" />
          <span className="font-h1 text-5xl text-primary-container mb-2 relative z-10 flex">
            <span id={`stat-value-${index}`}>{stat.value}</span>
            <span>{stat.suffix}</span>
          </span>
          <span className="font-label-caps text-slate-400 uppercase tracking-widest text-xs relative z-10">{stat.label}</span>
        </motion.div>
      ))}
    </section>
  );
}
