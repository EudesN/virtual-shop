import { createContext, useContext } from 'react';
import usePersistentState from '../lib/usePersistentState';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = usePersistentState('wishlist:v1', [3, 16]);

  const has = (id) => ids.includes(id);
  const toggle = (id) => {
    const adding = !ids.includes(id);
    setIds((list) => (adding ? [id, ...list] : list.filter((x) => x !== id)));
    return adding;
  };
  const remove = (id) => setIds((list) => list.filter((x) => x !== id));

  return <WishlistContext.Provider value={{ ids, has, toggle, remove }}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);
