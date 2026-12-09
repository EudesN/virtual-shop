import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import usePersistentState from '../lib/usePersistentState';
import { products as seedProducts, categories as seedCategories, brands as seedBrands, seedReviews } from '../data/catalog';
import { API_ENABLED, catalogApi } from '../services/api';

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [products, setProducts] = usePersistentState('products:v1', seedProducts);
  const [categories, setCategories] = usePersistentState('categories:v1', seedCategories);
  const [brands, setBrands] = usePersistentState('brands:v1', seedBrands);
  const [userReviews, setUserReviews] = usePersistentState('reviews:v1', []);
  const [recent, setRecent] = usePersistentState('recent:v1', []);
  const [source, setSource] = useState(API_ENABLED ? 'loading' : 'demo');

  // Com o backend configurado, substitui o catálogo de demonstração pelo real.
  useEffect(() => {
    if (!API_ENABLED) return;
    catalogApi
      .load()
      .then((data) => {
        setProducts(data.products);
        setCategories(data.categories);
        setBrands(data.brands);
        setSource('api');
      })
      .catch(() => setSource('demo'));
  }, [setProducts, setCategories, setBrands]);

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const getProduct = useCallback((id) => byId.get(Number(id)), [byId]);
  const getCategory = useCallback((id) => categories.find((c) => c.id === id), [categories]);
  const getBrand = useCallback((id) => brands.find((b) => b.id === id), [brands]);
  const activeProducts = useMemo(() => products.filter((p) => p.active), [products]);

  const getReviews = useCallback(
    (productId) => [...userReviews.filter((r) => r.productId === productId), ...seedReviews(productId)],
    [userReviews],
  );

  const addReview = (review) =>
    setUserReviews((r) => [{ ...review, id: crypto.randomUUID(), date: new Date().toISOString() }, ...r]);

  const markViewed = useCallback(
    (id) => setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 12)),
    [setRecent],
  );

  /** Baixa o estoque após a compra. */
  const decrementStock = (lines) =>
    setProducts((list) =>
      list.map((p) => {
        const mine = lines.filter((l) => l.productId === p.id);
        if (!mine.length) return p;
        return {
          ...p,
          soldCount: p.soldCount + mine.reduce((s, l) => s + l.qty, 0),
          sizes: p.sizes.map((s) => {
            const sold = mine.filter((l) => l.size === s.size).reduce((t, l) => t + l.qty, 0);
            return { ...s, stock: Math.max(0, s.stock - sold) };
          }),
        };
      }),
    );

  // ----- Administração (espelha os CRUDs do backend) -----
  const saveProduct = (p) => {
    if (API_ENABLED) catalogApi.saveProduct(p).catch(() => {});
    setProducts((list) => {
      if (p.id && list.some((x) => x.id === p.id)) return list.map((x) => (x.id === p.id ? { ...x, ...p } : x));
      const id = Math.max(0, ...list.map((x) => x.id)) + 1;
      return [{ rating: 0, reviewCount: 0, soldCount: 0, createdAt: new Date().toISOString(), active: true, ...p, id }, ...list];
    });
  };
  const deleteProduct = (id) => {
    if (API_ENABLED) catalogApi.deleteProduct(id).catch(() => {});
    setProducts((list) => list.filter((x) => x.id !== id));
  };

  const taxonomy = { category: [categories, setCategories], brand: [brands, setBrands] };
  const saveTaxonomy = (kind, item) => {
    if (API_ENABLED) catalogApi.saveTaxonomy(kind, item).catch(() => {});
    const [, set] = taxonomy[kind];
    set((list) =>
      item.id
        ? list.map((x) => (x.id === item.id ? { ...x, ...item } : x))
        : [...list, { ...item, id: Math.max(0, ...list.map((x) => x.id)) + 1 }],
    );
  };
  const deleteTaxonomy = (kind, id) => {
    if (API_ENABLED) catalogApi.deleteTaxonomy(kind, id).catch(() => {});
    taxonomy[kind][1]((list) => list.filter((x) => x.id !== id));
  };

  const resetDemo = () => {
    setProducts(seedProducts);
    setCategories(seedCategories);
    setBrands(seedBrands);
  };

  return (
    <CatalogContext.Provider
      value={{
        source,
        products: activeProducts,
        allProducts: products,
        categories,
        brands,
        getProduct,
        getCategory,
        getBrand,
        getReviews,
        addReview,
        recent,
        markViewed,
        decrementStock,
        saveProduct,
        deleteProduct,
        saveTaxonomy,
        deleteTaxonomy,
        resetDemo,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export const useCatalog = () => useContext(CatalogContext);

export const totalStock = (p) => p.sizes.reduce((s, x) => s + x.stock, 0);
