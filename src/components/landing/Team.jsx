import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail } from "lucide-react";

const team = [
  {
    name: "Harshil Sakhiya",
    role: "CEO & Co-Founder",
    gradient: "from-violet-500 to-purple-600",
    initials: "HS",
  },
  {
    name: "Viral Tala",
    role: "CEO & Co-Founder",
    gradient: "from-cyan-500 to-blue-600",
    initials: "VT",
  },
];

export default function Team() {
  return (
    <section id="team" className="relative py-32 overflow-hidden bg-gradient-to-b from-blue-50/30 to-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-blue-600 tracking-widest uppercase">Leadership</span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold font-space tracking-tight">
            Meet Our <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Team</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Visionary leaders driving innovation and excellence in digital solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative"
            >
              <div className="p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-300 transition-all duration-500 text-center">
                {/* Avatar */}
                <div className="relative inline-block mb-6">
                  <div className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-3xl font-bold font-space shadow-2xl group-hover:scale-105 transition-transform duration-300`}>
                    {member.initials}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-blue-100 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-2xl font-bold font-space mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Leading DevSpace with a vision to transform digital experiences and empower businesses through innovative technology solutions.
                </p>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-3">
                  {[Linkedin, Twitter, Mail].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-blue-100 transition-all duration-200"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 blur-xl`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}