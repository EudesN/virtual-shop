import { useState } from 'react';
import { FaEnvelope, FaShieldAlt } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <section className="newsletter py-6 my-2">
      <div className="w-[95%] max-w-[1440px] mx-auto">
        <div className="relative bg-dark-atmospheric rounded-3xl px-8 py-8 sm:px-12 sm:py-10 overflow-hidden">
          
          {/* Subtle corner glow */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gold/8 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Left: Headline */}
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-cream text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight uppercase">
                Fique por dentro dos nossos últimos lançamentos
              </h2>
              <p className="text-sand-taupe text-xs sm:text-sm mt-2 font-light max-w-lg">
                Receba convites antecipados, prévias de lookbook e benefícios exclusivos do Círculo Clothes Store.
              </p>
            </div>

            {/* Right: Form */}
            <div className="w-full lg:w-auto lg:min-w-[380px] shrink-0">
              {subscribed ? (
                <div className="bg-teal/30 border border-teal-light/30 text-teal-light px-6 py-3.5 rounded-full text-center text-xs font-semibold animate-fade-in">
                  ✓ Inscrição confirmada! Você receberá nossas novidades.
                </div>
              ) : (
                <form 
                  className="flex flex-col sm:flex-row gap-2.5" 
                  onSubmit={handleSubmit}
                >
                  <div className="relative flex-1">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-taupe text-sm z-10" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Digite seu melhor e-mail..." 
                      className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/10 border border-gold/20 text-cream placeholder-sand-stone/60 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-transparent text-xs font-medium backdrop-blur-sm"
                      required
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="shimmer-gold py-3.5 px-7 rounded-full text-midnight font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap hover:shadow-gold transition-shadow duration-300"
                  >
                    <span>Inscrever-se</span>
                    <FiArrowUpRight className="text-sm" />
                  </button>
                </form>
              )}

              <p className="text-sand-taupe/60 text-[10px] mt-2.5 flex items-center gap-1.5 font-medium lg:justify-end">
                <FaShieldAlt className="text-[9px]" /> Sem spam. Cancele a qualquer momento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

