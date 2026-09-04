import { useState } from 'react';
import SidebarFilters from './SidebarFilters';
import ProductCard from '../../components/ProductCard';
import Newsletter from '../../components/Newsletter';
import Footer from '../../components/Footer';
import Pagination from '@mui/material/Pagination';
import { FaSlidersH } from 'react-icons/fa';

// Generating mock products for pagination demonstration
const mockProducts = Array.from({ length: 48 }).map((_, i) => {
  const isSale = Math.random() > 0.45;
  const oldPrice = isSale ? (Math.random() * 300 + 250).toFixed(2) : null;
  const price = isSale ? (oldPrice * 0.75).toFixed(2) : (Math.random() * 300 + 180).toFixed(2);
  
  const names = [
    'Blazer Estruturado em Lã Batida',
    'Camiseta Algodão Egípcio Minimal',
    'Calça Alfaiataria Pregas Sandstone',
    'Vestido Midi Seda Pura Ambar',
    'Sneaker Couro Nappa Branco',
    'Trench Coat Oversized Sand',
    'T-Shirt Boxy Terracotta',
    'Bota Chelsa Couro Nobuck Caramelo',
    'Óculos Acetato Tartaruga Vintage',
    'Suéter Cashmere Ivory Relaxed',
    'Bolsa Estruturada em Couro Italiano',
    'Relógio Minimalista Mostrador Ébano'
  ];

  return {
    id: i + 1,
    name: names[i % names.length] + ` ${i >= 12 ? 'Ed. ' + (Math.floor(i / 12) + 1) : ''}`,
    category: ['Camisetas', 'Calças', 'Vestidos', 'Jaquetas', 'Calçados', 'Acessórios'][Math.floor(Math.random() * 6)],
    price: parseFloat(price),
    oldPrice: oldPrice ? parseFloat(oldPrice) : null,
    discount: isSale ? 25 : 0,
    image: `https://images.unsplash.com/photo-${[
      '1521572163474-6864f9cf17ab', '1503342217505-b0a15ec3261c', '1542272604-787c3835535d',
      '1517445312882-bc9910d016b7', '1595777457583-95e059d581b8', '1566174053879-31528523f8ae',
      '1591047139829-d91aecb6caea', '1576995853123-5a10305d93c0', '1549298916-b41d501d3772',
      '1560769629-975ec94e6a86', '1511499767150-a48a237f0083', '1524805444758-089113d48a6d'
    ][i % 12]}?auto=format&fit=crop&w=600&q=80`,
    rating: (Math.random() * 0.8 + 4.2).toFixed(1),
    reviews: Math.floor(Math.random() * 400) + 15,
    badge: i === 0 ? 'Mais Desejado' : i === 1 ? 'Lançamento' : null,
    isPopular: Math.random() > 0.6
  };
});

export const ProductListing = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('mais-vendidos');
  const itemsPerPage = 12;

  const totalPages = Math.ceil(mockProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = mockProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-cream min-h-screen py-8">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        
        {/* Page Header (Breadcrumbs & Category Title inspired by Inspirations/image copy.png) */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-sand-taupe font-semibold mb-2">
            <span>Início</span>
            <span>&gt;</span>
            <span className="text-midnight">Catálogo & Coleções</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h1 className="font-display text-section text-midnight tracking-tight">
                Coleção Completa '26
              </h1>
              <p className="text-xs text-sand-taupe mt-1 font-light">
                Explore a curadoria de silhuetas contemporâneas e tecidos selecionados.
              </p>
            </div>
            <span className="text-xs text-sand-taupe font-semibold">
              Mostrando <b className="text-midnight">{startIndex + 1} - {Math.min(startIndex + itemsPerPage, mockProducts.length)}</b> de {mockProducts.length} itens
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-[270px] shrink-0">
            <SidebarFilters />
          </aside>

          {/* Main Content (Products Grid & Sort) */}
          <main className="flex-1">
            
            {/* Top Toolbar */}
            <div className="bg-white p-4 rounded-3xl border border-cream-dark shadow-warm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              {/* Left: Found products counter */}
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber" />
                <span className="text-xs font-bold text-midnight">
                  <b className="text-amber">{mockProducts.length}</b> peças disponíveis
                </span>
              </div>
              
              {/* Right: Sort dropdown */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-xs font-bold text-sand-taupe uppercase tracking-wider whitespace-nowrap">Ordenar por:</span>
                <select 
                  className="w-full sm:w-[200px] text-xs border border-cream-dark rounded-full focus:ring-2 focus:ring-gold/30 focus:border-gold py-2 px-3.5 bg-cream text-midnight font-bold cursor-pointer outline-none transition-all"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="mais-vendidos">Mais Populares</option>
                  <option value="lancamentos">Lançamentos Recentes</option>
                  <option value="menor-preco">Menor Preço</option>
                  <option value="maior-preco">Maior Preço</option>
                  <option value="melhor-avaliacao">Melhor Avaliação</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-6">
              {currentProducts.map((product, index) => (
                <div key={product.id} className={`animate-fade-in-up stagger-${(index % 8) + 1}`}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Basic Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-cream-dark shadow-warm">
                <span className="text-xs font-semibold text-sand-taupe">
                  Página <b className="text-midnight">{currentPage}</b> de <b className="text-midnight">{totalPages}</b>
                </span>

                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  shape="rounded"
                  size="medium"
                  showFirstButton
                  showLastButton
                  sx={{
                    '& .MuiPaginationItem-root': {
                      fontWeight: 'bold',
                      fontSize: '12px',
                      borderRadius: '9999px',
                      color: 'var(--color-midnight, #1A1412)',
                      '&.Mui-selected': {
                        backgroundColor: 'var(--color-midnight-soft, #2C2523) !important',
                        color: 'var(--color-cream, #F7F3EE) !important',
                      },
                      '&:hover': {
                        backgroundColor: 'var(--color-cream-warm, #F3EFEA)',
                        color: 'var(--color-amber, #BB6C43)',
                      },
                    },
                  }}
                />

                <span className="text-xs text-sand-taupe">
                  {currentProducts.length} itens nesta página
                </span>
              </div>
            )}
            
          </main>
        </div>

        {/* Bottom Newsletter & Footer */}
        <div className="mt-12">
          <Newsletter />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductListing;

