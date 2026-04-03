import React from "react";
import { motion } from "framer-motion";
import {
  Code, Brain, Palette, Globe, ShoppingCart, Search,
  Layers, TrendingUp, Video, ArrowUpRight
} from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Fullstack Development",
    description: "End-to-end web and mobile application development with modern tech stacks and scalable architectures.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Brain,
    title: "AI Development",
    description: "Custom AI solutions, machine learning models, chatbots, and intelligent automation for your business.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Palette,
    title: "Web Design",
    description: "Stunning, pixel-perfect web designs that captivate your audience and elevate your brand identity.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "High-performance websites built with cutting-edge technologies, optimized for speed and SEO.",
    color: "from-emerald-400 to-teal-500",
  },
  {
    icon: Code,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android with seamless user experiences.",
    color: "from-indigo-500 to-purple-600",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description: "Complete online store development with secure payments, inventory management, and analytics.",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Data-driven SEO strategies to boost your search rankings and drive organic traffic growth.",
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: Layers,
    title: "UI/UX Design",
    description: "User-centered design that combines beautiful aesthetics with intuitive, delightful experiences.",
    color: "from-fuchsia-500 to-purple-500",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Strategic digital marketing campaigns across social media, PPC, email, and content marketing.",
    color: "from-red-400 to-pink-500",
  },
  {
    icon: Video,
    title: "Video Production",
    description: "Professional video editing, shooting, and production for commercials, social media, and brand content.",
    color: "from-yellow-400 to-amber-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 overflow-hidden bg-gradient-to-b from-white to-blue-50/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-teal-600 tracking-widest uppercase">What We Do</span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold font-space tracking-tight">
            Our Premium <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">IT Solutions</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive IT solutions tailored to transform your business and accelerate growth in the modern digital landscape.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-300 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/10 cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold font-space mb-3 flex items-center gap-2">
                {service.title}
                <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Hover glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}