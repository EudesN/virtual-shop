
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FaMinus, FaPlus, FaTrashAlt, FaCheck, FaFire, FaShoppingCart } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

export const CartPopout = ({ onClose }) => {
  const {
    cartItems,
    selectedItems,
    subtotal,
    totalDiscount,
    finalTotal,
    allSelected,
    selectAllItems,
    toggleItemSelect,
    updateQuantity,
    removeFromCart
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cartPopout absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-3xl p-6 shadow-2xl border border-cream-dark z-50 animate-scale-reveal text-center">
        <div className="w-14 h-14 rounded-full bg-cream text-sand-taupe flex items-center justify-center mx-auto mb-3 border border-cream-dark">
          <FaShoppingCart className="text-xl" />
        </div>
        <h4 className="font-display text-base font-bold text-midnight-soft mb-1">Sua Sacola está vazia</h4>
        <p className="text-xs text-sand-taupe font-light mb-4">Adicione itens exclusivos da coleção para visualizar o resumo.</p>
        <Link
          to="/produtos"
          onClick={onClose}
          className="inline-block w-full py-2.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors shadow-warm"
        >
          Explorar Produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="cartPopout absolute right-0 top-full mt-2 w-[340px] sm:w-[410px] bg-white rounded-3xl shadow-2xl border border-cream-dark z-50 overflow-hidden flex flex-col max-h-[580px] animate-scale-reveal">
      
      {/* Popout Header: Count & Select All button */}
      <div className="p-4 bg-cream border-b border-cream-dark flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-extrabold text-midnight-soft">
            Minha Sacola
          </span>
          <span className="text-[10px] font-bold text-amber bg-amber/10 px-2 py-0.5 rounded-full">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'}
          </span>
        </div>

        {/* Button to Select/Deselect all items */}
        <button
          type="button"
          onClick={() => selectAllItems(!allSelected)}
          className="text-[11px] font-bold text-amber hover:text-midnight-soft flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border transition-all ${allSelected ? 'bg-midnight-soft border-midnight-soft text-white' : 'border-sand-stone bg-white'}`}>
            {allSelected && <FaCheck className="text-[8px]" />}
          </div>
          <span>{allSelected ? 'Desmarcar Todos' : 'Selecionar Todos'}</span>
        </button>
      </div>

      {/* Popout Items Scrollable List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-cream-warm max-h-[320px]">
        {cartItems.map((item) => (
          <div key={`${item.id}-${item.color}-${item.size}`} className="pt-3 first:pt-0 flex items-start gap-3 group">
            
            {/* Checkbox for selecting this specific item */}
            <button
              type="button"
              onClick={() => toggleItemSelect(item.id, item.color, item.size)}
              className={`mt-3 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-all cursor-pointer ${
                item.selected 
                  ? 'bg-midnight-soft border-midnight-soft text-white shadow-xs' 
                  : 'border-sand-stone bg-white hover:border-midnight-soft'
              }`}
              title={item.selected ? "Desmarcar este item" : "Marcar este item para compra"}
            >
              {item.selected && <FaCheck className="text-[9px]" />}
            </button>

            {/* Product Thumbnail */}
            <div className="w-16 h-20 rounded-2xl overflow-hidden bg-[#F5F3EF] border border-cream-dark shrink-0 img-zoom">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>

            {/* Product Details & Controls */}
            <div className="flex-1 min-w-0">
              
              {/* Product Title in Bold */}
              <h5 className="text-xs font-bold text-midnight-soft truncate leading-tight">
                {item.name}
              </h5>

              {/* Color & Size Info right below title */}
              <div className="flex items-center gap-2 text-[11px] text-walnut-light font-semibold mt-0.5">
                <span className="bg-cream px-1.5 py-0.5 rounded border border-cream-dark">
                  Cor: <b className="text-midnight-soft">{item.color}</b>
                </span>
                <span className="bg-cream px-1.5 py-0.5 rounded border border-cream-dark">
                  Tam: <b className="text-midnight-soft">{item.size}</b>
                </span>
              </div>

              {/* Sold Count Badge */}
              <div className="flex items-center gap-1 text-[10px] text-amber font-bold mt-1">
                <FaFire className="text-[9px]" />
                <span>{item.soldCount} unidades vendidas</span>
              </div>

              {/* Quantity Controls & Price Display */}
              <div className="flex items-center justify-between mt-2 pt-1 border-t border-cream-warm">
                
                {/* Quantity - + */}
                <div className="flex items-center gap-1.5 bg-cream border border-cream-dark rounded-full px-2 py-0.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.color, item.size, -1)}
                    disabled={item.quantity <= 1}
                    className="text-sand-taupe hover:text-midnight-soft disabled:opacity-30 cursor-pointer p-0.5"
                  >
                    <FaMinus className="text-[8px]" />
                  </button>
                  <span className="text-xs font-black text-midnight-soft px-1">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.color, item.size, 1)}
                    className="text-sand-taupe hover:text-midnight-soft cursor-pointer p-0.5"
                  >
                    <FaPlus className="text-[8px]" />
                  </button>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1.5 text-right">
                  {item.originalPrice > item.price && (
                    <span className="text-[10px] text-sand-taupe line-through">
                      R$ {(item.originalPrice * item.quantity).toFixed(2)}
                    </span>
                  )}
                  <span className="text-xs font-black text-midnight-soft">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>

                {/* Trash delete button */}
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id, item.color, item.size)}
                  className="text-sand-taupe hover:text-rose-600 transition-colors p-1 cursor-pointer"
                  title="Remover item"
                >
                  <FaTrashAlt size={11} />
                </button>

              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Popout Footer: Totals & Button */}
      <div className="p-4 bg-cream border-t border-cream-dark space-y-2">
        
        {/* Subtotal */}
        <div className="flex items-center justify-between text-xs text-walnut-light">
          <span>Subtotal ({selectedItems.length} selecionados):</span>
          <span className="font-bold text-midnight-soft">R$ {subtotal.toFixed(2)}</span>
        </div>

        {/* Desconto aplicado */}
        {totalDiscount > 0 && (
          <div className="flex items-center justify-between text-xs text-amber font-semibold">
            <span>Desconto Aplicado:</span>
            <span>- R$ {totalDiscount.toFixed(2)}</span>
          </div>
        )}

        {/* Preço Final com Desconto */}
        <div className="flex items-center justify-between text-sm font-extrabold text-midnight-soft pt-1.5 border-t border-cream-dark">
          <span>Total Final:</span>
          <span className="text-base text-midnight-soft font-black">R$ {finalTotal.toFixed(2)}</span>
        </div>

        {/* Button to View Cart / Order Summary */}
        <div className="pt-2">
          <Link
            to="/carrinho"
            onClick={onClose}
            className="w-full py-3 bg-midnight-soft hover:bg-amber text-white font-extrabold text-xs uppercase tracking-wider rounded-full transition-all duration-300 shadow-warm flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
          >
            <span>Ver Carrinho & Resumo</span>
            <FiArrowRight className="text-sm" />
          </Link>
        </div>

      </div>

    </div>
  );
};

export default CartPopout;
