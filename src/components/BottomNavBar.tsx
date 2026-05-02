"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", icon: "home_max", href: "#" },
  { label: "Work", icon: "code_blocks", href: "#" },
  { label: "About", icon: "psychology", href: "#" },
  { label: "Hire", icon: "mail", href: "#" },
];

export default function BottomNavBar() {
  const [active, setActive] = useState("Home");

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-6">
        <motion.nav 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.5 }}
            className="flex justify-around items-center gap-2 p-2 bg-slate-950/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl shadow-black/50"
        >
        {navItems.map((item) => (
            <Link
            key={item.label}
            href={item.href}
            onClick={() => setActive(item.label)}
            className="relative px-6 py-3 transition-all duration-300 group"
            >
            {active === item.label && (
                <motion.div 
                    layoutId="active-pill"
                    className="absolute inset-0 bg-primary-container rounded-2xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
            )}
            <div className={`flex flex-col items-center gap-1 transition-colors duration-300 ${
                active === item.label ? "text-on-primary-container" : "text-slate-500 group-hover:text-slate-300"
            }`}>
                <motion.span 
                    className="material-symbols-outlined text-2xl"
                    animate={active === item.label ? { scale: 1.1 } : { scale: 1 }}
                >
                    {item.icon}
                </motion.span>
                <span className="font-manrope text-[10px] font-black uppercase tracking-widest">
                    {item.label}
                </span>
            </div>
            </Link>
        ))}
        </motion.nav>
    </div>
  );
}
