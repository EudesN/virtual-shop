import { useState } from 'react';
import { Slider } from '@mui/material';
import { FaStar, FaCheck, FaSlidersH, FaChevronRight } from 'react-icons/fa';

export const SidebarFilters = () => {
  const [priceRange, setPriceRange] = useState([120, 850]);
  const [selectedColors, setSelectedColors] = useState(['#111827', '#CCB499']);
  const [selectedSizes, setSelectedSizes] = useState(['M', 'G']);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  
  const handlePriceChange = (event, newValue) => {
    setPriceRange(newValue);
  };

  const toggleColor = (hex) => {
    if (selectedColors.includes(hex)) {
      setSelectedColors(selectedColors.filter(c => c !== hex));
    } else {
      setSelectedColors([...selectedColors, hex]);
    }
  };

  const toggleSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const colorSwatches = [
    { name: 'Preto Intenso', hex: '#111827' },
    { name: 'Branco Puro', hex: '#ffffff', border: true },
    { name: 'Amber Terracota', hex: '#BB6C43' },
    { name: 'Areia Sand', hex: '#CCB499' },
    { name: 'Azul Petróleo', hex: '#304C53' },
    { name: 'Aquamarine', hex: '#AFE0E7' },
    { name: 'Taupe Mocha', hex: '#997E67' },
    { name: 'Verde Oliva', hex: '#4A5B45' },
    { name: 'Vinho Tinto', hex: '#5A2F25' },
    { name: 'Cinza Mescla', hex: '#9CA3AF' }
  ];

  const sizeList = ['PP', 'P', 'M', 'G', 'GG', 'XG', '38', '40', '42', '44'];

  const categories = [
    { name: 'Tops & Camisetas', count: 113 },
    { name: 'Bottoms & Calças', count: 67 },
    { name: 'Sedas & Vestidos', count: 54 },
    { name: 'Outwear & Blazers', count: 38 },
    { name: 'Footwear & Calçados', count: 41 },
    { name: 'Accessories & Couro', count: 74 },
  ];

  const dressStyles = [
    { name: 'Casual Chic', count: 82 },
    { name: 'Alfaiataria Formal', count: 45 },
    { name: 'Resort & Verão', count: 34 },
    { name: 'Evening & Gala', count: 26 },
  ];

  return (
    <div className="w-full bg-white p-6 rounded-3xl border border-cream-dark shadow-warm space-y-7">
      
      {/* Header Filter Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-cream-warm">
        <h3 className="text-base font-extrabold text-midnight tracking-tight flex items-center gap-2 font-display">
          <span>Filtros</span>
        </h3>
        <FaSlidersH className="text-sand-taupe text-sm" />
      </div>

      {/* Categories Accordion/List (SHOP.CO style) */}
      <div>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`w-full flex items-center justify-between py-2 px-2.5 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.name
                  ? 'bg-cream text-amber font-bold'
                  : 'text-walnut-light hover:text-midnight hover:bg-cream'
              }`}
            >
              <span>{cat.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-sand-taupe">({cat.count})</span>
                <FaChevronRight className="text-[9px] text-sand-stone" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="pt-4 border-t border-cream-warm">
        <h4 className="font-display text-sm font-extrabold text-midnight uppercase tracking-wider mb-4">
          Faixa de Preço
        </h4>
        <div className="px-2">
          <Slider
            value={priceRange}
            onChange={handlePriceChange}
            valueLabelDisplay="auto"
            min={50}
            max={1500}
            sx={{
              color: '#1A1412',
              '& .MuiSlider-thumb': {
                backgroundColor: '#C9A96E',
                '&:hover, &.Mui-focusVisible': {
                  boxShadow: '0px 0px 0px 8px rgba(201, 169, 110, 0.16)',
                },
              },
              '& .MuiSlider-track': {
                backgroundColor: '#1A1412',
              },
              '& .MuiSlider-rail': {
                backgroundColor: 'var(--color-cream-dark, #EAE5DF)',
              }
            }}
          />
          <div className="flex items-center justify-between text-xs font-semibold text-walnut-light mt-2 bg-cream p-2.5 rounded-xl border border-cream-dark">
            <span>Min: <b className="text-midnight">R$ {priceRange[0]}</b></span>
            <span>Max: <b className="text-midnight">R$ {priceRange[1]}</b></span>
          </div>
        </div>
      </div>

      {/* Color Swatch Circles (SHOP.CO style) */}
      <div className="pt-4 border-t border-cream-warm">
        <h4 className="font-display text-sm font-extrabold text-midnight uppercase tracking-wider mb-3">
          Cores
        </h4>
        <div className="grid grid-cols-5 gap-2.5">
          {colorSwatches.map((c) => {
            const isSelected = selectedColors.includes(c.hex);
            return (
              <button
                type="button"
                key={c.hex}
                onClick={() => toggleColor(c.hex)}
                title={c.name}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer relative shadow-xs ${
                  c.border ? 'border border-sand-stone' : ''
                } ${isSelected ? 'ring-2 ring-offset-2 ring-midnight scale-110' : 'hover:scale-110'}`}
                style={{ backgroundColor: c.hex }}
              >
                {isSelected && (
                  <FaCheck className={`text-[10px] ${c.hex === '#ffffff' || c.hex === '#AFE0E7' ? 'text-midnight' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Pills (SHOP.CO style) */}
      <div className="pt-4 border-t border-cream-warm">
        <h4 className="font-display text-sm font-extrabold text-midnight uppercase tracking-wider mb-3">
          Tamanhos
        </h4>
        <div className="flex flex-wrap gap-2">
          {sizeList.map((size) => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                type="button"
                key={size}
                onClick={() => toggleSize(size)}
                className={`py-2 px-3.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-midnight text-cream shadow-warm'
                    : 'bg-cream text-walnut-light hover:bg-cream-dark hover:text-midnight border border-cream-dark'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dress Styles */}
      <div className="pt-4 border-t border-cream-warm">
        <h4 className="font-display text-sm font-extrabold text-midnight uppercase tracking-wider mb-3">
          Estilo & Ocasião
        </h4>
        <div className="space-y-1">
          {dressStyles.map((style) => (
            <div
              key={style.name}
              className="w-full flex items-center justify-between py-1.5 px-2 text-xs text-walnut-light hover:text-midnight cursor-pointer"
            >
              <span>{style.name}</span>
              <FaChevronRight className="text-[8px] text-sand-stone" />
            </div>
          ))}
        </div>
      </div>

      {/* Apply Filter Button */}
      <div className="pt-3">
        <button
          type="button"
          className="w-full py-3 bg-midnight hover:bg-amber text-white text-xs font-bold rounded-full transition-all duration-200 shadow-warm active:scale-98 cursor-pointer"
        >
          Aplicar Filtros
        </button>
      </div>

    </div>
  );
};

export default SidebarFilters;

