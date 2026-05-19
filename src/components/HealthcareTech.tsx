"use client";

import { motion } from "framer-motion";
import { Lock, HeartPulse, ShieldAlert, Cpu } from "lucide-react";

export default function HealthcareTech() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 -right-[20%] w-[800px] h-[800px] bg-red-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column - Visuals */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[500px] w-full hidden md:flex items-center justify-center"
        >
          {/* Animated data flow visualization */}
          <div className="relative w-full h-full max-w-md mx-auto">
            {/* Server Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-neon-cyan/20 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full glass flex items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.15)] z-10">
                <Cpu className="w-12 h-12 text-neon-cyan" />
              </div>
            </div>

            {/* Orbiting Healthcare Data */}
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-dashed border-white/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#03030a] border border-red-500 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                <HeartPulse className="w-4 h-4 text-red-500" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#03030a] border border-neon-purple flex items-center justify-center shadow-[0_0_15px_rgba(176,38,255,0.5)]">
                <Lock className="w-4 h-4 text-neon-purple" />
              </div>
            </motion.div>

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full -z-10" xmlns="http://www.w3.org/2000/svg">
              <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <line x1="50%" y1="50%" x2="80%" y2="20%" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <line x1="50%" y1="50%" x2="20%" y2="80%" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <line x1="50%" y1="50%" x2="80%" y2="80%" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            </svg>
            
            {/* End Nodes */}
            <div className="absolute top-[15%] left-[15%] w-12 h-12 glass-card rounded-lg flex items-center justify-center"><ShieldAlert className="w-5 h-5 text-yellow-400" /></div>
            <div className="absolute top-[15%] right-[15%] w-12 h-12 glass-card rounded-lg flex items-center justify-center text-xs font-mono text-neon-cyan">HL7</div>
            <div className="absolute bottom-[15%] left-[15%] w-12 h-12 glass-card rounded-lg flex items-center justify-center text-xs font-mono text-neon-purple">FHIR</div>
            <div className="absolute bottom-[15%] right-[15%] w-12 h-12 glass-card rounded-lg flex items-center justify-center text-xs font-bold text-red-400">NHS</div>
          </div>
        </motion.div>

        {/* Right Column - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-bold mb-6">
            <HeartPulse className="w-4 h-4 animate-pulse" />
            The HealthTech Advantage
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Bridging <span className="text-gradient">Clinical Need</span> & Engineering
          </h2>
          
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Writing scalable code is only half the equation. Having worked directly within NHS operations, I understand how software behaves in high-pressure clinical environments.
          </p>

          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center flex-shrink-0 border border-neon-purple/20">
                <Lock className="w-6 h-6 text-neon-purple" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">GDPR & Data Confidentiality</h4>
                <p className="text-gray-400 text-sm leading-relaxed">Designing architectures that treat patient data with the highest security standards, implementing encryption at rest and in transit.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center flex-shrink-0 border border-neon-cyan/20">
                <ShieldAlert className="w-6 h-6 text-neon-cyan" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">System Reliability Under Pressure</h4>
                <p className="text-gray-400 text-sm leading-relaxed">Clinical teams cannot wait for slow queries. I build optimized, highly-available backend systems that perform under load.</p>
              </div>
            </li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
