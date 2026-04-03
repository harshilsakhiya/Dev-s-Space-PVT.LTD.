import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";

const faqs = [
  {
    question: "What services doesDev's Space PVT.LTD. offer?",
    answer: "Dev's Space Pvt LLp offers comprehensive digital solutions including Fullstack Development, AI Development, Mobile App Development, Web Design, E-Commerce Solutions, SEO Optimization, UI/UX Design, Digital Marketing, and Video Production services."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity and scope. A simple website can take 2-4 weeks, while complex web applications or AI solutions may take 2-6 months. We provide detailed timeline estimates during the consultation phase."
  },
  {
    question: "What is your pricing structure?",
    answer: "Our pricing is project-based and depends on the scope, complexity, and timeline. We offer competitive rates and flexible payment plans. Contact us for a free consultation and detailed quote tailored to your specific needs."
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer: "Yes! We offer comprehensive maintenance and support packages after project completion. This includes bug fixes, updates, security patches, and feature enhancements to keep your digital products running smoothly."
  },
  {
    question: "Can you work with my existing team?",
    answer: "Absolutely! We're experienced in collaborating with existing development teams, designers, and stakeholders. We can seamlessly integrate into your workflow and provide the expertise you need."
  },
  {
    question: "What technologies do you work with?",
    answer: "We work with modern tech stacks including React, Next.js, Node.js, Python, TypeScript, TensorFlow, AWS, Docker, Flutter, MongoDB, PostgreSQL, and many more. We choose the best technology based on your project requirements."
  },
  {
    question: "Do you offer custom software development?",
    answer: "Yes, we specialize in custom software development tailored to your specific business needs. From enterprise solutions to startups, we build scalable and robust applications from scratch."
  },
  {
    question: "How do you ensure project quality?",
    answer: "We follow rigorous quality assurance processes including code reviews, automated testing, manual testing, and performance optimization. Our goal is to deliver production-ready, bug-free solutions."
  },
  {
    question: "Can you help with SEO and digital marketing?",
    answer: "Yes! Our digital marketing team provides comprehensive SEO optimization, content marketing, social media management, PPC campaigns, and analytics to help grow your online presence."
  },
  {
    question: "What is your refund policy?",
    answer: "Refund policies are outlined in individual project agreements. Generally, deposits are non-refundable once work has commenced. We work closely with clients to ensure satisfaction throughout the project lifecycle."
  },
  {
    question: "How do I get started?",
    answer: "Simply contact us through our website, email, or phone. We'll schedule a free consultation to discuss your project requirements, goals, and timeline. From there, we'll provide a detailed proposal and get started!"
  },
  {
    question: "Do you sign NDAs?",
    answer: "Yes, we're happy to sign Non-Disclosure Agreements (NDAs) to protect your confidential information and intellectual property. Your privacy and security are our top priorities."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-600">Help Center</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-space tracking-tight mb-4">
                Frequently Asked Questions
              </h1>
              <p className="text-gray-600 text-lg">
                Find answers to common questions about our services
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:border-blue-300 transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-blue-50/50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                    <div className="flex-shrink-0">
                      {openIndex === index ? (
                        <Minus className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Plus className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-5 text-gray-700 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-16 text-center p-8 bg-blue-50 rounded-2xl border border-blue-200">
              <h3 className="text-xl font-bold font-space mb-2">Still have questions?</h3>
              <p className="text-gray-600 mb-4">Can't find the answer you're looking for? Feel free to reach out to us.</p>
              <Link
                to="/Home#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}