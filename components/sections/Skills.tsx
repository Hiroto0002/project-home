'use client';

import { motion } from 'framer-motion';
import { Code2, Layout, Database, Smartphone, Globe, Cpu } from 'lucide-react';

const skills = [
  { name: 'Frontend', icon: Layout, desc: 'React, Next.js, Tailwind' },
  { name: 'Backend', icon: Database, desc: 'Node.js, PostgreSQL' },
  { name: 'Web Design', icon: Globe, desc: 'Figma, UI/UX Design' },
  { name: 'App Dev', icon: Smartphone, desc: 'React Native, Expo' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-center">My Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <skill.icon className="w-10 h-10 mb-4 text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
              <p className="text-slate-400 text-sm">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}