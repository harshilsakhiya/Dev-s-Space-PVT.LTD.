import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, NovaPay",
    content: "DevSpace transformed our fintech platform with cutting-edge AI features. Their team's expertise and commitment to quality exceeded all our expectations.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, HealthSync",
    content: "The AI dashboard DevSpace built for us has revolutionized how we analyze patient data. Incredibly talented team with exceptional attention to detail.",
    rating: 5,
  },
  {
    name: "Emma Williams",
    role: "CMO, Luxe Fashion",
    content: "Our e-commerce sales increased 340% after DevSpace redesigned our store. Their UI/UX expertise and SEO strategy made all the difference.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 overflow-hidden bg-gradient-to-b from-white to-blue-50/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-teal-600 tracking-widest uppercase">Testimonials</span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold font-space tracking-tight">
            What Our <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">Clients Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-teal-300 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-teal-500/20 mb-4" />
              
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-600 to-teal-400 flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="font-semibold text-sm font-space">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}