import { createContext, useContext, useState, useMemo } from 'react';

const CartContext = createContext();

const initialCartItems = [
  {
    id: 1,
    name: 'Blazer Estruturado em Lã Batida Walnut',
    brand: 'Clothes Store Atelier',
    color: 'Walnut Brown',
    size: 'P',
    price: 790.00,
    originalPrice: 990.00,
    discount: 20,
    quantity: 1,
    selected: true,
    soldCount: 184,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    name: 'Camiseta Algodão Egípcio Minimalista',
    brand: 'Aesthete Minimal',
    color: 'Areia Sand',
    size: 'M',
    price: 149.90,
    originalPrice: 199.90,
    discount: 25,
    quantity: 2,
    selected: true,
    soldCount: 312,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    name: 'Sneaker Minimalista Couro Nappa Branco',
    brand: 'BR.Footwear',
    color: 'Branco Puro',
    size: '40',
    price: 489.90,
    originalPrice: 589.90,
    discount: 17,
    quantity: 1,
    selected: false,
    soldCount: 96,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80'
  }
];

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [appliedCoupon, setAppliedCoupon] = useState(null); // { code: 'VELLURA10', discountPercent: 10 }
  const [shippingFee, setShippingFee] = useState(0); // 0 = Frete Grátis

  // Add item or increment quantity if duplicate
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.id === product.id && item.color === product.color && item.size === product.size
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += product.quantity || 1;
        updated[existingIndex].selected = true;
        return updated;
      }

      return [
        ...prevItems,
        {
          id: product.id || Date.now(),
          name: product.name,
          brand: product.brand || 'Clothes Store Atelier',
          color: product.color?.name || product.color || 'Padrão',
          size: product.size || 'M',
          price: product.price,
          originalPrice: product.originalPrice || product.price,
          discount: product.discount || 0,
          quantity: product.quantity || 1,
          selected: true,
          soldCount: product.soldCount || 142,
          image: product.images?.[0] || product.image
        }
      ];
    });
  };

  // Remove item
  const removeFromCart = (id, color, size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && (!color || item.color === color) && (!size || item.size === size)))
    );
  };

  // Update Quantity
  const updateQuantity = (id, color, size, delta) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id && (!color || item.color === color) && (!size || item.size === size)) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  // Toggle item selection
  const toggleItemSelect = (id, color, size) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id && (!color || item.color === color) && (!size || item.size === size)) {
          return { ...item, selected: !item.selected };
        }
        return item;
      })
    );
  };

  // Select all or deselect all
  const selectAllItems = (selectStatus) => {
    setCartItems((prev) => prev.map((item) => ({ ...item, selected: selectStatus })));
  };

  // Apply Coupon code
  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'CLOTHES10' || cleanCode === 'VELLURA10' || cleanCode === 'BEMVINDO10') {
      setAppliedCoupon({ code: cleanCode, discountPercent: 10 });
      return { success: true, message: 'Cupom de 10% OFF aplicado com sucesso!' };
    }
    if (cleanCode === 'VIP20') {
      setAppliedCoupon({ code: cleanCode, discountPercent: 20 });
      return { success: true, message: 'Cupom VIP de 20% OFF aplicado!' };
    }
    return { success: false, message: 'Cupom inválido ou expirado.' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Computed values
  const calculations = useMemo(() => {
    const selectedItems = cartItems.filter((item) => item.selected);
    
    // Original total before catalog discounts
    const rawOriginalTotal = selectedItems.reduce(
      (sum, item) => sum + (item.originalPrice || item.price) * item.quantity,
      0
    );

    // Subtotal of selected items with catalog prices
    const subtotal = selectedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Catalog savings
    const catalogDiscount = rawOriginalTotal - subtotal;

    // Coupon savings
    const couponDiscount = appliedCoupon
      ? (subtotal * appliedCoupon.discountPercent) / 100
      : 0;

    const totalDiscount = catalogDiscount + couponDiscount;

    // Final total
    const finalTotal = Math.max(0, subtotal - couponDiscount + shippingFee);

    const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const selectedQuantity = selectedItems.reduce((sum, item) => sum + item.quantity, 0);
    const allSelected = cartItems.length > 0 && cartItems.every((item) => item.selected);

    return {
      selectedItems,
      rawOriginalTotal,
      subtotal,
      catalogDiscount,
      couponDiscount,
      totalDiscount,
      finalTotal,
      totalQuantity,
      selectedQuantity,
      allSelected
    };
  }, [cartItems, appliedCoupon, shippingFee]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        appliedCoupon,
        shippingFee,
        setShippingFee,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleItemSelect,
        selectAllItems,
        applyCoupon,
        removeCoupon,
        ...calculations
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser utilizado dentro de um CartProvider');
  }
  return context;
};

export default CartContext;
