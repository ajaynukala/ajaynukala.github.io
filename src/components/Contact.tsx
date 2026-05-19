"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-md leading-relaxed">
            “Let&apos;s build scalable systems that improve lives.” Whether it&apos;s backend engineering, cloud architecture, or HealthTech innovation, I&apos;m ready for the next challenge.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-neon-cyan border border-white/5">
                <Mail className="w-5 h-5" />
              </div>
              <a href="mailto:ajaykumarnukala524@gmail.com" className="hover:text-neon-cyan transition-colors text-lg">
                ajaykumarnukala524@gmail.com
              </a>
            </div>
            
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-neon-purple border border-white/5">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-lg">Hyderabad, India</span>
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <Link href="https://github.com/ajaynukala" target="_blank" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-white transition-all text-gray-400">
              <GithubIcon className="w-5 h-5" />
            </Link>
            <Link href="https://linkedin.com/in/ajay-kumar-nukala-a22888191" target="_blank" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[#0a66c2]/20 hover:text-[#0a66c2] transition-all text-gray-400">
              <LinkedinIcon className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="glass-card p-8 rounded-2xl flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
              <input 
                type="text" 
                id="name" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                placeholder="John Doe"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
              <input 
                type="email" 
                id="email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                placeholder="john@example.com"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
              <textarea 
                id="message" 
                rows={5}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all resize-none"
                placeholder="How can we work together?"
              />
            </div>

            <button className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(176,38,255,0.4)]">
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
