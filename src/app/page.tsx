import { Hero } from '@/components/Hero';
import { BentoGrid } from '@/components/BentoGrid';
import { Academics } from '@/components/Academics';
import { Marquee } from '@/components/Marquee';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Hero />
      <Marquee />
      <BentoGrid />
      <Academics />
      
      {/* Footer Placeholder */}
      <footer className="border-t border-white/10 py-12 mt-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center font-bold text-white text-sm">
              R
            </div>
            <span className="font-bold tracking-tight text-white">Rungta Tech</span>
          </div>
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Rungta University. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
