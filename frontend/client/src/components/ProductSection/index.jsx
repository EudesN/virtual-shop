import { useState, useMemo } from 'react';
import ProductCard from '../ProductCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { FaChevronLeft, FaChevronRight, FaAngleRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const allProducts = [
  // Tops & Camisetas
  {
    id: 1,
    name: 'Camiseta Algodão Egípcio Minimalista',
    category: 'Camisetas',
    price: 149.90,
    oldPrice: 199.90,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 428,
    badge: 'Mais Vendido',
    isPopular: true
  },
  {
    id: 2,
    name: 'T-Shirt Oversized Terracotta Boxy Fit',
    category: 'Camisetas',
    price: 179.90,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviews: 195,
    badge: 'Drop Exclusivo',
    isPopular: true
  },
  // Bottoms & Calças
  {
    id: 3,
    name: 'Calça Alfaiataria Pregas Sandstone',
    category: 'Calças',
    price: 349.90,
    oldPrice: 429.90,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 210,
    badge: 'Atelier',
    isPopular: true
  },
  {
    id: 4,
    name: 'Calça Ampla Linho Puro Natural',
    category: 'Calças',
    price: 389.90,
    oldPrice: 460.00,
    discount: 15,
    image: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    reviews: 87,
    badge: 'Novo',
    isPopular: true
  },
  // Sedas & Vestidos
  {
    id: 5,
    name: 'Vestido Slip Dress Seda Pura Ambar',
    category: 'Vestidos',
    price: 520.00,
    oldPrice: 650.00,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    reviews: 142,
    badge: 'Tendência',
    isPopular: true
  },
  {
    id: 6,
    name: 'Vestido Midi Estruturado Ivory',
    category: 'Vestidos',
    price: 489.90,
    oldPrice: 580.00,
    discount: 15,
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 98,
    badge: 'Exclusivo',
    isPopular: true
  },
  // Outwear & Blazers
  {
    id: 7,
    name: 'Blazer Estruturado em Lã Batida Walnut',
    category: 'Jaquetas',
    price: 790.00,
    oldPrice: 990.00,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    reviews: 312,
    badge: 'Destaque Lookbook',
    isPopular: true
  },
  {
    id: 8,
    name: 'Casaco Trench Coat Oversized Sand',
    category: 'Jaquetas',
    price: 850.00,
    oldPrice: 1100.00,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviews: 164,
    badge: 'Clássico',
    isPopular: true
  },
  // Calçados
  {
    id: 9,
    name: 'Sneaker Minimalista Couro Nappa Branco',
    category: 'Calçados',
    price: 489.90,
    oldPrice: 589.90,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 580,
    badge: 'Atelier',
    isPopular: true
  },
  {
    id: 10,
    name: 'Bota Chelsa Couro Nobuck Caramelo',
    category: 'Calçados',
    price: 590.00,
    oldPrice: 720.00,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 245,
    badge: 'Artesanal',
    isPopular: true
  },
  // Acessórios
  {
    id: 11,
    name: 'Óculos Acetato Tartaruga Vintage UV400',
    category: 'Acessórios',
    price: 260.00,
    oldPrice: 340.00,
    discount: 23,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviews: 178,
    badge: 'Design Exclusivo',
    isPopular: true
  },
  {
    id: 12,
    name: 'Relógio Minimalista Mostrador Ébano',
    category: 'Acessórios',
    price: 890.00,
    oldPrice: 1150.00,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    reviews: 92,
    badge: 'Edição Numerada',
    isPopular: true
  }
];

const categoryTabs = [
  'Todos',
  'Camisetas',
  'Calças',
  'Vestidos',
  'Jaquetas',
  'Calçados',
  'Acessórios'
];

export const ProductSection = ({ title = 'Produtos em Destaque', subtitle, showCategories = true }) => {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProducts = useMemo(() => {
    if (!showCategories || activeCategory === 'Todos') {
      return allProducts;
    }
    return allProducts.filter((p) => p.category === activeCategory);
  }, [activeCategory, showCategories]);

  const sanitizedId = title
    ? title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()
    : 'featured';

  return (
    <section className="productSection py-8 bg-cream">
      <div className="w-[95%] max-w-[1440px] mx-auto relative">
        {/* Header with Title and Category Tabs */}
        <div className="flex flex-col gap-4 mb-6 pb-4 border-b border-cream-dark">
          
          {/* Top Row: Section Title & "Ver Coleção" Link */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-amber rounded-full shrink-0" />
              <div>
                <h2 className="font-display text-section text-midnight tracking-tight flex items-center gap-2">
                  {title}
                </h2>
                {subtitle && <p className="font-serif italic text-sand-taupe text-xs md:text-sm mt-0.5">{subtitle}</p>}
              </div>
            </div>

            {/* View All Button */}
            <Link
              to="/produtos"
              className="inline-flex items-center gap-1.5 text-amber hover:text-amber-hover font-bold text-xs md:text-sm transition-colors group shrink-0 whitespace-nowrap"
            >
              <span>Ver Coleção</span>
              <FaAngleRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Category Tabs Division with full breathing room */}
          {showCategories && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar">
              {categoryTabs.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 text-xs font-bold transition-all duration-300 whitespace-nowrap cursor-pointer shrink-0 rounded-full ${
                    activeCategory === cat
                      ? 'bg-midnight text-cream shadow-sm'
                      : 'bg-cream-warm/70 text-sand-taupe hover:text-midnight hover:bg-cream-warm border border-cream-dark/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Carousel of Products */}
        <div className="relative group/carousel">
          <Swiper
            key={activeCategory}
            slidesPerView={1}
            spaceBetween={16}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            navigation={{
              nextEl: `.swiper-product-next-${sanitizedId}`,
              prevEl: `.swiper-product-prev-${sanitizedId}`,
            }}
            modules={[Navigation]}
            className="productSwiper !py-2"
          >
            {filteredProducts.map((product, idx) => (
              <SwiperSlide key={product.id} className={`h-auto animate-fade-in-up stagger-${(idx % 4) + 1}`}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Controls */}
          <div
            className={`swiper-product-prev-${sanitizedId} absolute top-1/2 -left-3 md:-left-5 z-20 -translate-y-1/2 w-9 h-9 bg-cream rounded-full flex items-center justify-center shadow-warm-lg cursor-pointer hover:bg-amber hover:text-white text-walnut transition-all duration-300 border border-cream-dark opacity-0 group-hover/carousel:opacity-100`}
          >
            <FaChevronLeft className="text-xs" />
          </div>
          <div
            className={`swiper-product-next-${sanitizedId} absolute top-1/2 -right-3 md:-right-5 z-20 -translate-y-1/2 w-9 h-9 bg-cream rounded-full flex items-center justify-center shadow-warm-lg cursor-pointer hover:bg-amber hover:text-white text-walnut transition-all duration-300 border border-cream-dark opacity-0 group-hover/carousel:opacity-100`}
          >
            <FaChevronRight className="text-xs" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
