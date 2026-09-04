
import { Link } from 'react-router-dom';
import { FaPercent } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

export const PromoBanners = () => {
  return (
    <section className="promoBanners py-6">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Banner 1 */}
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer h-[280px] md:h-[340px] shadow-sm hover-lift img-zoom transition-all duration-300 border border-cream-dark bg-midnight-soft animate-fade-in-up stagger-1">
            <div className="w-full h-full relative">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80" 
                alt="Coleção de Outono" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-midnight-soft/90 via-midnight-soft/50 to-transparent mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#BC6C50]/20 to-transparent pointer-events-none" />
              <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-10 transition-all z-10">
                <span className="inline-flex items-center gap-1.5 bg-amber text-white text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full w-max mb-3 shadow-sm">
                  <FaPercent className="text-[9px]" /> Drop Exclusivo
                </span>
                <h3 className="text-cream text-2xl sm:text-3xl font-black mb-2 leading-tight font-display">
                  Coleção Outono/Inverno<br/>
                  <span className="text-gold-light font-serif italic text-xl sm:text-2xl font-normal">Edição Limitada '26</span>
                </h3>
                <p className="text-sand-stone text-xs sm:text-sm mb-6 max-w-xs font-light leading-relaxed">
                  Sobreposições, lãs nobres e casacos estruturados com condições especiais.
                </p>
                <Link 
                  to="/produtos" 
                  className="inline-flex items-center gap-2 bg-amber hover:bg-gold text-white px-6 py-2.5 rounded-full font-bold text-xs transition-all duration-300 w-max shadow-warm-lg group/btn"
                >
                  <span>Explorar Drop</span>
                  <FiArrowUpRight className="text-sm group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer h-[280px] md:h-[340px] shadow-sm hover-lift img-zoom transition-all duration-300 border border-cream-dark bg-teal animate-fade-in-up stagger-2">
            <div className="w-full h-full relative">
              <img 
                src="https://images.unsplash.com/photo-1520006403909-838d6b92c22e?auto=format&fit=crop&w=1000&q=80" 
                alt="Acessórios & Couro" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-midnight-soft/90 via-midnight-soft/50 to-transparent mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-transparent pointer-events-none" />
              <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-10 transition-all z-10">
                <span className="inline-flex items-center gap-1.5 bg-teal text-teal-light border border-teal-light/30 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full w-max mb-3 shadow-sm">
                  Atelier Handcrafted
                </span>
                <h3 className="text-cream text-2xl sm:text-3xl font-black mb-2 leading-tight font-display">
                  Couros & Relojoaria<br/>
                  <span className="text-teal-light font-serif italic text-xl sm:text-2xl font-normal">Minimal Statements</span>
                </h3>
                <p className="text-cream-dark/90 text-xs sm:text-sm mb-6 max-w-xs font-light leading-relaxed">
                  Detalhes artesanais para complementar composições com autenticidade.
                </p>
                <Link 
                  to="/produtos" 
                  className="inline-flex items-center gap-2 bg-amber hover:bg-gold text-white px-6 py-2.5 rounded-full font-bold text-xs transition-all duration-300 w-max shadow-warm-lg group/btn"
                >
                  <span>Ver Acessórios</span>
                  <FiArrowUpRight className="text-sm group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanners;
