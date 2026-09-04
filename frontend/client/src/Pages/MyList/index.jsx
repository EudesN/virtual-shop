import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import Newsletter from '../../components/Newsletter';
import Footer from '../../components/Footer';
import { catalogDatabase } from '../../data/catalog';
import { 
  FaHeart, 
  FaPlus, 
  FaTrashAlt, 
  FaShoppingCart, 
  FaCheck, 
  FaStar, 
  FaFolder, 
  FaFolderPlus, 
  FaListUl,
  FaSearch,
  FaTimes,
  FaFolderOpen
} from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

export const MyList = () => {
  const { 
    wishlistItems = [], 
    customLists = [], 
    removeFromWishlist, 
    createCustomList, 
    deleteCustomList, 
    addProductToList,
    removeProductFromList,
    isProductInList
  } = useWishlist();

  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState('favoritos'); // 'favoritos' | 'listas'
  const [selectedListId, setSelectedListId] = useState(
    (customLists && customLists.length > 0) ? customLists[0].id : null
  );

  // Create List Modal State
  const [showCreateListModal, setShowCreateListModal] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [newListDesc, setNewListDesc] = useState('');

  // Add Product to List Modal State
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [targetListIdForModal, setTargetListIdForModal] = useState(null);
  const [modalSourceTab, setModalSourceTab] = useState('favoritos'); // 'favoritos' | 'catalogo'
  const [modalSearchQuery, setModalSearchQuery] = useState('');

  // Dropdown for adding specific favorite to a custom list
  const [activeAddToListDropdown, setActiveAddToListDropdown] = useState(null);

  // Added item toast state
  const [addedToast, setAddedToast] = useState(null);

  const selectedList = (customLists && customLists.length > 0)
    ? (customLists.find(l => l.id === selectedListId) || customLists[0])
    : null;

  const currentModalList = (customLists && customLists.length > 0)
    ? (customLists.find(l => l.id === targetListIdForModal) || selectedList || customLists[0])
    : null;

  const handleCreateListSubmit = (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    const newId = createCustomList(newListName.trim(), newListDesc.trim());
    setSelectedListId(newId);
    setActiveTab('listas');
    setNewListName('');
    setNewListDesc('');
    setShowCreateListModal(false);
    setAddedToast(`Lista "${newListName.trim()}" criada com sucesso!`);
    setTimeout(() => setAddedToast(null), 2500);
  };

  const handleOpenAddProductModal = (listId) => {
    setTargetListIdForModal(listId || (selectedList ? selectedList.id : null));
    setShowAddProductModal(true);
    setModalSearchQuery('');
  };

  const handleAddProductToTargetList = (product, listId) => {
    const targetId = listId || (currentModalList ? currentModalList.id : selectedListId);
    if (!targetId) return;

    const added = addProductToList(targetId, product);
    const listObj = customLists.find(l => l.id === targetId);
    const listTitle = listObj ? listObj.name : 'sua lista';

    if (added) {
      setAddedToast(`"${product.name}" adicionado a "${listTitle}"!`);
    } else {
      setAddedToast(`"${product.name}" já está na lista "${listTitle}".`);
    }
    setTimeout(() => setAddedToast(null), 2500);
  };

  const handleAddToCartSingle = (item) => {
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
      soldCount: 160
    });

    setAddedToast(`"${item.name}" adicionado à sacola!`);
    setTimeout(() => setAddedToast(null), 2500);
  };

  const handleAddAllWishlistToCart = () => {
    if (wishlistItems.length === 0) return;
    wishlistItems.forEach(item => {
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
        soldCount: 160
      });
    });
    setAddedToast(`${wishlistItems.length} produtos adicionados à sua sacola!`);
    setTimeout(() => setAddedToast(null), 3000);
  };

  const handleAddAllListToCart = (list) => {
    if (!list || !list.items || list.items.length === 0) return;
    list.items.forEach(item => {
      addToCart({
        id: item.id,
        name: item.name,
        brand: item.brand || 'Clothes Store Atelier',
        color: item.color || 'Padrão',
        size: item.size || 'M',
        price: item.price,
        originalPrice: item.price,
        discount: 0,
        quantity: 1,
        image: item.image,
        soldCount: 160
      });
    });
    setAddedToast(`Todos os itens de "${list.name}" foram adicionados à sacola!`);
    setTimeout(() => setAddedToast(null), 3000);
  };

  // Filter products for the add modal
  const filteredCatalogProducts = catalogDatabase.filter(p => {
    if (!modalSearchQuery.trim()) return true;
    const query = modalSearchQuery.toLowerCase();
    return p.name.toLowerCase().includes(query) || (p.category && p.category.toLowerCase().includes(query));
  });

  const filteredFavorites = wishlistItems.filter(p => {
    if (!modalSearchQuery.trim()) return true;
    const query = modalSearchQuery.toLowerCase();
    return p.name.toLowerCase().includes(query) || (p.category && p.category.toLowerCase().includes(query));
  });

  return (
    <div className="bg-cream min-h-screen py-8">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        
        {/* Toast Alert */}
        {addedToast && (
          <div className="fixed bottom-8 right-8 z-50 p-4 bg-midnight-soft text-white rounded-2xl shadow-2xl flex items-center gap-3 border border-[#BB6C43] animate-fade-in text-xs font-bold">
            <span className="w-6 h-6 rounded-full bg-amber flex items-center justify-center text-xs text-white">✓</span>
            <span>{addedToast}</span>
          </div>
        )}

        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-sand-taupe font-semibold mb-6">
          <Link to="/" className="hover:text-midnight transition-colors">Início</Link>
          <span>&gt;</span>
          <span className="text-midnight">Meus Favoritos & Listas de Desejo</span>
        </nav>

        {/* Page Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber block mb-1">
              Curadoria Pessoal
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight">
              Listas de Desejos & Favoritos
            </h1>
          </div>

          {/* Tab Switcher: Favoritos vs Listas Personalizadas */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-cream-dark shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('favoritos')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'favoritos'
                  ? 'bg-midnight-soft text-white shadow-sm'
                  : 'text-walnut-light hover:text-midnight'
              }`}
            >
              <FaHeart className={activeTab === 'favoritos' ? 'text-rose-400 text-xs' : 'text-sand-taupe text-xs'} />
              <span>Favoritos ({wishlistItems.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('listas')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'listas'
                  ? 'bg-midnight-soft text-white shadow-sm'
                  : 'text-walnut-light hover:text-midnight'
              }`}
            >
              <FaListUl className="text-xs" />
              <span>Listas Customizadas ({customLists.length})</span>
            </button>
          </div>
        </div>

        {/* ===================== TAB 1: FAVORITOS GERAIS ===================== */}
        {activeTab === 'favoritos' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Batch Action Bar */}
            {wishlistItems.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded-3xl border border-cream-dark shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs font-semibold text-walnut-light">
                  Você possui <b>{wishlistItems.length}</b> peças salvas na sua lista de desejos.
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCreateListModal(true)}
                    className="px-4 py-2.5 bg-cream hover:bg-cream-warm text-midnight border border-cream-dark text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <FaFolderPlus className="text-xs text-amber" />
                    <span>Criar Nova Coleção</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAddAllWishlistToCart}
                    className="px-6 py-2.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <FaShoppingCart className="text-xs" />
                    <span>Adicionar Todos à Sacola</span>
                  </button>
                </div>
              </div>
            )}

            {wishlistItems.length === 0 ? (
              /* Empty Wishlist State */
              <div className="bg-white rounded-4xl p-12 text-center border border-cream-dark shadow-xs max-w-2xl mx-auto my-8">
                <div className="w-18 h-18 rounded-full bg-rose-50 text-rose-400 flex items-center justify-center mx-auto mb-4 border border-rose-100">
                  <FaHeart className="text-3xl" />
                </div>
                <h2 className="font-display text-2xl font-bold text-midnight mb-2">Sua lista de favoritos está vazia</h2>
                <p className="text-xs text-sand-taupe max-w-md mx-auto mb-8 font-light leading-relaxed">
                  Navegue pelo catálogo e clique no ícone de coração nos produtos para salvar suas peças favoritas aqui.
                </p>
                <Link
                  to="/produtos"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-midnight-soft hover:bg-amber text-white text-xs font-extrabold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md"
                >
                  <span>Explorar Coleções</span>
                  <FiArrowRight />
                </Link>
              </div>
            ) : (
              /* Favorites Product Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {wishlistItems.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-white rounded-3xl p-4 shadow-warm hover-lift transition-all duration-300 border border-cream-dark flex flex-col justify-between group relative"
                  >
                    {/* Media Thumbnail */}
                    <div className="relative overflow-hidden rounded-2xl mb-3 aspect-[3/4] bg-cream">
                      <Link to={`/product/${item.id}`} className="block w-full h-full">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </Link>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(item.id)}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-rose-500 hover:bg-rose-50 flex items-center justify-center shadow-md transition-colors cursor-pointer border border-cream-dark"
                        title="Remover dos favoritos"
                      >
                        <FaTrashAlt size={11} />
                      </button>

                      {item.discount > 0 && (
                        <div className="absolute top-2.5 left-2.5 bg-amber text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          -{item.discount}%
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-sand-taupe block mb-1">
                        {item.brand}
                      </span>
                      <h3 className="font-editorial text-sm font-bold text-midnight mb-1 hover:text-amber transition-colors line-clamp-2">
                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                      </h3>

                      <div className="flex items-center gap-1 text-amber-500 text-[10px] mb-2">
                        <FaStar className="fill-current" />
                        <span className="font-bold text-midnight">{item.rating || 4.9}</span>
                        <span className="text-sand-taupe">({item.reviews || 80})</span>
                      </div>
                    </div>

                    {/* Add to Custom List Quick Menu */}
                    <div className="my-2 relative">
                      <button
                        type="button"
                        onClick={() => setActiveAddToListDropdown(activeAddToListDropdown === item.id ? null : item.id)}
                        className="w-full py-1.5 px-3 bg-cream hover:bg-cream-warm border border-cream-dark text-walnut-light hover:text-midnight rounded-xl text-[11px] font-bold flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <FaFolder className="text-[10px] text-amber" />
                          <span>Salvar em Coleção</span>
                        </span>
                        <FaPlus className="text-[8px] text-sand-taupe" />
                      </button>

                      {/* Dropdown Menu of Custom Lists */}
                      {activeAddToListDropdown === item.id && (
                        <div className="absolute left-0 bottom-full mb-1 w-full bg-white rounded-2xl shadow-xl border border-cream-dark p-2 z-30 animate-fade-in text-xs">
                          <div className="font-bold text-[10px] uppercase tracking-wider text-sand-taupe px-2 py-1 border-b border-cream-warm flex items-center justify-between">
                            <span>Adicionar a:</span>
                            <button 
                              type="button" 
                              onClick={() => setActiveAddToListDropdown(null)}
                              className="text-gray-400 hover:text-gray-700"
                            >
                              <FaTimes size={10} />
                            </button>
                          </div>

                          <div className="max-h-36 overflow-y-auto space-y-1 py-1">
                            {customLists.map((l) => {
                              const alreadyIn = isProductInList(l.id, item.id);
                              return (
                                <button
                                  key={l.id}
                                  type="button"
                                  onClick={() => {
                                    handleAddProductToTargetList(item, l.id);
                                    setActiveAddToListDropdown(null);
                                  }}
                                  className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                                    alreadyIn ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-cream text-midnight'
                                  }`}
                                >
                                  <span className="truncate">{l.name}</span>
                                  {alreadyIn ? <FaCheck className="text-[9px] text-emerald-600 shrink-0" /> : <FaPlus className="text-[8px] text-gray-400 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setActiveAddToListDropdown(null);
                              setShowCreateListModal(true);
                            }}
                            className="w-full mt-1 pt-1 border-t border-cream-warm text-center text-[10px] font-bold text-amber hover:underline block py-1"
                          >
                            + Criar Nova Lista
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Price & Add to Cart Button */}
                    <div className="pt-3 border-t border-cream-warm mt-2 flex items-center justify-between">
                      <div className="flex flex-col">
                        {item.originalPrice > item.price && (
                          <span className="text-[11px] text-sand-taupe line-through">
                            R$ {item.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-base font-black text-midnight">
                          R$ {item.price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCartSingle(item)}
                        className="px-4 py-2 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
                        title="Adicionar à Sacola"
                      >
                        <FaShoppingCart className="text-[10px]" />
                        <span>Adicionar</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* ===================== TAB 2: LISTAS PERSONALIZADAS ===================== */}
        {activeTab === 'listas' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            
            {/* Sidebar: List Selector (4 cols) */}
            <aside className="lg:col-span-4 space-y-4">
              
              <div className="bg-white p-6 rounded-4xl border border-cream-dark shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-cream-warm mb-4">
                  <h3 className="font-editorial text-lg font-bold text-midnight">Minhas Coleções</h3>
                  <button
                    type="button"
                    onClick={() => setShowCreateListModal(true)}
                    className="px-3.5 py-1.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <FaPlus className="text-[9px]" />
                    <span>Nova Lista</span>
                  </button>
                </div>

                {/* List Items */}
                <div className="space-y-2">
                  {customLists.map((list) => {
                    const isSelected = selectedList?.id === list.id;
                    const count = list.items ? list.items.length : 0;
                    return (
                      <div
                        key={list.id}
                        onClick={() => setSelectedListId(list.id)}
                        className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'border-[#2C2523] bg-cream shadow-xs'
                            : 'border-cream-dark hover:border-[#CCB499] bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm ${isSelected ? 'bg-midnight-soft text-white' : 'bg-cream text-sand-taupe'}`}>
                            <FaFolder />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-midnight truncate">{list.name}</h4>
                            <span className="text-[10px] text-sand-taupe font-semibold block">
                              {count} {count === 1 ? 'produto' : 'produtos'}
                            </span>
                          </div>
                        </div>

                        {customLists.length > 1 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteCustomList(list.id);
                              if (selectedListId === list.id) {
                                const remaining = customLists.filter(l => l.id !== list.id);
                                if (remaining.length > 0) setSelectedListId(remaining[0].id);
                              }
                            }}
                            className="text-[#CCBEB1] hover:text-rose-600 transition-colors p-1"
                            title="Excluir lista"
                          >
                            <FaTrashAlt size={11} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </aside>

            {/* Main Area: Selected List Content (8 cols) */}
            <main className="lg:col-span-8 space-y-6">
              {selectedList ? (
                <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-dark shadow-xs">
                  
                  {/* List Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-cream-warm mb-6">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber">Lista Personalizada</span>
                        <span className="text-[10px] text-sand-taupe">• Criada em {selectedList.createdDate || 'Recentemente'}</span>
                      </div>
                      <h2 className="font-editorial text-2xl font-bold text-midnight mt-0.5">
                        {selectedList.name}
                      </h2>
                      {selectedList.description && (
                        <p className="text-xs text-walnut-light font-light mt-1 max-w-xl">
                          {selectedList.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0 flex-wrap">
                      {/* Add Products Button */}
                      <button
                        type="button"
                        onClick={() => handleOpenAddProductModal(selectedList.id)}
                        className="px-4 py-2.5 bg-cream hover:bg-cream-warm text-midnight border border-cream-dark text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <FaPlus className="text-[9px] text-amber" />
                        <span>Adicionar Produtos</span>
                      </button>

                      {selectedList.items && selectedList.items.length > 0 && (
                        <button
                          type="button"
                          onClick={() => handleAddAllListToCart(selectedList)}
                          className="px-5 py-2.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                        >
                          <FaShoppingCart className="text-xs" />
                          <span>Mover Lista para a Sacola</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* List Items Grid */}
                  {(!selectedList.items || selectedList.items.length === 0) ? (
                    <div className="py-12 text-center">
                      <div className="w-16 h-16 rounded-full bg-cream border border-cream-dark flex items-center justify-center mx-auto mb-3 text-amber">
                        <FaFolderOpen className="text-2xl" />
                      </div>
                      <h4 className="text-sm font-bold text-midnight mb-1">Nenhum produto nesta lista ainda</h4>
                      <p className="text-xs text-sand-taupe max-w-md mx-auto mb-6 font-light">
                        Esta lista está pronta para receber peças exclusivas. Adicione produtos dos seus favoritos ou do catálogo.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleOpenAddProductModal(selectedList.id)}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-midnight-soft hover:bg-amber text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer shadow-md"
                      >
                        <FaPlus className="text-xs" />
                        <span>Adicionar Produtos Agora</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedList.items.map((item) => (
                        <div 
                          key={item.id}
                          className="p-3.5 rounded-3xl bg-cream border border-cream-dark shadow-warm hover-lift flex flex-col justify-between group"
                        >
                          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-2.5 bg-white">
                            <Link to={`/product/${item.id}`} className="block w-full h-full">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeProductFromList(selectedList.id, item.id)}
                              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 text-rose-500 hover:bg-rose-50 flex items-center justify-center shadow-sm cursor-pointer border border-cream-dark"
                              title="Remover da lista"
                            >
                              <FaTrashAlt size={10} />
                            </button>
                          </div>

                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-wider text-sand-taupe block mb-0.5">
                              {item.brand || 'Clothes Store Atelier'}
                            </span>
                            <h4 className="text-xs font-bold text-midnight truncate leading-tight hover:text-amber transition-colors">
                              <Link to={`/product/${item.id}`}>{item.name}</Link>
                            </h4>
                            <span className="text-xs font-black text-midnight block mt-1">R$ {item.price.toFixed(2)}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleAddToCartSingle(item)}
                            className="mt-3 w-full py-2 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <FaShoppingCart className="text-[10px]" />
                            <span>Adicionar à Sacola</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              ) : (
                <div className="bg-white p-12 rounded-4xl border border-cream-dark text-center">
                  <p className="text-xs text-sand-taupe">Nenhuma lista selecionada. Crie uma nova coleção para começar.</p>
                </div>
              )}
            </main>

          </div>
        )}

        {/* Modal 1: Criar Nova Lista */}
        {showCreateListModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-md w-full border border-cream-dark shadow-2xl">
              <h3 className="font-editorial text-xl font-bold text-midnight mb-1">Criar Nova Lista de Desejos</h3>
              <p className="text-xs text-sand-taupe mb-4 font-light">
                Dê um nome e descrição para organizar seus looks e desejos de compra:
              </p>

              <form onSubmit={handleCreateListSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-midnight mb-1">Nome da Lista *</label>
                  <input
                    type="text"
                    required
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Ex: Looks de Inverno '26, Casamento, etc."
                    className="w-full px-4 py-2.5 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] font-semibold text-midnight"
                  />
                </div>

                <div>
                  <label className="block font-bold text-midnight mb-1">Descrição (Opcional)</label>
                  <textarea
                    rows={3}
                    value={newListDesc}
                    onChange={(e) => setNewListDesc(e.target.value)}
                    placeholder="Ex: Seleção de peças elegantes para a viagem de férias..."
                    className="w-full p-3 rounded-2xl bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-[#BB6C43] text-midnight"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-midnight-soft hover:bg-amber text-white font-bold rounded-full transition-colors cursor-pointer shadow-md"
                  >
                    Salvar Lista
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateListModal(false)}
                    className="px-5 py-3 bg-cream text-midnight font-bold rounded-full transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 2: Adicionar Produtos a uma Lista Customizada */}
        {showAddProductModal && currentModalList && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-2xl w-full border border-cream-dark shadow-2xl flex flex-col max-h-[85vh]">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-cream-warm">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber">Adicionar Peças</span>
                  <h3 className="font-editorial text-xl font-bold text-midnight">
                    {currentModalList.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="w-8 h-8 rounded-full bg-cream text-sand-taupe hover:text-midnight flex items-center justify-center cursor-pointer border border-cream-dark"
                >
                  <FaTimes size={12} />
                </button>
              </div>

              {/* Source Tabs & Search */}
              <div className="py-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 bg-cream p-1 rounded-full border border-cream-dark">
                    <button
                      type="button"
                      onClick={() => setModalSourceTab('favoritos')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        modalSourceTab === 'favoritos'
                          ? 'bg-midnight-soft text-white shadow-xs'
                          : 'text-walnut-light hover:text-midnight'
                      }`}
                    >
                      Meus Favoritos ({wishlistItems.length})
                    </button>

                    <button
                      type="button"
                      onClick={() => setModalSourceTab('catalogo')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        modalSourceTab === 'catalogo'
                          ? 'bg-midnight-soft text-white shadow-xs'
                          : 'text-walnut-light hover:text-midnight'
                      }`}
                    >
                      Catálogo Clothes Store ({catalogDatabase.length})
                    </button>
                  </div>

                  <span className="text-xs text-sand-taupe font-semibold hidden sm:inline">
                    {currentModalList.items ? currentModalList.items.length : 0} itens na lista
                  </span>
                </div>

                {/* Search Bar inside Modal */}
                <div className="relative">
                  <input
                    type="text"
                    value={modalSearchQuery}
                    onChange={(e) => setModalSearchQuery(e.target.value)}
                    placeholder="Buscar por nome ou categoria..."
                    className="w-full pl-9 pr-4 py-2 bg-cream border border-cream-dark rounded-full text-xs text-midnight focus:outline-none focus:ring-2 focus:ring-[#BB6C43]"
                  />
                  <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                  {modalSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setModalSearchQuery('')}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-xs"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
              </div>

              {/* Items List Body */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 divide-y divide-[#F2EFE9]">
                {modalSourceTab === 'favoritos' ? (
                  filteredFavorites.length === 0 ? (
                    <div className="py-8 text-center text-xs text-sand-taupe">
                      <p className="font-bold text-midnight mb-1">Nenhum favorito encontrado</p>
                      <p>Favorite peças ou mude para a aba "Catálogo Clothes Store" para adicionar produtos.</p>
                    </div>
                  ) : (
                    filteredFavorites.map((item) => {
                      const inList = isProductInList(currentModalList.id, item.id);
                      return (
                        <div key={item.id} className="pt-2.5 first:pt-0 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded-xl bg-cream border border-cream-dark shrink-0" />
                            <div className="min-w-0">
                              <h5 className="text-xs font-bold text-midnight truncate">{item.name}</h5>
                              <span className="text-[11px] text-sand-taupe font-semibold">R$ {item.price.toFixed(2)}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleAddProductToTargetList(item, currentModalList.id)}
                            disabled={inList}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                              inList
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 opacity-80 cursor-default'
                                : 'bg-midnight-soft hover:bg-amber text-white shadow-xs'
                            }`}
                          >
                            {inList ? (
                              <>
                                <FaCheck size={9} />
                                <span>Já na Lista</span>
                              </>
                            ) : (
                              <>
                                <FaPlus size={9} />
                                <span>Adicionar</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })
                  )
                ) : (
                  filteredCatalogProducts.length === 0 ? (
                    <div className="py-8 text-center text-xs text-sand-taupe">
                      <p className="font-bold text-midnight">Nenhum produto corresponde à busca</p>
                    </div>
                  ) : (
                    filteredCatalogProducts.map((prod) => {
                      const inList = isProductInList(currentModalList.id, prod.id);
                      return (
                        <div key={prod.id} className="pt-2.5 first:pt-0 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={prod.image} alt={prod.name} className="w-12 h-14 object-cover rounded-xl bg-cream border border-cream-dark shrink-0" />
                            <div className="min-w-0">
                              <h5 className="text-xs font-bold text-midnight truncate">{prod.name}</h5>
                              <span className="text-[11px] text-sand-taupe font-semibold">{prod.category} • R$ {prod.price.toFixed(2)}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleAddProductToTargetList(prod, currentModalList.id)}
                            disabled={inList}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                              inList
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 opacity-80 cursor-default'
                                : 'bg-midnight-soft hover:bg-amber text-white shadow-xs'
                            }`}
                          >
                            {inList ? (
                              <>
                                <FaCheck size={9} />
                                <span>Já na Lista</span>
                              </>
                            ) : (
                              <>
                                <FaPlus size={9} />
                                <span>Adicionar</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })
                  )
                )}
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-cream-warm flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="px-6 py-2.5 bg-midnight-soft hover:bg-amber text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
                >
                  Concluir
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Newsletter Component */}
        <div className="mt-14">
          <Newsletter />
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default MyList;
