"use client";

import { motion } from "framer-motion";
import { Briefcase, HeartPulse, Building2, TerminalSquare } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "Medical Administrator",
      company: "Ravenscroft Health",
      location: "London, UK",
      date: "Nov 2024 – Nov 2025",
      type: "healthcare",
      icon: <HeartPulse className="w-5 h-5 text-red-400" />,
      description: "Healthcare Operations & Domain Experience",
      responsibilities: [
        "Managed patient appointments and digital medical records.",
        "Maintained stringent GDPR and NHS compliance.",
        "Coordinated communication between patients and healthcare professionals.",
        "Worked extensively with healthcare operational systems, gaining deep empathy for end-user workflows."
      ]
    },
    {
      title: "Full-Stack Developer (Volunteer)",
      company: "UNI IT Services CIC",
      location: "Remote, UK",
      date: "Oct 2024 – Nov 2025",
      type: "software",
      icon: <TerminalSquare className="w-5 h-5 text-neon-cyan" />,
      context: "Performed concurrently alongside full-time healthcare employment.",
      description: "Focused on applying advanced backend, cloud, mobile integration, DevOps, and testing expertise to live enterprise systems.",
      responsibilities: [
        "Built scalable microservices using Spring Boot and engineered RESTful APIs.",
        "Integrated mobile endpoints and optimized AWS/Kubernetes infrastructure.",
        "Applied Terraform Infrastructure as Code and utilized Docker/GitLab CI/CD.",
        "Implemented TDD/BDD using JUnit and Mockito within Agile/Scrum environments."
      ]
    },
    {
      title: "Software Engineer",
      company: "PranavaEET Technologies",
      location: "India",
      date: "Jul 2021 – Jul 2022",
      type: "software",
      icon: <Building2 className="w-5 h-5 text-neon-purple" />,
      context: "Promoted within 1.5 years based on exceptional technical performance and backend execution.",
      description: "Core Mastery: Backend, Cloud, Terraform, DevOps, Mobile Dev.",
      responsibilities: [
        "Built scalable backend systems using Java and designed decentralized microservices architectures.",
        "Led mobile application development and API integrations.",
        "Implemented Terraform Infrastructure as Code and integrated DevSecOps into GitLab CI/CD pipelines.",
        "Automated secure deployments and collaborated in Agile teams."
      ]
    },
    {
      title: "Software Analyst",
      company: "PranavaEET Technologies",
      location: "India",
      date: "Dec 2019 – Jul 2021",
      type: "software",
      icon: <Briefcase className="w-5 h-5 text-gray-400" />,
      description: "Foundational backend and database optimization role.",
      responsibilities: [
        "Optimized MySQL and MSSQL systems, improving server-side performance.",
        "Conducted unit testing, code reviews, and managed Git/GitHub workflows.",
        "Integrated third-party APIs into existing architectures."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Career <span className="text-gradient">Progression</span>
          </h2>
          <div className="w-24 h-1 bg-neon-purple mx-auto rounded-full mb-8" />
        </motion.div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-16 relative pl-8 md:pl-0"
            >
              {/* Timeline dot */}
              <div className={`absolute left-[-9px] md:left-1/2 md:-ml-[9px] top-0 w-4 h-4 rounded-full border-2 border-[#03030a] ${exp.type === 'healthcare' ? 'bg-red-500' : 'bg-neon-cyan'} z-10 shadow-[0_0_10px_currentColor]`} />

              <div className={`md:w-[calc(50%-30px)] ${index % 2 === 0 ? 'md:ml-auto md:pl-10' : 'md:pr-10 md:text-right md:mr-auto'}`}>
                <div className="glass-card p-6 md:p-8 rounded-2xl hover:border-white/20 transition-colors group relative overflow-hidden text-left">
                  {/* Background Glow */}
                  <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0' : 'left-0'} w-32 h-32 ${exp.type === 'healthcare' ? 'bg-red-500/10' : 'bg-neon-purple/10'} rounded-full blur-[60px] pointer-events-none`} />
                  
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-white/5">
                      {exp.icon}
                    </div>
                    <span className="text-neon-cyan font-mono text-sm">{exp.date}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-neon-cyan transition-colors">
                    {exp.title}
                  </h3>
                  
                  <div className="text-gray-400 font-medium mb-4 flex items-center gap-2 flex-wrap">
                    <span className="text-white">{exp.company}</span>
                    <span>•</span>
                    <span className="text-sm">{exp.location}</span>
                  </div>

                  {exp.context && (
                    <div className="mb-4 p-3 rounded-lg bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-xs font-semibold">
                      {exp.context}
                    </div>
                  )}

                  <p className="text-gray-300 text-sm mb-4 italic">
                    {exp.description}
                  </p>

                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="text-gray-400 text-sm flex gap-3 items-start">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${exp.type === 'healthcare' ? 'bg-red-400' : 'bg-neon-cyan'}`} />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
