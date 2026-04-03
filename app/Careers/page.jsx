'use client';
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Send, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

export default function Careers() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    message: "",
    resume: null,
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size should be less than 5MB");
      return;
    }

    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setForm({ ...form, resume: file_url });
      toast.success("Resume uploaded successfully");
    } catch (error) {
      toast.error("Failed to upload resume");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.fullName || !form.email || !form.phone || !form.position || !form.resume) {
      toast.error("Please fill in all required fields and upload your resume");
      return;
    }

    setSubmitting(true);
    try {
      // Send application email
      await base44.integrations.Core.SendEmail({
        to: "hello@devspace.com",
        subject: `New Job Application: ${form.position}`,
        body: `
          <h2>New Job Application</h2>
          <p><strong>Name:</strong> ${form.fullName}</p>
          <p><strong>Email:</strong> ${form.email}</p>
          <p><strong>Phone:</strong> ${form.phone}</p>
          <p><strong>Position:</strong> ${form.position}</p>
          <p><strong>Experience:</strong> ${form.experience}</p>
          <p><strong>Message:</strong> ${form.message}</p>
          <p><strong>Resume:</strong> <a href="${form.resume}">Download Resume</a></p>
        `,
      });

      toast.success("Application submitted successfully! We'll get back to you soon.");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        position: "",
        experience: "",
        message: "",
        resume: null,
      });
    } catch (error) {
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Join Our Team</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space tracking-tight mb-6">
              Build Your Career at{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                Dev's Space Pvt LLp
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join a team of talented developers, designers, and innovators creating cutting-edge digital solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold font-space mb-4">Apply Now</h2>
              <p className="text-gray-600">Fill out the form below and we'll get back to you soon</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="John Doe"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white text-gray-900"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="tel"
                    placeholder="+91 99999 99999"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white text-gray-900"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Position Applying For <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="e.g., Full Stack Developer"
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Years of Experience</label>
                <Input
                  placeholder="e.g., 3 years"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  className="h-12 bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white text-gray-900"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Upload Resume <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume-upload"
                    disabled={uploading}
                  />
                  <label
                    htmlFor="resume-upload"
                    className="flex items-center justify-center gap-2 h-12 px-4 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-blue-400 transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-600">
                      {uploading ? "Uploading..." : form.resume ? "Resume Uploaded ✓" : "Click to upload (PDF, DOC, DOCX - Max 5MB)"}
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Cover Letter / Additional Information</label>
                <Textarea
                  placeholder="Tell us why you'd be a great fit for this role..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="min-h-[150px] bg-gray-50 border-gray-200 focus:border-blue-500 focus:bg-white resize-none text-gray-900"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting || uploading}
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white border-0 hover:opacity-90 shadow-lg shadow-blue-500/25 h-14 text-base rounded-xl"
              >
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Submit Application
                    <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
