"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Website Development",
    desc: "Bespoke, high-speed digital solutions.",
    icon: "terminal",
  },
  {
    title: "App Development",
    desc: "Native performance for iOS & Android.",
    icon: "smartphone",
  },
  {
    title: "Website Hosting",
    desc: "Secure, scalable, and ultra-reliable.",
    icon: "cloud",
  },
];

export default function Services() {
  return (
    <section className="px-6 mb-stack-lg">
      <div className="flex items-center gap-4 mb-stack-lg">
        <h2 className="font-h2 text-3xl text-white">Services</h2>
        <div className="h-px flex-1 bg-white/10"></div>
      </div>
      <div className="space-y-4">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group bg-surface-container border border-white/5 p-6 rounded-2xl flex items-center gap-6 hover:bg-surface-container-high transition-all"
          >
            <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center text-primary-container group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">{service.icon}</span>
            </div>
            <div>
              <h3 className="font-h3 text-lg text-white">{service.title}</h3>
              <p className="text-slate-400 text-sm">{service.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
