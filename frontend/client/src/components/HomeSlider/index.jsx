
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const heroSlides = [
  {
    id: 1,
    collectionTag: 'PRIMAVERA-VERÃO 2026',
    title: 'Clothes Store',
    scriptSub: "Nova Coleção '26",
    description: 'City Silhouettes é um estudo de proporção, textura e movimento. Inspirada na arquitetura contemporânea e no estilo minimalista, esta coleção explora cortes fluidos e sofisticação atemporal.',
    ctaText: 'Explorar Coleção',
    ctaLink: '/produtos',
    modelImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=80',
    featuredProduct: {
      name: 'BLAZER COM CINTO',
      price: 'R$ 1.890',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80'
    }
  },
  {
    id: 2,
    collectionTag: 'EDIÇÃO OUTONO 2026',
    title: 'Elegância',
    scriptSub: "Linha Luxo Minimal",
    description: 'Cashmere refinado, alfaiataria desconstruída e tons terrosos desenvolvidos para transcender estações com sofisticação natural e conforto nobre.',
    ctaText: 'Ver Peças em Destaque',
    ctaLink: '/produtos',
    modelImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
    featuredProduct: {
      name: 'SUÉTER CASHMERE IVORY',
      price: 'R$ 1.450',
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80'
    }
  },
  {
    id: 3,
    collectionTag: 'CALÇADOS ARTESANAIS',
    title: 'Atelier',
    scriptSub: "Série em Couro Nobre",
    description: 'Couro italiano legítimo e silhuetas contemporâneas que unem conforto excepcional e design escultural atemporal.',
    ctaText: 'Descobrir Calçados',
    ctaLink: '/produtos',
    modelImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80',
    featuredProduct: {
      name: 'BOTA EM COURO MINIMALISTA',
      price: 'R$ 1.280',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80'
    }
  }
];

export const HomeSlider = () => {
  return (
    <div className="w-full pt-4 pb-6 overflow-hidden bg-cream">
      <div className="w-[95%] max-w-[1440px] mx-auto relative group">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect={'fade'}
          fadeEffect={{ crossFade: true }}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            bulletActiveClass: '!bg-gold !w-7 !rounded-full transition-all duration-300',
          }}
          navigation={{
            nextEl: '.hero-swiper-next',
            prevEl: '.hero-swiper-prev',
          }}
          className="rounded-3xl overflow-hidden shadow-warm-xl"
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full min-h-[520px] lg:min-h-[580px] bg-midnight text-cream flex flex-col justify-between overflow-hidden rounded-3xl border border-cream-dark">
                
                {/* Full-bleed Hero Photography spanning 100% of the banner */}
                <img
                  src={slide.modelImage}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover object-center lg:object-[center_20%] filter brightness-90"
                />

                {/* Atmospheric Editorial Gradients for rich readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-midnight/80 sm:via-midnight/70 lg:via-midnight/55 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-midnight/30 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-l from-amber/10 via-transparent to-transparent mix-blend-overlay pointer-events-none" />

                {/* Content Overlay */}
                <div className="relative z-10 p-8 sm:p-12 lg:p-14 flex flex-col justify-between flex-1">
                  
                  {/* Top: Collection Title */}
                  <div className="relative mb-6 max-w-2xl">
                    <h1 
                      className="font-display text-hero font-black tracking-tight text-cream leading-none animate-fade-in-up stagger-2 drop-shadow-md"
                      style={{ textShadow: '0 2px 40px rgba(201,169,110,0.2)' }}
                    >
                      {slide.title}
                    </h1>
                    <span className="block font-serif italic text-2xl sm:text-4xl lg:text-5xl text-gold tracking-wide -mt-2 sm:-mt-4 ml-3 animate-fade-in-up stagger-3 drop-shadow">
                      {slide.scriptSub}
                    </span>
                  </div>

                  {/* Middle: Description & Featured Floating Product */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 my-4">
                    <div className="max-w-lg">
                      <span className="text-[11px] font-bold uppercase tracking-[0.3em] font-sans text-gold block mb-2 animate-fade-in-up stagger-1">
                        {slide.collectionTag}
                      </span>
                      <p className="text-xs sm:text-sm text-sand-stone leading-relaxed font-light animate-fade-in-up stagger-4 drop-shadow-sm">
                        {slide.description}
                      </p>
                      
                      <Link
                        to={slide.ctaLink}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-amber hover:bg-gold px-7 py-3.5 rounded-full mt-5 transition-all duration-500 hover:scale-105 hover:shadow-gold shadow-warm-lg group/link animate-fade-in-up stagger-5"
                      >
                        <span>{slide.ctaText}</span>
                        <FiArrowUpRight className="text-base group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>

                    {/* Floating Product Card */}
                    <div className="glass-dark p-3 rounded-2xl flex flex-col items-start gap-2 max-w-[175px] border border-white/20 hover:border-gold/60 transition-all group/card hover-lift animate-fade-in-up stagger-6 backdrop-blur-md">
                      <div className="w-full h-28 rounded-xl overflow-hidden bg-midnight-soft/60">
                        <img 
                          src={slide.featuredProduct.image} 
                          alt={slide.featuredProduct.name} 
                          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="w-full">
                        <span className="text-[9px] uppercase tracking-wider font-bold font-sans text-sand block truncate">
                          {slide.featuredProduct.name}
                        </span>
                        <span className="text-[11px] font-extrabold text-gold">
                          {slide.featuredProduct.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Subtle Brand Footnote */}
                  <div className="pt-4 border-t border-white/15 flex items-center justify-between text-[11px] text-sand-taupe animate-fade-in-up stagger-6">
                    <span>Clothes Store &copy; 2026</span>
                    <span className="hidden sm:inline">Design Inspired by Studio Philosophy</span>
                  </div>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows */}
        <div className="hero-swiper-prev absolute top-1/2 left-6 z-20 -translate-y-1/2 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 cursor-pointer hover:bg-amber transition-all opacity-0 group-hover:opacity-100">
          <FaChevronLeft className="text-xs" />
        </div>
        <div className="hero-swiper-next absolute top-1/2 right-6 z-20 -translate-y-1/2 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 cursor-pointer hover:bg-amber transition-all opacity-0 group-hover:opacity-100">
          <FaChevronRight className="text-xs" />
        </div>
      </div>
    </div>
  );
};

export default HomeSlider;