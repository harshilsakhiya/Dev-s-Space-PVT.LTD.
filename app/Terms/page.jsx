'use client';
import React from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6">
                <FileText className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-600">Legal</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-space tracking-tight mb-4">
                Terms & Conditions
              </h1>
              <p className="text-gray-600">Last updated: March 2026</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">1. Acceptance of Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  By accessing and using Dev's Space Pvt LLp's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">2. Services Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  Dev's Space Pvt LLp provides web development, mobile app development, AI solutions, design services, and digital marketing services. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time without prior notice.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">3. Payment Terms</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All projects require a deposit before work commences. Payment terms will be specified in individual project agreements. Late payments may result in:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Suspension of work on the project</li>
                  <li>Additional late payment fees as specified in the contract</li>
                  <li>Termination of services</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">4. Intellectual Property</h2>
                <p className="text-gray-700 leading-relaxed">
                  Upon full payment, all intellectual property rights for the delivered work will be transferred to the client, unless otherwise specified in the project agreement. Dev's Space Pvt LLp retains the right to showcase completed projects in our portfolio.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">5. Project Timeline</h2>
                <p className="text-gray-700 leading-relaxed">
                  Project timelines are estimates based on the information provided at project initiation. Delays caused by client feedback, content provision, or scope changes may affect the delivery timeline.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">6. Confidentiality</h2>
                <p className="text-gray-700 leading-relaxed">
                  Dev's Space Pvt LLp agrees to keep all client information confidential and will not disclose any proprietary information to third parties without written consent, except as required by law.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">7. Limitation of Liability</h2>
                <p className="text-gray-700 leading-relaxed">
                  Dev's Space Pvt LLp shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from the use or inability to use our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">8. Termination</h2>
                <p className="text-gray-700 leading-relaxed">
                  Either party may terminate services with written notice. Upon termination, the client will be billed for all work completed up to the termination date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">9. Governing Law</h2>
                <p className="text-gray-700 leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts in Surat, Gujarat.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold font-space mb-4 text-gray-900">10. Contact Information</h2>
                <p className="text-gray-700 leading-relaxed">
                  For any questions regarding these terms and conditions, please contact us at:
                </p>
                <div className="mt-4 p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-gray-700 font-medium">Dev's Space Pvt LLp</p>
                  <p className="text-gray-700">393 Pragti IT World, Yogi Chowk</p>
                  <p className="text-gray-700">Nana Varachha, Surat</p>
                  <p className="text-gray-700 mt-2">Email: hello@devspace.com</p>
                  <p className="text-gray-700">Phone: +1 (555) 123-4567</p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
