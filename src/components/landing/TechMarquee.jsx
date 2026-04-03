import React from "react";
import { motion } from "framer-motion";

const technologies = [
  { name: "React", color: "text-cyan-500" },
  { name: "Next.js", color: "text-gray-900" },
  { name: "Node.js", color: "text-green-600" },
  { name: "Python", color: "text-blue-600" },
  { name: "TypeScript", color: "text-blue-500" },
  { name: "TensorFlow", color: "text-orange-500" },
  { name: "AWS", color: "text-orange-600" },
  { name: "Docker", color: "text-blue-600" },
  { name: "Figma", color: "text-purple-600" },
  { name: "Shopify", color: "text-green-600" },
  { name: "WordPress", color: "text-blue-700" },
  { name: "Flutter", color: "text-blue-500" },
  { name: "MongoDB", color: "text-green-600" },
  { name: "PostgreSQL", color: "text-blue-600" },
  { name: "GraphQL", color: "text-pink-600" },
  { name: "TailwindCSS", color: "text-cyan-500" },
];

export default function TechMarquee() {
  return (
    <section className="py-16 overflow-hidden border-y border-blue-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <p className="text-center text-sm text-gray-600 tracking-widest uppercase font-medium">Technologies We Master</p>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
        
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center whitespace-nowrap"
        >
          {[...technologies, ...technologies, ...technologies].map((tech, i) => (
            <span
              key={`${tech.name}-${i}`}
              className={`text-2xl font-bold font-space ${tech.color} hover:scale-110 transition-transform duration-300 cursor-default select-none`}
            >
              {tech.name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}