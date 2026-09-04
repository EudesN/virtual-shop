
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Navigation } from 'swiper/modules';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const categories = [
  { id: 1, name: 'Tops & Camisetas', itemsCount: '113 peças', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=80' },
  { id: 2, name: 'Bottoms & Calças', itemsCount: '67 peças', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=300&q=80' },
  { id: 3, name: 'Outwear & Blazers', itemsCount: '38 peças', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=300&q=80' },
  { id: 4, name: 'Sedas & Vestidos', itemsCount: '54 peças', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&q=80' },
  { id: 5, name: 'Footwear & Calçados', itemsCount: '41 peças', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=300&q=80' },
  { id: 6, name: 'Accessories & Couro', itemsCount: '74 peças', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=300&q=80' },
  { id: 7, name: 'Knitwear & Casacos', itemsCount: '29 peças', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=300&q=80' },
  { id: 8, name: 'Atelier & Edições', itemsCount: '19 peças', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&q=80' },
];

export const HomeCatSlider = () => {
  return (
    <div className='homeCatSlider pt-6 pb-8'>
      <div className='w-[95%] max-w-[1440px] mx-auto relative group/cat'>
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber block">
              Curadoria de Estilo
            </span>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-section text-midnight tracking-tight">Compre por Categorias</h2>
              <div className="w-8 h-[2px] bg-gold rounded-full" />
            </div>
          </div>
          <Link to="/produtos" className="text-xs md:text-sm font-bold text-amber hover:text-amber-hover transition-colors flex items-center gap-1">
            <span>Ver Catálogo Completo</span>
            <span>&rarr;</span>
          </Link>
        </div>

        <Swiper
          slidesPerView={2}
          spaceBetween={16}
          breakpoints={{
            480: { slidesPerView: 3, spaceBetween: 16 },
            640: { slidesPerView: 4, spaceBetween: 18 },
            768: { slidesPerView: 5, spaceBetween: 20 },
            1024: { slidesPerView: 6, spaceBetween: 20 },
            1280: { slidesPerView: 8, spaceBetween: 20 },
          }}
          navigation={{
            nextEl: '.swiper-custom-next',
            prevEl: '.swiper-custom-prev',
          }}
          modules={[Navigation]}
          className="mySwiper !py-2"
        >
          {categories.map((cat, idx) => (
            <SwiperSlide key={cat.id}>
              <Link to="/produtos" className="block h-full">
                <div className={`item p-0 bg-cream rounded-3xl text-center flex flex-col cursor-pointer border border-cream-dark hover:border-gold shadow-warm hover:shadow-warm-lg hover-lift img-zoom transition-all duration-300 group h-48 relative overflow-hidden animate-fade-in-up stagger-${idx % 8 + 1}`}>
                  <div className="w-full h-full relative">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412]/90 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="absolute bottom-3 left-0 w-full px-2 z-10 flex flex-col items-center">
                      <h3 className='font-display text-[14px] text-cream group-hover:text-gold transition-colors leading-tight mb-0.5 truncate w-full'>
                        {cat.name}
                      </h3>
                      <span className="text-[10px] text-cream-dark font-semibold">
                        {cat.itemsCount}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-custom-prev absolute top-[58%] -left-3 md:-left-5 z-10 -translate-y-1/2 w-9 h-9 bg-cream rounded-full flex items-center justify-center shadow-warm-lg cursor-pointer hover:bg-amber hover:text-white text-walnut transition-all border border-cream-dark opacity-0 group-hover/cat:opacity-100">
          <FaChevronLeft className="text-xs" />
        </div>
        <div className="swiper-custom-next absolute top-[58%] -right-3 md:-right-5 z-10 -translate-y-1/2 w-9 h-9 bg-cream rounded-full flex items-center justify-center shadow-warm-lg cursor-pointer hover:bg-amber hover:text-white text-walnut transition-all border border-cream-dark opacity-0 group-hover/cat:opacity-100">
          <FaChevronRight className="text-xs" />
        </div>
      </div>
    </div>
  );
};

export default HomeCatSlider;