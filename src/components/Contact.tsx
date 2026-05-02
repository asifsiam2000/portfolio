"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Contact() {
  const profileImage = "/profile.png";

  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-full h-screen bg-[radial-gradient(circle_at_center,rgba(255,126,95,0.05)_0%,transparent_70%)] pointer-events-none -z-10"></div>
      <div className="absolute top-[20%] left-0 w-1 h-32 bg-primary-container opacity-30"></div>

      <div className="max-w-container-max mx-auto px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-12 mb-section-gap">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="font-label-caps text-primary-container mb-4 block tracking-[0.2em] uppercase font-bold">AVAILABLE FOR NEW PROJECTS</span>
            <h2 className="font-h1 text-5xl md:text-7xl text-white mb-6 font-black leading-tight">
              Have a project? <br/><span className="text-primary-container">Let's talk!</span>
            </h2>
            <p className="font-body-lg text-secondary max-w-lg text-lg text-slate-400">
              I specialize in building high-performance digital experiences where technical precision meets bold aesthetics. Let's create something extraordinary together.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="hidden md:block w-1/3"
          >
            <div className="relative group">
              <Image
                src={profileImage}
                alt="Siam Profile"
                width={400}
                height={400}
                className="w-full h-auto grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 rounded-3xl"
              />
              <div className="absolute inset-0 border border-white/5 group-hover:border-primary-container/30 transition-all rounded-3xl -z-10 group-hover:scale-105" />
            </div>
          </motion.div>
        </div>

        {/* Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Sidebar Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-12"
          >
            <div className="relative group rounded-3xl overflow-hidden aspect-[4/5]">
              <Image
                src={profileImage}
                alt="Siam Workspace"
                fill
                className="object-cover filter brightness-50 group-hover:brightness-75 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
              <div className="absolute inset-0 border border-white/5 group-hover:border-primary-container/30 transition-colors pointer-events-none rounded-3xl"></div>
            </div>

            <div className="space-y-8">
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 group cursor-pointer"
              >
                <div className="w-14 h-14 bg-surface-container-high rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:bg-primary-container group-hover:text-on-primary-container shadow-lg shadow-black/20">
                  <span className="material-symbols-outlined text-2xl">alternate_email</span>
                </div>
                <a href="mailto:asifahamedsheam00@gmail.com">
                  <p className="font-label-caps text-slate-500 text-xs uppercase tracking-[0.2em] font-bold">Inquiries</p>
                  <p className="text-white font-medium text-lg">asifahamedsheam00@gmail.com</p>
                </a>
              </motion.div>
              
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 group cursor-pointer"
              >
                <div className="w-14 h-14 bg-surface-container-high rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:bg-primary-container group-hover:text-on-primary-container shadow-lg shadow-black/20">
                  <span className="material-symbols-outlined text-2xl">call</span>
                </div>
                <a href="tel:01851517634">
                  <p className="font-label-caps text-slate-500 text-xs uppercase tracking-[0.2em] font-bold">Phone</p>
                  <p className="text-white font-medium text-lg">01851517634</p>
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-8 bg-surface-container/30 backdrop-blur-xl p-12 rounded-[2rem] border border-white/5 relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-container/5 blur-[100px] rounded-full"></div>
            <form className="space-y-12 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2 group">
                  <label className="font-label-caps text-xs text-slate-500 group-focus-within:text-primary-container transition-colors uppercase tracking-widest font-bold">NAME</label>
                  <input 
                    className="w-full bg-transparent border-t-0 border-x-0 border-b border-white/10 py-4 focus:ring-0 focus:border-primary-container text-white placeholder:text-surface-variant transition-all outline-none text-lg" 
                    placeholder="John Doe" 
                    type="text"
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="font-label-caps text-xs text-slate-500 group-focus-within:text-primary-container transition-colors uppercase tracking-widest font-bold">EMAIL</label>
                  <input 
                    className="w-full bg-transparent border-t-0 border-x-0 border-b border-white/10 py-4 focus:ring-0 focus:border-primary-container text-white placeholder:text-surface-variant transition-all outline-none text-lg" 
                    placeholder="john@example.com" 
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2 group">
                <label className="font-label-caps text-xs text-slate-500 group-focus-within:text-primary-container transition-colors uppercase tracking-widest font-bold">MESSAGE</label>
                <textarea 
                  className="w-full bg-transparent border-t-0 border-x-0 border-b border-white/10 py-4 focus:ring-0 focus:border-primary-container text-white placeholder:text-surface-variant transition-all outline-none resize-none text-lg" 
                  placeholder="Tell me about your vision..." 
                  rows={4}
                ></textarea>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8">
                <p className="text-slate-500 text-xs font-body-md max-w-sm">
                  By submitting this form, you agree to our privacy policy and consent to being contacted regarding your inquiry.
                </p>
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 126, 95, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full md:w-auto bg-primary-container text-on-primary-container px-12 py-5 rounded-2xl font-bold font-manrope tracking-[0.2em] uppercase transition-all duration-300"
                  type="submit"
                >
                  SUBMIT <span className="ml-2 font-black">&gt;&gt;</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
