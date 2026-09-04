import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FaShoppingCart, FaStar, FaRegHeart, FaHeart, FaEye, FaCheck } from 'react-icons/fa';

export const ProductCard = ({ product }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();
  const isFav = isWishlisted(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      brand: 'Clothes Store Atelier',
      color: 'Padrão',
      size: 'M',
      price: product.price,
      originalPrice: product.oldPrice || product.price,
      discount: product.discount || 0,
      quantity: 1,
      image: product.image,
      soldCount: 140
    });

    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="productCard bg-white rounded-3xl p-3.5 hover-lift shadow-warm border border-cream-dark group relative flex flex-col justify-between h-full transition-all duration-300">
      {/* Top Media & Badges */}
      <div className="img-zoom relative overflow-hidden rounded-2xl mb-3 aspect-[3/4] bg-cream border border-cream-dark/50 shadow-inner">
        <Link to={`/product/${product.id}`} className="block w-full h-full relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/30 to-transparent opacity-60"></div>
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1.5 z-10 pointer-events-none">
          {product.discount > 0 && (
            <span className="bg-amber text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs whitespace-nowrap inline-flex items-center tracking-wide -rotate-2">
              -{product.discount}%
            </span>
          )}
          {product.badge && (
            <span className="bg-gold/90 text-midnight font-display text-[10px] font-bold backdrop-blur-sm px-2 py-0.5 rounded-full shadow-xs whitespace-nowrap inline-flex items-center">
              {product.badge}
            </span>
          )}
        </div>

        {/* Floating Quick Actions */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 z-20">
          <button
            onClick={handleToggleFavorite}
            title={isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            className="w-8 h-8 rounded-full bg-cream/80 backdrop-blur-sm text-walnut hover:text-rose-500 hover:shadow-gold flex items-center justify-center shadow-md transition-all cursor-pointer border border-cream-dark/60"
          >
            {isFav ? <FaHeart className="text-rose-500 text-xs shadow-gold" /> : <FaRegHeart className="text-xs" />}
          </button>

          <button 
            title="Visualização Rápida"
            className="w-8 h-8 rounded-full bg-cream/80 backdrop-blur-sm text-walnut hover:text-amber flex items-center justify-center shadow-md transition-all cursor-pointer border border-cream-dark/60 hover:shadow-warm"
          >
            <FaEye className="text-xs" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="info flex flex-col flex-1 justify-between px-1">
        <div>
          <span className="text-[10px] font-sans uppercase tracking-wider text-sand-taupe block mb-1">
            {product.category || 'Atelier'}
          </span>
          <h4 className="font-display text-sm font-semibold text-midnight tracking-tight mb-1.5 hover:text-amber transition-colors line-clamp-1">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h4>
          
          <div className="flex items-center gap-1 mb-2.5">
            <div className="flex items-center text-gold">
              {[...Array(5)].map((_, index) => (
                <FaStar 
                  key={index} 
                  className={`text-[10px] ${index < Math.floor(product.rating) ? 'text-gold fill-current' : 'text-cream-dark'}`} 
                />
              ))}
            </div>
            <span className="text-[11px] text-sand-taupe font-semibold ml-1">
              ({product.reviews})
            </span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between pt-2.5 border-t border-cream-dark mt-1">
          <div className="price flex flex-col">
            {typeof product?.oldPrice === 'number' && (
              <span className="text-[11px] text-sand-taupe line-through font-light">
                R$ {product.oldPrice.toFixed(2)}
              </span>
            )}
            <span className="font-display text-lg font-bold text-midnight leading-tight">
              R$ {typeof product?.price === 'number' ? product.price.toFixed(2) : '0.00'}
            </span>
          </div>

          <button 
            type="button"
            onClick={handleQuickAdd}
            title="Adicionar à Sacola"
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-xs transition-all duration-300 active:scale-95 cursor-pointer border ${
              justAdded 
                ? 'bg-teal border-teal-light text-cream' 
                : 'bg-midnight-soft hover:bg-amber text-white border-transparent'
            }`}
          >
            {justAdded ? <FaCheck className="text-xs" /> : <FaShoppingCart className="text-xs" />}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;



