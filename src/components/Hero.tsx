"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin, Terminal, Database, Cloud, Activity } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/20 rounded-full blur-[120px] opacity-50 -z-10" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full blur-[100px] opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Column - Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-neon-cyan/30 text-neon-cyan text-sm font-medium w-max">
            <Activity className="w-4 h-4 animate-pulse" />
            Global HealthTech Specialist
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            AJAY <br />
            <span className="text-gradient">NUKALA</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl font-semibold text-gray-300">
            Software Engineer
          </h2>
          
          <p className="text-lg text-gray-400 italic border-l-4 border-neon-purple pl-4 my-2">
            “Building scalable cloud-native systems and healthcare-driven digital experiences.”
          </p>

          <p className="text-gray-400 leading-relaxed max-w-lg">
            Backend Engineer with expertise in Java, Spring Boot, AWS, Kubernetes, Terraform, DevSecOps, and Healthcare Technology Systems.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Link href="#projects" className="px-6 py-3 rounded-xl bg-neon-cyan text-neon-dark font-bold hover:bg-white transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(0,255,255,0.4)]">
              View Projects <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/resume.pdf" target="_blank" className="px-6 py-3 rounded-xl glass border-white/10 hover:border-neon-purple/50 transition-colors flex items-center gap-2 text-white">
              Download Resume <Download className="w-4 h-4" />
            </Link>
            <Link href="#contact" className="px-6 py-3 rounded-xl glass border-white/10 hover:border-white/30 transition-colors text-white">
              Contact Me
            </Link>
          </div>

          <div className="flex items-center gap-6 mt-8 pt-8 border-t border-white/10">
            <Link href="https://github.com/ajaynukala" target="_blank" className="text-gray-400 hover:text-white transition-colors">
              <GithubIcon className="w-6 h-6" />
            </Link>
            <Link href="https://linkedin.com/in/ajay-kumar-nukala-a22888191" target="_blank" className="text-gray-400 hover:text-[#0a66c2] transition-colors">
              <LinkedinIcon className="w-6 h-6" />
            </Link>
            <Link href="mailto:ajaykumarnukala524@gmail.com" className="text-gray-400 hover:text-neon-cyan transition-colors">
              <Mail className="w-6 h-6" />
            </Link>
            <div className="flex items-center gap-2 text-gray-400 ml-auto">
              <MapPin className="w-4 h-4 text-neon-purple" />
              <span className="text-sm">Hyderabad, India</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] w-full hidden lg:block"
        >
          {/* Central Core */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-neon-cyan/50 flex items-center justify-center animate-pulse-glow shadow-[0_0_40px_rgba(0,255,255,0.2)]">
            <div className="w-24 h-24 rounded-full bg-neon-dark border border-neon-cyan flex items-center justify-center">
              <Database className="w-10 h-10 text-neon-cyan" />
            </div>
          </div>

          {/* Orbiting Elements */}
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-dashed border-white/10" />
          
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] rounded-full border border-white/5">
            {/* Floating Nodes */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 glass rounded-xl flex items-center justify-center rotate-180">
              <Cloud className="w-6 h-6 text-neon-purple" />
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-12 h-12 glass rounded-xl flex items-center justify-center rotate-180">
              <Terminal className="w-6 h-6 text-green-400" />
            </div>
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-12 h-12 glass rounded-xl flex items-center justify-center rotate-90">
              <Activity className="w-6 h-6 text-red-400" />
            </div>
          </motion.div>

          {/* Floating Code Snippet Card */}
          <motion.div 
            animate={{ y: [-10, 10, -10] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-1/4 glass-card p-4 rounded-xl text-xs font-mono text-gray-300 shadow-xl"
          >
            <div className="flex gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
            <p><span className="text-neon-purple">@RestController</span></p>
            <p><span className="text-neon-cyan">class</span> HealthAPI {'{'}</p>
            <p className="pl-4">fun syncVitals() {'{'}</p>
            <p className="pl-8 text-gray-500">{`// HL7 secure sync`}</p>
            <p className="pl-4">{'}'}</p>
            <p>{'}'}</p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
