import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "Roach AI",
    image: "https://media.base44.com/images/public/69b9518b77360ad4841bb2ac/d0b6f81cb_generated_image.png",
    category: "AI Development",
    description: "AI-powered platform delivering intelligent automation, chat, and data analytics for modern businesses.",
    tech: ["React", "Next.js", "Node.js", "MongoDB"],
    link: null,
  },
  {
    name: "Alphanomics",
    image: "https://media.base44.com/images/public/69b9518b77360ad4841bb2ac/88bfffa3a_generated_image.png",
    category: "Analytics Platform",
    description: "Advanced financial analytics platform with real-time market data, portfolio tracking and trading insights.",
    tech: ["React", "MUI", "Redux"],
    link: null,
  },
  {
    name: "Inovisense",
    image: "https://media.base44.com/images/public/69b9518b77360ad4841bb2ac/25461bbfe_generated_image.png",
    category: "IoT Monitoring",
    description: "Enterprise-grade IoT sensors and unified cloud platform to monitor temperature, humidity and environment 24/7.",
    tech: ["React", "Node.js", "AWS", "IoT", "LoRaWAN"],
    link: "https://inovisense.com",
  },
  {
    name: "Zenro",
    image: "https://media.base44.com/images/public/69b9518b77360ad4841bb2ac/e11964411_generated_image.png",
    category: "Studio Management",
    description: "The simplest way to manage dance and fitness studios — automate billing, reduce no-shows, and manage members.",
    tech: ["React", "Node.js", "Stripe", "SMS API"],
    link: "https://usezenro.com",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-teal-50/30 to-white" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-200 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 mb-6">
          <Layers className="w-4 h-4 text-teal-600" />
          <span className="text-sm font-medium text-teal-600">Our Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space tracking-tight">
            Featured <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Innovative digital solutions that drive business growth and user engagement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative rounded-3xl overflow-hidden bg-white border border-gray-200 hover:border-teal-300 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/10">
                
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  <img 
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Hover Icon */}
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110">
                    <ArrowUpRight className="w-6 h-6 text-white" />
                  </div>

                  {/* Category Badge */}
                  <div className="absolute bottom-6 left-6">
                    <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium border border-white/30">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-2xl font-bold font-space text-gray-900 group-hover:text-teal-600 transition-colors">
                      {project.name}
                    </h3>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-teal-600 hover:text-teal-800 font-medium mt-1">
                        Visit <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mb-4 leading-relaxed">{project.description}</p>
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-50 text-teal-700 border border-teal-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}