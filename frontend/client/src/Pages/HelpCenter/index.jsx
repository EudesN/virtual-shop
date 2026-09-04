
import { Link } from "react-router-dom";
import { FaSearch, FaTruck, FaUndo, FaShieldAlt, FaCreditCard, FaHeadset, FaChevronRight } from "react-icons/fa";
import Footer from "../../components/Footer";

const helpTopics = [
  {
    icon: <FaTruck className="text-xl text-amber" />,
    title: "Envios & Entregas",
    desc: "Acompanhe pedidos, prazos e frete cortesia"
  },
  {
    icon: <FaUndo className="text-xl text-amber" />,
    title: "Trocas & Devoluções",
    desc: "Processo simples em até 30 dias com logística reversa"
  },
  {
    icon: <FaCreditCard className="text-xl text-amber" />,
    title: "Pagamentos & Concierge",
    desc: "PIX, cartões de crédito e faturamento corporativo"
  },
  {
    icon: <FaShieldAlt className="text-xl text-amber" />,
    title: "Curadoria & Autenticidade",
    desc: "Certificados de origem e procedência garantida"
  }
];

const faqs = [
  {
    q: "Qual é o prazo médio de entrega para pedidos do Atelier?",
    a: "Para capitais e regiões metropolitanas, o prazo é de 2 a 4 dias úteis em transporte segurado e embalagem especial."
  },
  {
    q: "Como solicitar a troca ou ajuste de uma peça?",
    a: "Basta acessar seu perfil ou entrar em contato com nosso Concierge. Disponibilizamos código de postagem sem custo adicional."
  },
  {
    q: "As coleções possuem tiragem limitada?",
    a: "Sim! Trabalhamos com produção consciente em pequenas tiragens para garantir acabamento impecável e exclusividade."
  }
];

const HelpCenter = () => {
  return (
    <div className="bg-cream min-h-screen pt-8">
      <div className="w-[95%] max-w-5xl mx-auto pb-14 animate-fade-in-up">
        {/* Header Banner */}
        <div className="bg-dark-atmospheric editorial-grain relative text-cream rounded-4xl p-8 md:p-14 text-center shadow-xl mb-10 border border-walnut">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-sand block mb-2 relative z-10 animate-fade-in">
            Clothes Store Concierge
          </span>
          <h1 className="font-editorial text-3xl md:text-5xl font-extrabold mb-3 relative z-10 animate-fade-in">Como podemos ajudar você?</h1>
          <p className="text-sand-stone text-xs md:text-sm max-w-xl mx-auto mb-8 font-light relative z-10 animate-fade-in">
            Tire suas dúvidas sobre coleções, entregas e alfaiataria ou converse diretamente com nossa equipe.
          </p>

          <div className="relative max-w-xl mx-auto z-10 animate-fade-in stagger-1">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-sand-taupe text-sm" />
            <input 
              type="text" 
              placeholder="Digite sua dúvida (ex: rastreamento, tecidos, medidas)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white text-midnight placeholder-sand-taupe focus:outline-none focus:ring-2 focus:ring-sand text-xs font-semibold shadow-md"
            />
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12 animate-fade-in-up stagger-2">
          {helpTopics.map((topic, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-cream-dark shadow-xs hover-lift cursor-pointer group">
              <div className="w-11 h-11 rounded-2xl bg-cream flex items-center justify-center mb-4 group-hover:scale-105 transition-transform border border-cream-dark">
                {topic.icon}
              </div>
              <h3 className="text-xs font-bold text-midnight mb-1">{topic.title}</h3>
              <p className="text-[11px] text-sand-taupe leading-relaxed font-light">{topic.desc}</p>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-white p-8 rounded-3xl border border-cream-dark shadow-warm mb-10 animate-fade-in-up stagger-3">
          <h2 className="font-editorial text-xl font-extrabold text-midnight mb-6">Dúvidas Frequentes</h2>
          <div className="divide-y divide-cream-warm">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4 hover:bg-cream/50 transition-colors -mx-4 px-4 rounded-xl">
                <h4 className="text-xs md:text-sm font-bold text-midnight mb-1.5 flex items-center gap-2">
                  <FaChevronRight className="text-[10px] text-amber" />
                  {faq.q}
                </h4>
                <p className="text-xs text-walnut-light pl-4 font-light leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Concierge CTA */}
        <div className="bg-cream border border-cream-dark rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in-up stagger-4 shadow-warm-lg">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-11 h-11 rounded-2xl bg-midnight-soft text-white flex items-center justify-center text-lg shrink-0">
              <FaHeadset />
            </div>
            <div>
              <h4 className="text-xs font-bold text-midnight">Atendimento Personalizado</h4>
              <p className="text-[11px] text-sand-taupe font-medium">Nossa equipe de atendimento e consultoria está disponível via WhatsApp e e-mail.</p>
            </div>
          </div>
          <Link to="/" className="px-6 py-2.5 bg-midnight-soft hover:bg-amber text-white font-bold rounded-full text-xs transition-colors whitespace-nowrap shadow-warm cursor-pointer">
            Falar com Concierge
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HelpCenter;