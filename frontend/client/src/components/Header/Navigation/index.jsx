import Button from "@mui/material/Button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { LiaAngleDownSolid } from "react-icons/lia";
import { IoIosRocket, IoIosArrowForward } from "react-icons/io";
import { FaTag } from "react-icons/fa";
import CategoryPanel from "./CategoryPanel";

// Itens simples de navegação
const simpleLinks = [
  { name: "Todos os Produtos", path: "/produtos" },
  { name: "Editorial '26", path: "/produtos" },
  { name: "Alfaiataria & Casacos", path: "/produtos" },
  { name: "Calçados & Sneakers", path: "/produtos" },
  { name: "Acessórios & Couro", path: "/produtos" },
  { name: "Ofertas da Estação", path: "/produtos", isHot: true }
];

// Submenu de Moda Masculina
const menItems = ["Camisetas & Polos", "Calças Alfaiataria & Jeans", "Calçados & Botas", "Relógios & Óculos", "Bermudas & Shorts", "Jaquetas & Casacos"];

// Submenu de Moda Geral
const fashionItems = ["Coleção Feminina", "Coleção Masculina", "Linho Puro & Seda", "Moda Streetwear", "Ateliê & Sob Medida"];

const Navigation = () => {
  const [isOpenCategoryPanel, setIsOpenCategoryPanel] = useState(false);

  const openCategoryPanel = () => {
    setIsOpenCategoryPanel(!isOpenCategoryPanel);
  };

  return (
    <>
      <nav className="py-1 bg-cream border-t border-cream-dark/60 hidden md:block">
        <div className="w-[95%] max-w-[1440px] mx-auto flex items-center justify-between gap-4 font-[600] text-[13px]">

          {/* Botão Compre por Categorias */}
          <div className="w-[20%] max-w-[210px]">
            <Button 
              className="!text-white !bg-midnight hover:!bg-walnut gap-2.5 w-full !normal-case !py-2 !px-4 !rounded-full !font-bold !text-xs shadow-sm transition-all duration-200" 
              onClick={openCategoryPanel}
            >
              <HiOutlineMenuAlt1 className="text-[17px] text-gold" />
              <span>Categorias</span>
              <LiaAngleDownSolid className="text-[12px] ml-auto" />
            </Button>
          </div>

          {/* Menu principal */}
          <div className="flex-1 flex justify-center">
            <ul className="flex items-center gap-6 lg:gap-8 nav">

              <li className="list-none">
                <Link to="/" className="link underline-grow text-[13px] font-[600] text-midnight-soft">
                  Início
                </Link>
              </li>

              {/* Moda com submenu */}
              <li className="list-none relative group py-2">
                <Link to="/produtos" className="link underline-grow text-[13px] font-[600] text-midnight-soft flex items-center gap-1">
                  <span>Coleções</span>
                  <LiaAngleDownSolid className="text-[11px] group-hover:rotate-180 transition-transform duration-300 text-sand-taupe" />
                </Link>

                <div className="submenu absolute top-[120%] left-0 min-w-[230px] bg-white shadow-xl rounded-2xl hidden group-hover:block animate-scale-reveal group-hover:top-[100%] z-50 py-2 border border-cream-dark">
                  <ul>
                    {/* Masculino com submenu cascata */}
                    <li className="list-none w-full relative group/men">
                      <Button className="!text-midnight-soft w-full !text-left !justify-between !px-4 !py-2.5 !rounded-none hover:!bg-cream hover:!text-amber !normal-case text-xs font-semibold">
                        <span>Masculino</span>
                        <IoIosArrowForward className="text-[13px] text-sand-taupe" />
                      </Button>

                      <div className="submenu absolute top-0 left-[100%] min-w-[210px] bg-white shadow-xl rounded-2xl hidden group-hover/men:block animate-scale-reveal z-50 py-2 border border-cream-dark">
                        <ul>
                          {menItems.map((item) => (
                            <li className="list-none w-full" key={item}>
                              <Link
                                to="/produtos"
                                className="block w-full px-4 py-2 text-xs text-walnut-light hover:bg-cream hover:text-amber transition"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>

                    {/* Demais itens de Moda */}
                    {fashionItems.map((item) => (
                      <li className="list-none w-full" key={item}>
                        <Link to="/produtos" className="block w-full px-4 py-2 text-xs text-walnut-light hover:bg-cream hover:text-amber transition">
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>

              {/* Links simples restantes */}
              {simpleLinks.map((item) => (
                <li className="list-none" key={item.name}>
                  <Link 
                    to={item.path} 
                    className={`link underline-grow text-[13px] font-[600] flex items-center gap-1.5 ${
                      item.isHot 
                        ? 'text-amber hover:text-[#8D4723]' 
                        : 'text-midnight-soft'
                    }`}
                  >
                    {item.isHot && <FaTag className="text-[10px] text-amber animate-pulse-glow" />}
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* Destaque Frete */}
          <div className="w-[18%] text-right shrink-0">
            <p className="text-[12px] font-[600] text-walnut-light flex items-center justify-end gap-1.5 mb-0 whitespace-nowrap">
              <IoIosRocket className="text-[16px] text-gold" />
              <span>Envio Express Brasil</span>
            </p>
          </div>
        </div>
      </nav>

      <CategoryPanel
        openCategoryPanel={openCategoryPanel}
        isOpenCategoryPanel={isOpenCategoryPanel}
      />
    </>
  );
};

export default Navigation;