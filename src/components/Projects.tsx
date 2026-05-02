"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Gadget Heaven",
    desc: "A modern e-commerce platform for high-end gadgets and electronics, featuring a sleek UI and seamless category filtering.",
    tags: ["React", "TailwindCSS", "DaisyUI"],
    image: "/gadget-heaven.png",
    github: "https://github.com/asifsiam2000/assignment_08",
    live: "https://assignment-08-eight.vercel.app",
  },
  {
    title: "Dragon News",
    desc: "A dynamic news portal with category-based filtering, breaking news alerts, and a fully responsive editorial layout.",
    tags: ["React", "React Router", "Node.js"],
    image: "/dragon-news.png",
    github: "https://github.com/asifsiam2000/dragon-news",
    live: "https://dragon-news-rouge.vercel.app/category/01",
  },
  {
    title: "AI Prompt",
    desc: "An intelligent prompt sharing platform where users can discover, create, and share optimized prompts for AI models.",
    tags: ["Next.js", "MongoDB", "Auth.js"],
    image: "/ai-prompt.png",
    github: "https://github.com/asifsiam2000/ai-prompt",
    live: "https://ai-prompt-lemon-seven.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section className="px-6 mb-section-gap max-w-container-max mx-auto py-24">
      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
        <h2 className="font-h2 text-5xl text-white">Projects</h2>
        <div className="h-px flex-1 bg-white/10 hidden md:block"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group glass-card rounded-3xl overflow-hidden flex flex-col bg-surface-container/50 border border-white/5 hover:border-primary-container/30 transition-all duration-500"
          >
            <div className="h-56 w-full bg-surface-container-highest relative overflow-hidden flex items-center justify-center">
              {project.image ? (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 to-transparent z-10"></div>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 p-6">
                   <div className="w-full h-full border border-primary-container/30 rounded-2xl flex flex-col p-4 bg-black/40 relative overflow-hidden">
                      <div className="h-4 w-full bg-white/10 rounded"></div>
                      <div className="h-20 bg-white/5 rounded-lg mt-4"></div>
                   </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-60"></div>
            </div>

            <div className="p-6 relative z-20 flex-1 flex flex-col">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-surface-container-high text-primary-container font-label-caps text-[9px] rounded-full border border-primary-container/20 uppercase tracking-widest font-bold">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-h3 text-2xl text-white mb-2 group-hover:text-primary-container transition-colors">{project.title}</h3>
              <p className="text-slate-400 font-body-md mb-6 leading-relaxed text-sm line-clamp-3">
                {project.desc}
              </p>
              
              <div className="flex flex-col gap-3 mt-auto">
                <motion.a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary-container text-on-primary-fixed font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-container/10 uppercase tracking-widest text-[10px]"
                >
                  <span className="material-symbols-outlined text-sm">terminal</span>
                  View Github
                </motion.a>
                <motion.a 
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 126, 95, 0.05)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full border border-primary-container/50 text-primary-container font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all uppercase tracking-widest text-[10px]"
                >
                  View project
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
