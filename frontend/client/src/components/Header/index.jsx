import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import Search from "../Search";
import Navigation from "./Navigation";
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import { AiOutlineShoppingCart } from "react-icons/ai";
import { MdFavoriteBorder } from "react-icons/md";
import { FaRegUser, FaTruck, FaQuestionCircle, FaShieldAlt } from "react-icons/fa";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import CartPopout from "./CartPopout";
import UserPopout from "./UserPopout";
import WishlistPopout from "./WishlistPopout";

function UserProfileHeader({ isOpen, onMouseEnter, onMouseLeave, onClose }) {
  const { isLoggedIn, currentUser } = useAuth();

  if (!isLoggedIn) {
    return (
      <Link 
        to="/login"
        className="flex items-center gap-2 p-2 rounded-full hover:bg-cream transition-colors text-midnight-soft group cursor-pointer"
        title="Minha Conta / Entrar"
      >
        <div className="w-8 h-8 rounded-full bg-cream border border-cream-dark flex items-center justify-center text-xs group-hover:bg-midnight-soft group-hover:text-white transition-colors">
          <FaRegUser />
        </div>
        <div className="hidden lg:flex flex-col text-left">
          <span className="text-[10px] text-sand-taupe font-semibold leading-tight">Olá, Visitante</span>
          <span className="text-xs font-bold text-midnight-soft leading-tight group-hover:text-amber transition-colors">Entrar / Cadastrar</span>
        </div>
      </Link>
    );
  }

  return (
    <div 
      className="relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Link 
        to="/minha-conta"
        className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full hover:bg-cream-warm transition-colors text-midnight-soft group cursor-pointer border border-cream-dark"
        title="Gerenciar Minha Conta"
      >
        <div className="w-8 h-8 rounded-full overflow-hidden border border-amber shrink-0 bg-cream">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name} 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="hidden lg:flex flex-col text-left">
          <span className="text-[10px] text-sand-taupe font-semibold leading-tight">
            Olá, {currentUser.firstName}
          </span>
          <span className="text-xs font-bold text-midnight-soft leading-tight group-hover:text-amber transition-colors">
            Minha Conta
          </span>
        </div>
      </Link>

      {/* Hover Dropdown Popout */}
      {isOpen && (
        <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
          <UserPopout onClose={onClose} />
        </div>
      )}
    </div>
  );
}

function CartBadge({ isOpen, onMouseEnter, onMouseLeave, onClose }) {
  const { totalQuantity, finalTotal } = useCart();

  return (
    <div 
      className="relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Link 
        to="/carrinho" 
        className="flex items-center gap-2 px-2 py-1.5 rounded-full hover:bg-cream-warm transition-colors cursor-pointer" 
        title="Meu Carrinho"
      >
        <IconButton aria-label="cart" size="small" className="!p-1.5 pointer-events-none">
          <Badge
            badgeContent={totalQuantity}
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor: "#C9A96E",
                color: "white",
                fontWeight: "bold",
                fontSize: "10px"
              }
            }}
          >
            <AiOutlineShoppingCart size={22} className="text-midnight-soft" />
          </Badge>
        </IconButton>
        <div className="hidden xl:flex flex-col text-left">
          <span className="text-[10px] text-sand-taupe font-semibold uppercase tracking-wider leading-none">Sacola</span>
          <span className="text-[13px] font-bold text-midnight-soft leading-tight">R$ {finalTotal.toFixed(2)}</span>
        </div>
      </Link>

      {/* Cart Popout Dropdown */}
      {isOpen && (
        <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
          <CartPopout onClose={onClose} />
        </div>
      )}
    </div>
  );
}

function WishListBadge({ isOpen, onMouseEnter, onMouseLeave, onClose }) {
  const { wishlistItems } = useWishlist();

  return (
    <div 
      className="relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Link 
        to="/minha-lista"
        className="flex items-center"
        title="Meus Favoritos & Listas"
      >
        <IconButton aria-label="wish-list" size="small" className="!p-2 hover:!bg-cream-warm text-walnut pointer-events-none">
          <Badge
            badgeContent={wishlistItems.length}
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor: "#C9A96E",
                color: "white",
                fontWeight: "bold",
                fontSize: "10px"
              }
            }}
          >
            <MdFavoriteBorder size={20} className="text-walnut" />
          </Badge>
        </IconButton>
      </Link>

      {/* Wishlist Popout Dropdown */}
      {isOpen && (
        <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
          <WishlistPopout onClose={onClose} />
        </div>
      )}
    </div>
  );
}

export const Header = () => {
  const [activePopout, setActivePopout] = useState(null); // 'user' | 'wishlist' | 'cart' | null
  const timeoutRef = useRef(null);

  const handleOpen = (popoutName) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActivePopout(popoutName);
  };

  const handleCloseDelayed = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActivePopout(null);
    }, 180);
  };

  const handleCloseImmediate = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActivePopout(null);
  };

  return (
    <header className="headerWrapper bg-cream sticky top-0 z-40 shadow-xs backdrop-blur-md bg-opacity-95 animate-slide-down">
      {/* Top Announcement Bar - Walnut Dark */}
      <div className="top-strip py-2 bg-midnight text-sand-stone text-xs">
        <div className="w-[95%] max-w-[1440px] mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="shimmer-gold text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full">
              Coleção 2026
            </span>
            <p className="font-medium text-cream text-xs">
              Aproveite as novidades de outono com curadoria de luxo e frete grátis em pedidos selecionados.
            </p>
          </div>

          <div className="flex items-center gap-6 font-medium text-[11px]">
            <Link to="/help-center" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <FaTruck className="text-[11px] text-gold" />
              <span>Rastrear Pedido</span>
            </Link>
            <Link to="/help-center" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <FaQuestionCircle className="text-[11px] text-gold" />
              <span>Atendimento</span>
            </Link>
            <div className="hidden sm:flex items-center gap-1 text-sand-stone">
              <FaShieldAlt className="text-[11px] text-teal-light" />
              <span>Curadoria & Autenticidade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="header py-3.5 border-b border-cream-dark/80">
        <div className="w-[95%] max-w-[1440px] mx-auto flex items-center justify-between gap-4 lg:gap-8">
          
          {/* Logo - Editorial Look */}
          <div className="logo-col shrink-0">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="flex flex-col">
                <span className="font-display font-editorial text-2xl md:text-3xl font-extrabold tracking-tight text-midnight-soft group-hover:text-amber hover:text-amber hover:drop-shadow-[0_0_12px_rgba(201,169,110,0.3)] transition-all duration-500 leading-none">
                  Clothes Store
                </span>
                <span className="text-[9px] font-bold tracking-[0.25em] text-gold-dark uppercase">
                  Virtual Shop
                </span>
              </div>
            </Link>
          </div>

          {/* Search Box */}
          <div className="search-col flex-1 max-w-2xl mx-auto">
            <Search />
          </div>

          {/* User Account & Actions */}
          <div className="actions-col shrink-0 flex items-center gap-2 sm:gap-4">
            
            {/* User Account Profile with Popout */}
            <UserProfileHeader 
              isOpen={activePopout === 'user'}
              onMouseEnter={() => handleOpen('user')}
              onMouseLeave={handleCloseDelayed}
              onClose={handleCloseImmediate}
            />

            <div className="h-6 w-[1px] bg-[#E2DDD5] hidden sm:block" />

            {/* Badges */}
            <div className="flex items-center gap-1">
              <WishListBadge 
                isOpen={activePopout === 'wishlist'}
                onMouseEnter={() => handleOpen('wishlist')}
                onMouseLeave={handleCloseDelayed}
                onClose={handleCloseImmediate}
              />
              <CartBadge 
                isOpen={activePopout === 'cart'}
                onMouseEnter={() => handleOpen('cart')}
                onMouseLeave={handleCloseDelayed}
                onClose={handleCloseImmediate}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <Navigation />
      <div className="gold-line h-[1px] w-full"></div>
    </header>
  );
};

export default Header;