"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "TypeScript", "Python", "Kotlin"],
    color: "neon-blue"
  },
  {
    category: "Backend & Architecture",
    items: ["Spring", "Spring Boot", "REST APIs", "Microservices", "SOLID Principles"],
    color: "neon-purple"
  },
  {
    category: "Mobile Development",
    items: ["Mobile App Development", "Mobile API Integration"],
    color: "neon-cyan"
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes", "Terraform", "GitLab CI/CD", "DevSecOps", "Infrastructure as Code"],
    color: "orange-500"
  },
  {
    category: "Databases",
    items: ["SQL", "MySQL", "MSSQL", "Redis"],
    color: "green-400"
  },
  {
    category: "Testing & Agile",
    items: ["TDD/BDD", "JUnit", "Mockito", "Agile/Scrum"],
    color: "yellow-400"
  },
  {
    category: "Healthcare Domain",
    items: ["NHS Workflows", "Patient Information Systems", "GDPR Compliance", "Medical Records Management"],
    color: "red-400"
  }
];

export default function TechStack() {
  return (
    <section id="tech" className="py-24 relative bg-neon-dark/50">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full mb-8" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A comprehensive toolkit for building scalable, secure, and highly-available systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group border border-white/5 hover:border-white/20 transition-all"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${skillGroup.color}/10 rounded-full blur-[50px] group-hover:bg-${skillGroup.color}/20 transition-colors`} />
              
              <h3 className="text-xl font-bold text-white mb-6 tracking-wide flex items-center gap-3">
                <div className={`w-2 h-8 bg-${skillGroup.color} rounded-full`} />
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((item, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
