import { createContext, useContext, useState } from 'react';

const WishlistContext = createContext();

const initialWishlist = [
  {
    id: 1,
    name: 'Blazer Estruturado em Lã Batida & Cashmere',
    brand: 'Clothes Store Atelier',
    category: 'Alfaiataria',
    price: 790.00,
    originalPrice: 950.00,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 128,
    color: 'Walnut Dark',
    size: 'M'
  },
  {
    id: 3,
    name: 'Vestido Midi Linho Natural & Seda Pura',
    brand: 'Clothes Store Studio',
    category: 'Vestidos',
    price: 620.00,
    originalPrice: 780.00,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    reviews: 95,
    color: 'Off-White Natural',
    size: 'P'
  },
  {
    id: 4,
    name: 'Bolsa Tote Couro Bovino Artesanal Marrom',
    brand: 'Clothes Store Acessórios',
    category: 'Acessórios',
    price: 1150.00,
    originalPrice: 1350.00,
    discount: 15,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviews: 142,
    color: 'Caramelo Nobre',
    size: 'Único'
  }
];

const initialCustomLists = [
  {
    id: 'list-1',
    name: 'Coleção Outono / Inverno 2026',
    description: 'Peças em lã batida, trench coats e alfaiataria em tons terrosos.',
    createdDate: '15 de Agosto, 2026',
    items: [
      {
        id: 1,
        name: 'Blazer Estruturado em Lã Batida & Cashmere',
        brand: 'Clothes Store Atelier',
        price: 790.00,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
        color: 'Walnut Dark',
        size: 'M'
      },
      {
        id: 6,
        name: 'Trench Coat Oversized Sand',
        brand: 'Clothes Store Atelier',
        price: 850.00,
        image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80',
        color: 'Sand',
        size: 'M'
      }
    ]
  },
  {
    id: 'list-2',
    name: 'Desejos para Viagem à Europa',
    description: 'Looks sofisticados e calçados minimalistas para caminhar com elegância.',
    createdDate: '22 de Agosto, 2026',
    items: [
      {
        id: 4,
        name: 'Bolsa Tote Couro Bovino Artesanal Marrom',
        brand: 'Clothes Store Acessórios',
        price: 1150.00,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
        color: 'Caramelo Nobre',
        size: 'Único'
      }
    ]
  }
];

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(initialWishlist);
  const [customLists, setCustomLists] = useState(initialCustomLists);

  const isWishlisted = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const toggleWishlist = (product) => {
    if (isWishlisted(product.id)) {
      setWishlistItems(wishlistItems.filter(item => item.id !== product.id));
    } else {
      const formatted = {
        id: product.id,
        name: product.name,
        brand: product.brand || 'Clothes Store Atelier',
        category: product.category || 'Atelier',
        price: product.price,
        originalPrice: product.oldPrice || product.originalPrice || product.price,
        discount: product.discount || 0,
        image: product.image || (product.images && product.images[0]) || '',
        rating: product.rating || 4.9,
        reviews: product.reviews || 80,
        color: product.color || 'Padrão',
        size: product.size || 'M'
      };
      setWishlistItems([formatted, ...wishlistItems]);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== productId));
  };

  const createCustomList = (name, description = '') => {
    const newList = {
      id: `list-${Date.now()}`,
      name,
      description,
      createdDate: 'Hoje',
      items: []
    };
    setCustomLists([newList, ...customLists]);
    return newList.id;
  };

  const deleteCustomList = (listId) => {
    setCustomLists(customLists.filter(list => list.id !== listId));
  };

  const isProductInList = (listId, productId) => {
    const list = customLists.find(l => l.id === listId);
    if (!list || !list.items) return false;
    return list.items.some(item => item.id === productId);
  };

  const addProductToList = (listId, product) => {
    let added = false;
    setCustomLists(prevLists => prevLists.map(list => {
      if (list.id === listId) {
        const items = list.items || [];
        const alreadyInList = items.some(item => item.id === product.id);
        if (!alreadyInList) {
          added = true;
          return {
            ...list,
            items: [
              ...items,
              {
                id: product.id,
                name: product.name,
                brand: product.brand || 'Clothes Store Atelier',
                price: typeof product.price === 'number' ? product.price : parseFloat(product.price) || 0,
                originalPrice: product.originalPrice || product.oldPrice || product.price,
                image: product.image || (product.images && product.images[0]) || '',
                color: product.color || 'Padrão',
                size: product.size || 'M',
                rating: product.rating || 4.9
              }
            ]
          };
        }
      }
      return list;
    }));
    return added;
  };

  const removeProductFromList = (listId, productId) => {
    setCustomLists(prevLists => prevLists.map(list => {
      if (list.id === listId) {
        return {
          ...list,
          items: (list.items || []).filter(item => item.id !== productId)
        };
      }
      return list;
    }));
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      customLists,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      createCustomList,
      deleteCustomList,
      addProductToList,
      removeProductFromList,
      isProductInList
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist deve ser utilizado dentro de um WishlistProvider');
  }
  return context;
};

export default WishlistContext;
