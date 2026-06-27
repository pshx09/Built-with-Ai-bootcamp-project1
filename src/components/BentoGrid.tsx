'use client';

import { motion } from 'framer-motion';
import { Award, Briefcase, Users, Building2 } from 'lucide-react';

const stats = [
  {
    title: 'Highest Package',
    value: '48 LPA',
    desc: 'Offered by top tech giants globally.',
    colSpan: 'md:col-span-2',
    icon: <Briefcase className="text-brand-400" size={24} />,
    bg: 'bg-gradient-to-br from-slate-900 to-slate-800'
  },
  {
    title: 'Top Ranked',
    value: '#1',
    desc: 'In Central India for Innovation.',
    colSpan: 'md:col-span-1',
    icon: <Award className="text-yellow-400" size={24} />,
    bg: 'bg-slate-900'
  },
  {
    title: 'Alumni Network',
    value: '30k+',
    desc: 'Global leaders and founders.',
    colSpan: 'md:col-span-1',
    icon: <Users className="text-indigo-400" size={24} />,
    bg: 'bg-slate-900'
  },
  {
    title: 'Recruiters',
    value: '100+',
    desc: 'Top Fortune 500 companies hire here.',
    colSpan: 'md:col-span-2',
    icon: <Building2 className="text-emerald-400" size={24} />,
    bg: 'bg-gradient-to-tr from-slate-800 to-slate-900'
  }
];

export function BentoGrid() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">By The Numbers</h2>
          <p className="text-slate-400 text-lg max-w-2xl">A legacy of excellence, driven by data and proven by our graduates' success.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`p-8 rounded-3xl border border-white/5 ${stat.bg} ${stat.colSpan} flex flex-col justify-between group hover:border-brand-500/30 transition-colors`}
            >
              <div className="mb-8">
                <div className="w-12 h-12 rounded-full bg-slate-950/50 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <h3 className="text-slate-400 font-medium text-sm uppercase tracking-wider">{stat.title}</h3>
              </div>
              <div>
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-slate-400">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
