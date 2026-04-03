import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    setSending(true);
    // Simulate sending
    await new Promise(r => setTimeout(r, 1500));
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
    setSending(false);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-gradient-to-b from-teal-50/30 to-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-200 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-teal-600 tracking-widest uppercase">Get In Touch</span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold font-space tracking-tight">
            Let's Build Something{" "}
            <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">Amazing</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your digital presence? Drop us a message and let's discuss your next project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <h3 className="text-2xl font-bold font-space mb-6">Contact Info</h3>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: "Email Us", value: "hello@devspace.com" },
                  { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
                  { icon: MapPin, label: "Visit Us", value: "393 Pragti IT World, Yogi Chowk, Nana Varachha, Surat" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{item.label}</div>
                      <div className="font-medium mt-1">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 shadow-sm">
              <h4 className="font-semibold font-space mb-2 text-lg">Free Consultation</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Get a free 30-minute consultation to discuss your project requirements and how we can help.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="text-sm font-medium mb-2 block text-gray-900">Your Name</label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-12 bg-white border-gray-300 focus:border-teal-500 text-gray-900 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium mb-2 block text-gray-900">Email Address</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="h-12 bg-white border-gray-300 focus:border-teal-500 text-gray-900 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium mb-2 block text-gray-900">Your Message</label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="min-h-[180px] bg-white border-gray-300 focus:border-teal-500 resize-none text-gray-900 placeholder:text-gray-400"
                  />
                </div>
              </div>
              <Button
                type="submit"
                disabled={sending}
                size="lg"
                className="w-full bg-gradient-to-r from-teal-600 to-teal-500 text-white border-0 hover:opacity-90 shadow-lg shadow-teal-500/25 h-14 text-base rounded-xl group"
              >
                {sending ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}