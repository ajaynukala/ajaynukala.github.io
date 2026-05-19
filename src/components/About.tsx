"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Server, BriefcaseMedical, Code } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Server className="w-8 h-8 text-neon-cyan" />,
      title: "Backend & Cloud Native",
      description: "Expertise in building scalable microservices with Java, Spring Boot, AWS, Kubernetes, and Terraform."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-neon-purple" />,
      title: "DevSecOps & CI/CD",
      description: "Implementing secure infrastructure as code, automated testing, and GitLab CI/CD pipelines."
    },
    {
      icon: <BriefcaseMedical className="w-8 h-8 text-red-400" />,
      title: "Healthcare Operations",
      description: "Deep understanding of NHS workflows, GDPR compliance, and Medical Records Management."
    },
    {
      icon: <Code className="w-8 h-8 text-green-400" />,
      title: "Mobile Integrations",
      description: "Seamless API integrations for mobile applications with a focus on high-performance endpoints."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-neon-purple mx-auto rounded-full mb-8" />
          <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            With over <strong className="text-white">4 years of blended experience</strong> across modern software engineering and UK healthcare operations, I bring a unique perspective to HealthTech. I understand the intense operational pressure of healthcare environments and the critical need for secure, reliable, and patient-centric digital systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-neon-cyan transition-colors">
                {card.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
