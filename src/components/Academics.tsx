'use client';

import { motion } from 'framer-motion';
import { Code2, BrainCircuit, LineChart, FlaskConical, ArrowUpRight } from 'lucide-react';

const programs = [
  {
    title: 'Computer Science',
    desc: 'Software Engineering, Full-Stack, and Cloud Computing.',
    icon: <Code2 size={32} />,
    color: 'from-blue-500/20 to-cyan-500/0',
    border: 'group-hover:border-blue-500/50'
  },
  {
    title: 'AI & Machine Learning',
    desc: 'Deep Learning, Neural Networks, and Data Science.',
    icon: <BrainCircuit size={32} />,
    color: 'from-purple-500/20 to-pink-500/0',
    border: 'group-hover:border-purple-500/50'
  },
  {
    title: 'Business Analytics',
    desc: 'Quantitative finance, strategy, and market dynamics.',
    icon: <LineChart size={32} />,
    color: 'from-emerald-500/20 to-teal-500/0',
    border: 'group-hover:border-emerald-500/50'
  },
  {
    title: 'Bio-Technology',
    desc: 'Genetic engineering, pharma, and advanced research.',
    icon: <FlaskConical size={32} />,
    color: 'from-orange-500/20 to-red-500/0',
    border: 'group-hover:border-orange-500/50'
  }
];

export function Academics() {
  return (
    <section id="academics" className="py-24 relative z-10 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Academics & Innovation</h2>
            <p className="text-slate-400 text-lg max-w-2xl">Programs designed to push the boundaries of what's possible.</p>
          </div>
          <button className="text-brand-400 hover:text-brand-300 font-medium flex items-center gap-2 group">
            View All Programs 
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative p-8 rounded-3xl border border-white/5 bg-slate-900/50 backdrop-blur-sm overflow-hidden transition-all duration-300 ${program.border}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="text-slate-300 mb-6 transform group-hover:scale-110 group-hover:text-white transition-all origin-left">
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{program.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">{program.desc}</p>
                
                <div className="flex items-center text-sm font-semibold text-white/50 group-hover:text-white transition-colors">
                  Explore Hub <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
