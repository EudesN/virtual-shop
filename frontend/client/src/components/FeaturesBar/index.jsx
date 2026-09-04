
import { FaShippingFast, FaUndoAlt, FaShieldAlt, FaHeadset } from 'react-icons/fa';

const features = [
  {
    icon: <FaShippingFast className="text-xl text-gold" />,
    title: 'Frete Cortesia Brasil',
    description: 'Em compras selecionadas acima de R$ 199'
  },
  {
    icon: <FaUndoAlt className="text-xl text-gold" />,
    title: 'Devolução & Troca Fácil',
    description: 'Até 30 dias com logística reversa'
  },
  {
    icon: <FaShieldAlt className="text-xl text-gold" />,
    title: 'Autenticidade Garantida',
    description: 'Peças 100% originais com nota fiscal'
  },
  {
    icon: <FaHeadset className="text-xl text-gold" />,
    title: 'Concierge & Atendimento',
    description: 'Suporte dedicado e consultoria de estilo'
  }
];

export const FeaturesBar = () => {
  return (
    <section className="featuresBar py-4 my-2">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-warm-radial p-5 rounded-3xl border border-cream-dark">
          {features.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3.5 p-3 rounded-2xl bg-cream hover-lift transition-all duration-200 border border-white/60 shadow-warm animate-fade-in-up stagger-${idx + 1}`}
            >
              <div className="w-11 h-11 rounded-2xl bg-cream border border-cream-dark flex items-center justify-center shrink-0 shadow-xs">
                {item.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold text-midnight font-display leading-tight">
                  {item.title}
                </h4>
                <p className="text-[11px] text-walnut-light mt-0.5 font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesBar;
