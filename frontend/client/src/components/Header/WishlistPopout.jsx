
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { FaHeart, FaTrashAlt, FaShoppingCart, FaArrowRight, FaCheck } from 'react-icons/fa';

export const WishlistPopout = ({ onClose }) => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [addedItemMap, setAddedItemMap] = useState({});

  const handleQuickAdd = (item, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: item.id,
      name: item.name,
      brand: item.brand || 'Clothes Store Atelier',
      color: item.color || 'Padrão',
      size: item.size || 'M',
      price: item.price,
      originalPrice: item.originalPrice || item.price,
      discount: item.discount || 0,
      quantity: 1,
      image: item.image,
      soldCount: 150
    });

    setAddedItemMap(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemMap(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-84 sm:w-92 bg-white rounded-3xl shadow-2xl border border-cream-dark p-5 z-50 animate-scale-reveal text-midnight-soft cursor-default">
      
      {/* Header of Popout */}
      <div className="flex items-center justify-between pb-3 border-b border-cream-warm mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center text-xs">
            <FaHeart />
          </div>
          <span className="font-display text-sm font-extrabold text-midnight-soft">
            Lista de Desejos & Favoritos
          </span>
        </div>
        <span className="text-[11px] font-bold text-amber bg-cream px-2 py-0.5 rounded-full border border-cream-dark">
          {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'itens'}
        </span>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="py-8 text-center text-xs text-sand-taupe">
          <FaHeart className="text-2xl text-cream-dark mx-auto mb-2" />
          <p className="font-bold text-midnight-soft mb-1">Nenhum item favoritado</p>
          <p className="text-[11px] font-light">Clique no ícone de coração nos produtos para salvá-los aqui.</p>
        </div>
      ) : (
        <div className="divide-y divide-cream-warm max-h-[300px] overflow-y-auto pr-1 space-y-2">
          {wishlistItems.map((item) => (
            <div key={item.id} className="pt-2 first:pt-0 flex items-center gap-3 group">
              {/* Product Thumbnail */}
              <Link 
                to={`/product/${item.id}`} 
                onClick={onClose}
                className="w-14 h-16 rounded-xl overflow-hidden bg-cream border border-cream-dark shrink-0"
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Link 
                  to={`/product/${item.id}`} 
                  onClick={onClose}
                  className="text-xs font-bold text-midnight-soft hover:text-amber transition-colors truncate block leading-snug"
                >
                  {item.name}
                </Link>
                
                <span className="text-xs font-black text-midnight-soft block mt-0.5">
                  R$ {item.price.toFixed(2)}
                </span>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => handleQuickAdd(item, e)}
                  title="Adicionar à Sacola"
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    addedItemMap[item.id]
                      ? 'bg-emerald-600 text-white'
                      : 'bg-midnight-soft hover:bg-amber text-white shadow-xs'
                  }`}
                >
                  {addedItemMap[item.id] ? <FaCheck size={10} /> : <FaShoppingCart size={10} />}
                </button>

                <button
                  type="button"
                  onClick={() => removeFromWishlist(item.id)}
                  title="Remover dos favoritos"
                  className="w-7 h-7 rounded-full bg-cream hover:bg-rose-50 text-sand-taupe hover:text-rose-600 flex items-center justify-center transition-colors border border-cream-dark cursor-pointer"
                >
                  <FaTrashAlt size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer of Popout */}
      <div className="mt-4 pt-3 border-t border-cream-warm flex items-center justify-between">
        <Link
          to="/minha-lista"
          onClick={onClose}
          className="w-full py-2.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
        >
          <span>Ver Todos os Favoritos</span>
          <FaArrowRight className="text-[10px]" />
        </Link>
      </div>

    </div>
  );
};

export default WishlistPopout;
