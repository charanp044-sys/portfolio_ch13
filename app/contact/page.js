"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 py-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F85E00]">Get In Touch</span>
        <h1 className="text-4xl sm:text-5xl font-black text-[#1B1B38]">
          Contact <span className="text-[#F85E00]">Charan P</span>
        </h1>
        <p className="text-[#65677A] text-sm sm:text-base">
          Have a project in mind or need AWS cloud & full-stack development? Drop a message below and I’ll respond within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sample-card p-6 border border-[#F0DDD4] space-y-6">
            <h3 className="text-xl font-black text-[#1B1B38] mb-4">Contact Details</h3>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E8] border border-[#FFDCD0] flex items-center justify-center text-[#F85E00] shrink-0 mt-0.5">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#65677A] font-mono font-bold uppercase">Direct Email</p>
                <div className="flex flex-col space-y-0.5">
                  <a href="mailto:charanp044@gmail.com" className="text-sm font-bold text-[#1B1B38] hover:text-[#F85E00] transition-colors">
                    charanp044@gmail.com
                  </a>
                  <a href="mailto:pcharan1301@gmail.com" className="text-sm font-bold text-[#1B1B38] hover:text-[#F85E00] transition-colors">
                    pcharan1301@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E8] border border-[#FFDCD0] flex items-center justify-center text-[#F85E00] shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[#65677A] font-mono font-bold uppercase">Contact / WhatsApp</p>
                <a href="https://wa.me/919445055595" target="_blank" rel="noreferrer" className="text-sm font-bold text-[#1B1B38] hover:text-[#F85E00] transition-colors">
                  +91-9445055595
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E8] border border-[#FFDCD0] flex items-center justify-center text-[#F85E00] shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[#65677A] font-mono">Location</p>
                <p className="text-sm font-bold text-[#1B1B38]">Bangalore / Chennai (Remote Worldwide)</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2 border-t border-[#F7EBE5]">
              <div className="w-12 h-12 rounded-2xl bg-[#EBF3FF] border border-[#D0E2FF] flex items-center justify-center text-[#0A66C2] shrink-0">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#65677A] font-mono">LinkedIn Profile</p>
                <a
                  href="https://www.linkedin.com/in/charan-p-798b92304"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-bold text-[#0A66C2] hover:underline"
                >
                  linkedin.com/in/charan-p-798b92304
                </a>
              </div>
            </div>
          </div>

          <div className="sample-card p-6 border border-[#F0DDD4] flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#1B1B38]">24/7 Response Time</h4>
              <p className="text-xs text-[#65677A]">Guaranteed swift replies for all project inquiries.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="sample-card p-8 border border-[#F0DDD4]">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-[#1B1B38]">Thank You!</h3>
                <p className="text-[#65677A] text-sm max-w-sm mx-auto">
                  Your message has been sent successfully. Charan will reach out to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-gray-100 text-[#1B1B38] font-bold text-xs hover:bg-gray-200 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#1B1B38] uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFF9F6] border border-[#EADBCE] text-[#1B1B38] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#F85E00] transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#1B1B38] uppercase tracking-wider">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFF9F6] border border-[#EADBCE] text-[#1B1B38] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#F85E00] transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#1B1B38] uppercase tracking-wider">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF9F6] border border-[#EADBCE] text-[#1B1B38] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#F85E00] transition-colors text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#1B1B38] uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF9F6] border border-[#EADBCE] text-[#1B1B38] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#F85E00] transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl sample-button-orange font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg hover:scale-[1.01]"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
