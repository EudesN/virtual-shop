import { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { IoMdClose } from "react-icons/io";
import { Button } from '@mui/material';
import { TbPlus, TbMinus } from "react-icons/tb";
import { FaTshirt, FaShoePrints, FaShoppingBag, FaMagic, FaGem } from "react-icons/fa";
import { Link } from 'react-router-dom';

const CategoryPanel = (props) => {
  const [openedCategory, setOpenedCategory] = useState(null);
  const [openedSubCategory, setOpenedSubCategory] = useState(null);

  const toggleCategory = (categoryName) => {
    if (openedCategory === categoryName) {
      setOpenedCategory(null);
      setOpenedSubCategory(null); 
    } else {
      setOpenedCategory(categoryName);
    }
  };

  const toggleSubCategory = (subCategoryName) => {
    if (openedSubCategory === subCategoryName) {
      setOpenedSubCategory(null);
    } else {
      setOpenedSubCategory(subCategoryName);
    }
  };

  const categories = [
    {
      name: "Moda & Vestuário",
      icon: <FaTshirt className="text-amber" />,
      children: [
        {
          name: "Roupas Masculinas",
          children: ["Camisetas", "Camisas Polo", "Calças Alfaiataria", "Bermudas", "Jaquetas & Casacos"]
        },
        {
          name: "Roupas Femininas",
          children: ["Vestidos & Sedas", "Blusas & Tops", "Calças Fluidas", "Saias", "Blazers & Casacos"]
        },
        "Linho Puro",
        "Moda Praia & Resort",
        "Alta Costura"
      ]
    },
    {
      name: "Calçados & Sneakers",
      icon: <FaShoePrints className="text-amber" />,
      children: [
        {
          name: "Tênis",
          children: ["Sneakers Premium", "Performance & Treino", "Chuteiras", "Streetwear"]
        },
        "Sapatos Sociais em Couro",
        "Botas & Coturnos",
        "Sandálias & Mules"
      ]
    },
    {
      name: "Bolsas & Malas",
      icon: <FaShoppingBag className="text-amber" />,
      children: ["Mochilas em Couro", "Bolsas Estruturadas", "Malas de Viagem", "Carteiras & Porta-Cartões"]
    },
    {
      name: "Perfumaria & Cuidados",
      icon: <FaMagic className="text-amber" />,
      children: ["Perfumes Nicho", "Skincare Facial", "Velas Aromáticas & Casa", "Óleos Essenciais"]
    },
    {
      name: "Acessórios & Joias",
      icon: <FaGem className="text-amber" />,
      children: ["Relógios Analógicos", "Óculos de Sol Retrô", "Joias em Prata 925", "Cintos & Lenços"]
    }
  ];

  const DrawerList = (
    <Box sx={{ width: 320 }} role="presentation" className="p-5 bg-cream h-full overflow-y-auto font-sans">
      <div className='flex items-center justify-between pb-4 border-b border-cream-dark mb-4'>
        <div className="flex flex-col">
          <h3 className='text-base font-extrabold text-midnight-soft uppercase tracking-wider'>
            Categorias
          </h3>
          <span className="text-[11px] text-sand-taupe">Curadoria Clothes Store '26</span>
        </div>
        <button 
          onClick={props.openCategoryPanel} 
          className="w-8 h-8 rounded-full bg-[#F2EFE9] flex items-center justify-center text-walnut-light hover:text-midnight-soft hover:bg-[#EAE5DF] transition cursor-pointer"
        >
          <IoMdClose className="text-lg" />
        </button>
      </div>

      <div className='scroll'>
        <ul className="w-full space-y-1.5">
          {categories.map((category) => (
            <li key={category.name} className="list-none flex flex-col w-full">
              <Button
                className="w-full !text-midnight-soft !justify-between !px-3.5 !py-2.5 !rounded-2xl hover:!bg-[#F2EFE9] hover:!text-amber !normal-case text-xs font-bold"
                onClick={() => toggleCategory(category.name)}
              >
                <span className="flex items-center gap-2.5">
                  {category.icon}
                  {category.name}
                </span>
                {openedCategory === category.name ? (
                  <TbMinus className="text-[16px] text-amber" />
                ) : (
                  <TbPlus className="text-[16px] text-sand-taupe" />
                )}
              </Button>

              {openedCategory === category.name && (
                <ul className="submenu pl-5 pr-2 py-2 flex flex-col gap-1 w-full bg-gray-50/80 rounded-xl my-1 border border-gray-100">
                  {category.children.map((item, index) => {
                    if (typeof item === 'object') {
                      return (
                        <li key={index} className="list-none flex flex-col w-full">
                          <Button
                            className="w-full !text-gray-700 !justify-between !px-2 !py-1.5 !normal-case text-xs font-semibold"
                            onClick={() => toggleSubCategory(item.name)}
                          >
                            <span>{item.name}</span>
                            {openedSubCategory === item.name ? (
                              <TbMinus className="text-sm text-amber" />
                            ) : (
                              <TbPlus className="text-sm text-gray-400" />
                            )}
                          </Button>

                          {openedSubCategory === item.name && (
                            <ul className="pl-3 py-1.5 flex flex-col gap-2 w-full border-l-2 border-gold ml-2">
                              {item.children.map((subItem, subIndex) => (
                                <li key={subIndex} className="list-none">
                                  <Link
                                    to="/"
                                    onClick={props.openCategoryPanel}
                                    className="text-xs text-gray-600 hover:text-amber transition block py-0.5"
                                  >
                                    {subItem}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    }
                    return (
                      <li key={index} className="list-none">
                        <Link
                          to="/"
                          onClick={props.openCategoryPanel}
                          className="text-xs font-medium text-gray-700 hover:text-amber transition block px-2 py-1.5 rounded-lg hover:bg-white"
                        >
                          {item}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Box>
  );

  return (
    <Drawer open={props.isOpenCategoryPanel} onClose={props.openCategoryPanel}>
      {DrawerList}
    </Drawer>
  );
};

export default CategoryPanel;