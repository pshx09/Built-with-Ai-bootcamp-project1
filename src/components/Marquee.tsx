'use client';

export function Marquee() {
  const companies = [
    "Google", "Microsoft", "Amazon", "Meta", 
    "Apple", "Netflix", "Tesla", "SpaceX",
    "Adobe", "Intel", "IBM", "Oracle"
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-slate-900/30 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 z-10 pointer-events-none" />
      
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Double the list to create a seamless infinite loop */}
        {[...companies, ...companies].map((company, index) => (
          <div 
            key={index} 
            className="flex-none mx-8 md:mx-16 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
          >
            <span className="text-2xl md:text-4xl font-extrabold tracking-tighter text-slate-300">
              {company}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
