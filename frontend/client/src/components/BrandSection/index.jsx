
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaAward, FaShieldAlt } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

const brands = [
  {
    id: 1,
    name: 'Clothes Store Atelier',
    tagline: 'Modern Tailoring & Silhouettes',
    category: 'Alta Alfaiataria & Lã',
    discount: 'Coleção Exclusiva',
    banner: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    name: 'Aesthete Minimal',
    tagline: 'Pure Cotton & Linen Essentials',
    category: 'Algodão Nobre & Linho',
    discount: "Drop '26",
    banner: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    name: "Sandstone Leather",
    tagline: 'Artisanal Italian Heritage',
    category: 'Couro Bovino & Acessórios',
    discount: 'Feito à Mão',
    banner: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    name: 'Maison Silk',
    tagline: 'Fluid Draping & Evening Wear',
    category: 'Seda Pura & Vestidos',
    discount: 'Alta Costura',
    banner: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    name: 'BR.Footwear',
    tagline: 'Architectural Footwear Line',
    category: 'Sneakers & Botas Minimalistas',
    discount: 'Edição Numerada',
    banner: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    name: 'Knit Studio',
    tagline: 'Organic Wool & Cashmere Edit',
    category: 'Tricôs & Malharia Fina',
    discount: "Inverno '26",
    banner: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=600&q=80'
  }
];

export const BrandSection = () => {
  return (
    <section className="brandSection py-12 bg-warm-radial">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-cream-dark gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-cream text-amber border border-amber/20 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                <FaAward className="text-xs" /> Curadoria Oficial
              </span>
              <span className="text-[11px] text-sand-taupe font-semibold flex items-center gap-1">
                <FaShieldAlt className="text-xs text-teal" /> 100% Originais
              </span>
            </div>
            <h2 className="font-display text-section text-midnight tracking-tight">
              Ateliês & Casas Parceiras
            </h2>
            <p className="text-xs md:text-sm text-sand-taupe mt-1 max-w-xl font-light">
              Marcas autorais e ateliês selecionados por seu compromisso com matérias-primas nobres e cortes impecáveis.
            </p>
          </div>

          <Link
            to="/produtos"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber hover:text-amber-hover transition-colors"
          >
            <span>Ver Todos os Ateliês</span>
            <FiArrowUpRight className="text-sm" />
          </Link>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {brands.map((brand, idx) => (
            <Link
              key={brand.id}
              to="/produtos"
              className={`group relative bg-cream rounded-3xl overflow-hidden border border-cream-dark shadow-warm hover:shadow-warm-xl hover-lift transition-all duration-500 flex flex-col justify-between animate-fade-in-up stagger-${idx % 6 + 1}`}
            >
              {/* Banner Image */}
              <div className="relative h-48 overflow-hidden bg-midnight-soft">
                <img
                  src={brand.banner}
                  alt={brand.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 filter brightness-[0.80]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-soft/90 via-midnight-soft/30 to-transparent pointer-events-none" />
                
                {/* Discount Tag */}
                <span className="absolute top-3 right-3 bg-amber text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md z-10">
                  {brand.discount}
                </span>

                {/* Brand Overlay Title */}
                <div className="absolute bottom-3 left-4 right-4 text-white z-10">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-sand block mb-0.5">
                    {brand.category}
                  </span>
                  <h3 className="font-display text-xl font-black tracking-tight">{brand.name}</h3>
                </div>
              </div>

              {/* Brand Footer Info */}
              <div className="p-4 flex items-center justify-between bg-cream border-t border-cream-dark">
                <p className="text-[11px] text-sand-taupe font-medium italic">
                  "{brand.tagline}"
                </p>
                <span className="text-[11px] font-bold text-midnight group-hover:text-amber flex items-center gap-1 transition-colors">
                  Conhecer &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Certified Partners Trust Strip */}
        <div className="bg-cream rounded-3xl p-5 md:p-6 border border-cream-dark shadow-warm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="w-11 h-11 rounded-2xl bg-cream-warm text-teal flex items-center justify-center text-lg shrink-0 border border-cream-dark">
              <FaCheckCircle />
            </div>
            <div>
              <h4 className="text-xs md:text-sm font-bold text-midnight font-display">Garantia de Procedência & Curadoria</h4>
              <p className="text-[11px] text-sand-taupe mt-0.5 font-medium">Todas as coleções acompanham certificado de autenticidade e nota fiscal eletrônica.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sand-taupe font-extrabold text-xs tracking-widest uppercase opacity-80">
            <span>CLOTHES STORE</span>
            <span>MAISON</span>
            <span>ATELIER '26</span>
            <span>STUDIO</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
