

const philosophyItems = [
  {
    title: 'PRECISÃO NOS DETALHES',
    description: 'Refinamos silhuetas através de modelagens precisas para alcançar equilíbrio perfeito, conforto incomparável e clareza visual.'
  },
  {
    title: 'ELEGÂNCIA SUTIL',
    description: 'Minimalista à primeira vista, expressivo em cada acabamento. Linhas de costura invisíveis e proporções puras contam nossa história.'
  },
  {
    title: 'MATÉRIA-PRIMA NOBRE',
    description: 'Priorizamos fibras naturais puras, algodões egípcios nobres e tecidos com toque tátil incomparável e alta durabilidade.'
  },
  {
    title: 'FORMA & MOVIMENTO',
    description: 'Nossas peças são esculpidas através de estudos de movimento corporal, garantindo caimento fluido e adaptação natural.'
  }
];

export const StudioPhilosophy = () => {
  return (
    <section className="studioPhilosophy py-10 my-4">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        <div className="bg-dark-atmospheric editorial-grain relative rounded-4xl overflow-hidden min-h-[460px] flex flex-col justify-between p-8 sm:p-12 lg:p-14 shadow-xl border border-cream-dark">
          
          {/* High Fashion Editorial Background Image */}
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80"
            alt="Filosofia do Studio"
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.75] opacity-50 mix-blend-overlay"
          />
          
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-soft/80 via-transparent to-midnight-soft/20 pointer-events-none" />

          {/* Section Header with Artistic Dot */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 animate-fade-in-up stagger-1">
              <span className="w-3.5 h-3.5 rounded-full bg-amber shadow-sm animate-pulse" />
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-cream tracking-tight">
                Filosofia do Atelier
              </h2>
            </div>
            <p className="font-serif italic text-gold-light text-xl max-w-md mt-4 font-light animate-fade-in-up stagger-2">
              Nossos princípios fundamentais para criar peças que transcendem tendências passageiras.
            </p>
          </div>

          {/* 4 Glassmorphic Info Pillars */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {philosophyItems.map((item, idx) => (
              <div
                key={idx}
                className={`glass-warm p-5 rounded-2xl hover:bg-midnight/50 hover:border-gold/60 transition-all duration-300 group shadow-lg animate-fade-in-up stagger-${idx + 3}`}
              >
                <h3 className="text-[11px] font-extrabold font-sans tracking-[0.2em] text-gold uppercase mb-2 group-hover:text-cream transition-colors">
                  {item.title}
                </h3>
                <p className="text-[12px] text-sand-stone leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default StudioPhilosophy;
