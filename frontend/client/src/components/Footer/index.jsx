
import { Link } from 'react-router-dom';
import { 
  FaInstagram, 
  FaTiktok, 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcApplePay,
  FaLock,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { FaPix } from 'react-icons/fa6';
import { SiMercadopago } from 'react-icons/si';

export const Footer = () => {
  return (
    <footer className="bg-midnight editorial-grain relative pt-16 pb-8 border-t border-cream-dark">
      <div className="gold-line absolute top-0 left-0 w-full h-[2px]" />
      <div className="w-[95%] max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Coluna 1 - Sobre & Redes */}
          <div>
            <Link to="/" className="inline-block mb-3">
              <div className="flex flex-col">
                <span className="font-display text-3xl font-black tracking-tight text-cream leading-none">
                  Clothes Store
                </span>
                <span className="text-[9px] font-bold tracking-[0.25em] text-sand-taupe uppercase">
                  Virtual Shop & Co.
                </span>
              </div>
            </Link>
            <p className="text-sand-taupe text-xs leading-relaxed mb-6 font-light">
              Plataforma de moda de autor e lifestyle contemporâneo. Peças com matérias-primas nobres, cortes de alfaiataria e conforto natural.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-midnight-soft flex items-center justify-center text-sand-stone hover:text-gold transition-colors duration-300"
              >
                <FaInstagram size={14} />
              </a>
              <a 
                href="#" 
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-midnight-soft flex items-center justify-center text-sand-stone hover:text-gold transition-colors duration-300"
              >
                <FaTiktok size={13} />
              </a>
            </div>
          </div>

          {/* Coluna 2 - Links Institucionais */}
          <div>
            <h4 className="font-serif uppercase tracking-[0.15em] text-gold text-xs font-bold mb-5">
              Empresa
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li><Link to="/" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Sobre a Clothes Store</Link></li>
              <li><Link to="/help-center" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Studio Philosophy</Link></li>
              <li><Link to="/produtos" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Coleção '26</Link></li>
              <li><Link to="/produtos" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Ateliês Parceiros</Link></li>
              <li><Link to="/" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Sustentabilidade & Fibras</Link></li>
            </ul>
          </div>

          {/* Coluna 3 - Atendimento e Políticas */}
          <div>
            <h4 className="font-serif uppercase tracking-[0.15em] text-gold text-xs font-bold mb-5">
              Atendimento & Suporte
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li><Link to="/help-center" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Central de Ajuda</Link></li>
              <li><Link to="/help-center" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Rastreamento de Pedido</Link></li>
              <li><Link to="/help-center" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Trocas & Devoluções Grátis</Link></li>
              <li><Link to="/help-center" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Guia de Medidas & Tamanhos</Link></li>
              <li><Link to="/help-center" className="text-sand-stone hover:text-gold transition-colors duration-300 text-xs">Termos & Privacidade LGPD</Link></li>
            </ul>
          </div>

          {/* Coluna 4 - Fale Conosco */}
          <div>
            <h4 className="font-serif uppercase tracking-[0.15em] text-gold text-xs font-bold mb-5">
              Concierge & Contato
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-sand-stone text-xs hover:text-gold transition-colors duration-300">
                <FaMapMarkerAlt className="mt-0.5 shrink-0" />
                <span>Alameda Gabriel Monteiro da Silva, Jardins - São Paulo</span>
              </li>
              <li className="flex items-center gap-2.5 text-sand-stone text-xs hover:text-gold transition-colors duration-300">
                <FaEnvelope className="shrink-0" />
                <span>concierge@clothesstore.com.br</span>
              </li>
              <li className="flex items-center gap-2.5 text-sand-stone text-xs hover:text-gold transition-colors duration-300">
                <FaPhoneAlt className="shrink-0" />
                <span>(11) 3040-9000 / 0800 888 0000</span>
              </li>
              <li className="text-[11px] text-sand-taupe mt-1 font-medium">
                Segunda a Sexta: 09h às 19h | Sábados: 10h às 16h
              </li>
            </ul>
          </div>
        </div>

        {/* Linha Final: Copyright, Selos e Métodos de Pagamento */}
        <div className="pt-8 pb-4 bg-midnight-warm px-6 rounded-2xl border border-cream-dark/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[11px] text-sand-taupe text-center md:text-left">
            &copy; 2026 Clothes Store. Todos os direitos reservados. CNPJ: 00.000.000/0001-00.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-5 text-sand-taupe">
            {/* Pagamentos */}
            <div className="flex items-center gap-3 text-xl">
              <FaPix className="text-teal hover:scale-110 transition-transform" title="Pix" />
              <FaCcVisa className="hover:text-cream hover:scale-110 transition-transform" title="Visa" />
              <FaCcMastercard className="hover:text-amber hover:scale-110 transition-transform" title="Mastercard" />
              <FaCcApplePay className="hover:text-cream hover:scale-110 transition-transform" title="Apple Pay" />
              <SiMercadopago className="hover:text-[#009ee3] hover:scale-110 transition-transform" title="Mercado Pago" />
            </div>

            <div className="h-4 w-[1px] bg-cream-dark/20 hidden sm:block" />

            {/* Selos de Segurança */}
            <div className="flex items-center gap-2 text-[11px] font-semibold text-teal-light bg-midnight-soft px-3 py-1.5 rounded-full border border-cream-dark/10">
              <FaLock className="text-[10px]" />
              <span>Checkout 100% Criptografado</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
