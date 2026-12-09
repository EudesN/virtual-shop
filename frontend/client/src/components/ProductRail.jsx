import { useRef } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import ProductCard from './ProductCard';
import { SectionHeader } from './ui';

/** Carrossel horizontal de produtos com scroll-snap (funciona com toque e setas). */
export default function ProductRail({ title, subtitle, to, products, aside }) {
  const ref = useRef(null);
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  if (!products.length) return null;

  return (
    <section className="container mt-20">
      <div className="flex items-end justify-between gap-4">
        <div className="flex-1">
          <SectionHeader title={title} subtitle={subtitle} to={to} />
        </div>
        {aside}
        <div className="mb-6 hidden gap-2 md:flex">
          <button onClick={() => scroll(-1)} aria-label="Anterior" className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-ink">
            <LuChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => scroll(1)} aria-label="Próximo" className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-ink">
            <LuChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:gap-6 lg:mx-0 lg:scroll-px-0 lg:px-0">
        {products.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc((100%-72px)/4)]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
