import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const ProductGallery = ({ images = [], discount, badge }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const handleThumbnailClick = (index) => {
    setActiveIndex(index);
    if (swiperInstance) {
      swiperInstance.slideTo(index);
    }
  };

  return (
    <div className="productGallery flex flex-col gap-4 w-full">
      {/* Main Image Showcase with Swiper */}
      <div className="img-zoom relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] bg-cream rounded-3xl overflow-hidden border border-cream-dark shadow-warm group">
        
        {/* Discount & Badge Overlays */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 pointer-events-none">
          {discount > 0 && (
            <span className="bg-amber text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              -{discount}% OFF
            </span>
          )}
          {badge && (
            <span className="bg-gold/90 text-midnight backdrop-blur-sm font-display text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
              {badge}
            </span>
          )}
        </div>

        {/* Main Swiper */}
        <Swiper
          modules={[Navigation, Pagination]}
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          navigation={{
            nextEl: '.gallery-swiper-next',
            prevEl: '.gallery-swiper-prev',
          }}
          className="w-full h-full"
        >
          {images.map((imgUrl, idx) => (
            <SwiperSlide key={idx} className="w-full h-full flex items-center justify-center">
              <img
                src={imgUrl}
                alt={`Foto ${idx + 1} do produto`}
                className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        <div className="gallery-swiper-prev absolute top-1/2 left-3 z-20 -translate-y-1/2 w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-md cursor-pointer hover:bg-midnight hover:text-white text-walnut transition-all border border-cream-dark opacity-0 group-hover:opacity-100">
          <FaChevronLeft className="text-xs" />
        </div>
        <div className="gallery-swiper-next absolute top-1/2 right-3 z-20 -translate-y-1/2 w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-md cursor-pointer hover:bg-midnight hover:text-white text-walnut transition-all border border-cream-dark opacity-0 group-hover:opacity-100">
          <FaChevronRight className="text-xs" />
        </div>
      </div>

      {/* Interactive Thumbnails List (Inspired by BR.F & ACME in Inspirations) */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
        {images.map((imgUrl, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleThumbnailClick(idx)}
            className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-cream-warm ${
              activeIndex === idx
                ? 'border-gold shadow-sm scale-102 ring-2 ring-gold/20'
                : 'border-transparent hover:border-amber opacity-70 hover:opacity-100'
            }`}
          >
            <img
              src={imgUrl}
              alt={`Miniatura ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
