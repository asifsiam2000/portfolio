"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    title: "Website Development",
    desc: "Bespoke, high-speed digital solutions.",
    icon: "terminal",
  },
  {
    title: "Competitive Programming",
    desc: "Expert algorithmic problem solving and optimization.",
    icon: "code_blocks",
  },
  {
    title: "Website Hosting",
    desc: "Secure, scalable, and ultra-reliable.",
    icon: "cloud",
  },
];

function ServiceCard({ service, index }: { service: any; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group bg-surface-container border border-white/5 p-8 rounded-3xl flex flex-col gap-6 hover:bg-surface-container-high transition-colors cursor-pointer relative"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="w-16 h-16 bg-primary-container/10 rounded-2xl flex items-center justify-center text-primary-container group-hover:scale-110 group-hover:bg-primary-container group-hover:text-on-primary transition-all duration-500"
      >
        <span className="material-symbols-outlined text-3xl">{service.icon}</span>
      </div>
      <div style={{ transform: "translateZ(30px)" }}>
        <h3 className="font-h3 text-2xl text-white mb-2">{service.title}</h3>
        <p className="text-slate-400 text-base">{service.desc}</p>
      </div>
      
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-primary-container/0 group-hover:bg-primary-container/5 transition-colors duration-500 rounded-3xl -z-10" />
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="px-6 mb-stack-lg max-w-container-max mx-auto py-24">
      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
        <h2 className="font-h2 text-5xl text-white">Services</h2>
        <div className="h-px flex-1 bg-white/10 hidden md:block"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
