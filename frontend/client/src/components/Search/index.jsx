import { useState } from "react";
import Button from '@mui/material/Button';
import { IoSearchSharp, IoCloseCircle } from "react-icons/io5";

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <form 
      className="searchBox w-full h-[44px] bg-cream-warm hover:bg-cream-dark focus-within:bg-white focus-within:ring-2 focus-within:ring-amber/30 rounded-full flex items-center px-4 border border-cream-dark transition-all duration-300 shadow-inner/10"
      onSubmit={(e) => e.preventDefault()}
    >
      <IoSearchSharp className="text-sand-taupe text-[18px] mr-2 shrink-0" />
      <input 
        type='text' 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Buscar por roupas, alfaiataria, calçados e coleções..." 
        className="flex-1 h-[36px] focus:outline-none bg-transparent text-[13px] md:text-[14px] text-midnight placeholder:text-sand-taupe font-medium"
      />

      {searchTerm && (
        <button 
          type="button" 
          onClick={() => setSearchTerm("")}
          className="text-sand-taupe hover:text-midnight mr-2"
        >
          <IoCloseCircle size={18} />
        </button>
      )}

      <Button 
        type="submit"
        className="!min-w-[32px] !w-[32px] !h-[32px] !rounded-full !bg-walnut hover:!bg-midnight-soft !text-white !p-0 shadow-sm transition-transform active:scale-95"
      >
        <IoSearchSharp size={16} />
      </Button>
    </form>
  );
};

export default Search;
 