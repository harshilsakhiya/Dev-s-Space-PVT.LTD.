import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shield, Users } from "lucide-react";

const features = [
  { icon: Zap, title: "Lightning Fast Delivery", desc: "We deliver projects on time with agile methodologies and efficient workflows." },
  { icon: Shield, title: "Secure & Scalable", desc: "Enterprise-grade security and architecture built to scale with your growth." },
  { icon: Users, title: "Dedicated Team", desc: "A passionate team of 15+ experts committed to your project's success." },
  { icon: CheckCircle2, title: "Quality Guaranteed", desc: "Rigorous testing and QA processes ensure flawless, production-ready results." },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-medium text-teal-600 tracking-widest uppercase">About Dev's Space (Devs Space) PVT.LTD.</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold font-space tracking-tight leading-tight">
              Your Premier{" "}
              <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">
                IT Solution Partners
              </span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
             Dev's Space (Devs Space) PVT.LTD. is a cutting-edge IT solution provider dedicated to building transformative digital products. 
              We blend creativity with advanced technology to deliver IT solutions that not only meet expectations but exceed them.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From startups to enterprises, we partner with businesses worldwide to create impactful web applications, 
              AI solutions, and digital experiences that drive real results. Our team of skilled developers, designers, 
              and strategists work collaboratively to bring your vision to life.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-3">
              {["React & Next.js", "Node.js & Python", "AI & Machine Learning", "Cloud & DevOps", "UI/UX Design", "SEO & Marketing"].map((tech) => (
                <div key={tech} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  {tech}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white border border-gray-200 hover:border-teal-300 transition-all duration-300"
              >
                <feature.icon className="w-8 h-8 text-teal-600 mb-4" />
                <h3 className="text-base font-semibold font-space mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}