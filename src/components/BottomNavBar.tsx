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
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-slate-950/80 backdrop-blur-xl z-50 border-t border-white/5">
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={() => setActive(item.label)}
          className={`flex flex-col items-center justify-center rounded-xl p-2 transition-all duration-300 ${
            active === item.label
              ? "bg-orange-500/10 text-orange-500 scale-110"
              : "text-slate-500 hover:bg-white/5"
          }`}
        >
          <motion.span 
            className="material-symbols-outlined"
            animate={active === item.label ? { scale: 1.1 } : { scale: 1 }}
          >
            {item.icon}
          </motion.span>
          <span className="font-manrope text-[10px] font-bold uppercase tracking-widest mt-1">
            {item.label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
