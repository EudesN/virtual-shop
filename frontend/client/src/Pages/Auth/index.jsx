import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaShieldAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

export const Auth = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Decide initial mode based on route ('login', 'register', 'verify')
  const isRegisterRoute = location.pathname === '/register';
  const isVerifyRoute = location.pathname === '/verify-email';

  const [mode, setMode] = useState(
    isVerifyRoute ? 'verify' : isRegisterRoute ? 'register' : 'login'
  );

  // Form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  
  // 6-digit OTP code state
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const otpInputRefs = useRef([]);

  const [showPassword, setShowPassword] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const [forgotPasswordModal, setForgotPasswordModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Resend code countdown timer
  const [resendTimer, setResendTimer] = useState(30);
  const canResend = resendTimer === 0;

  useEffect(() => {
    if (mode !== 'verify' || resendTimer <= 0) return;
    const interval = setInterval(() => {
      setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [mode, resendTimer]);

  // Focus first OTP input when entering verify mode
  useEffect(() => {
    if (mode === 'verify') {
      setResendTimer(30);
      const timer = setTimeout(() => {
        if (otpInputRefs.current[0]) {
          otpInputRefs.current[0].focus();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [mode]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;

    setFeedbackMessage({
      type: 'success',
      text: 'Login realizado com sucesso! Redirecionando...'
    });

    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!registerName || !registerEmail || !registerPassword) return;

    setFeedbackMessage({
      type: 'info',
      text: 'Código de verificação enviado! Por favor, confirme seu e-mail.'
    });

    setTimeout(() => {
      setFeedbackMessage(null);
      setMode('verify');
    }, 1000);
  };

  // OTP 6-digits handling
  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only single last char
    setOtp(newOtp);

    // Auto advance focus to next input
    if (value && index < 5 && otpInputRefs.current[index + 1]) {
      otpInputRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1].focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split('');
      setOtp(digits);
      if (otpInputRefs.current[5]) {
        otpInputRefs.current[5].focus();
      }
    }
  };

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    const fullCode = otp.join('');
    if (fullCode.length < 6) {
      alert('Por favor, preencha os 6 dígitos do código de verificação.');
      return;
    }

    setFeedbackMessage({
      type: 'success',
      text: 'E-mail verificado com sucesso! Sua conta foi ativada. Redirecionando...'
    });

    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  const handleResendCode = () => {
    if (!canResend) return;
    setResendTimer(30);
    setOtp(['', '', '', '', '', '']);
    alert(`Novo código de verificação enviado para: ${registerEmail || 'seu e-mail'}`);
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;

    alert(`Instruções de redefinição de senha foram enviadas para: ${forgotEmail}`);
    setForgotPasswordModal(false);
    setForgotEmail('');
  };

  const handleCancel = () => {
    navigate('/');
  };

  const currentEmail = registerEmail || 'seuemail@exemplo.com';

  return (
    <div className="min-h-screen flex w-full bg-cream">
      
      {/* LEFT SIDE: Deep atmospheric branding panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-dark-atmospheric editorial-grain relative flex-col justify-center items-center p-12 text-center overflow-hidden">
        <h1 className="font-display text-cream text-[clamp(3rem,5vw,5rem)] animate-fade-in-up stagger-2 leading-none">
          Clothes Store
        </h1>
        <p className="font-serif italic text-gold-light text-xl mt-4 animate-fade-in-up stagger-3">
          Curadoria & Elegância Atemporal
        </p>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent mt-8 animate-float"></div>
      </div>

      {/* RIGHT SIDE: Form area */}
      <div className="w-full lg:w-[55%] flex flex-col justify-between py-8 px-4 sm:px-8 bg-cream">
        
        {/* Dedicated Clean Minimal Header */}
        <header className="w-full max-w-lg mx-auto flex items-center justify-between pb-6 border-b border-cream-dark">
          <Link to="/" className="inline-block group lg:hidden">
            <div className="flex flex-col">
              <span className="font-editorial text-2xl sm:text-3xl font-extrabold tracking-tight text-midnight group-hover:text-amber transition-colors leading-none">
                Clothes Store
              </span>
              <span className="text-[9px] font-bold tracking-[0.25em] text-sand-taupe uppercase block mt-0.5">
                Virtual Shop
              </span>
            </div>
          </Link>
          <div className="hidden lg:block"></div>

          <Link 
            to="/"
            className="text-xs font-bold text-walnut-light hover:text-amber transition-colors"
          >
            &larr; Voltar para a Loja
          </Link>
        </header>

        {/* Main Form Center Box */}
        <main className="w-full max-w-lg mx-auto my-8 flex-1 flex flex-col justify-center">
          
          {/* Toast / Feedback Alert */}
          {feedbackMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-teal text-cream flex items-center gap-3 border border-teal-light/30 shadow-lg animate-fade-in text-xs font-bold">
              <span className="w-6 h-6 rounded-full bg-teal-light text-teal flex items-center justify-center text-xs font-black">✓</span>
              <span>{feedbackMessage.text}</span>
            </div>
          )}

          {/* Main Auth Card */}
          <div className="bg-white p-7 sm:p-10 rounded-4xl border border-cream-dark shadow-warm-lg relative animate-slide-right">
            
            {/* ===================== 1. EMAIL VERIFY SCREEN ===================== */}
            {mode === 'verify' && (
              <form onSubmit={handleVerifySubmit} className="space-y-6">
                <div className="text-center mb-2">
                  <div className="w-14 h-14 rounded-2xl bg-cream text-amber flex items-center justify-center mx-auto mb-3 border border-cream-dark">
                    <FaEnvelope className="text-2xl" />
                  </div>
                  
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight whitespace-nowrap tracking-tight leading-tight">
                    Verifique seu e-mail
                  </h2>
                  
                  <p className="text-xs text-walnut-light mt-2 font-light leading-relaxed">
                    Enviamos um código de segurança de 6 dígitos para o e-mail:
                  </p>
                  <div className="mt-1.5 inline-block bg-cream px-3.5 py-1 rounded-full border border-cream-dark">
                    <span className="text-xs font-extrabold text-midnight">{currentEmail}</span>
                  </div>
                </div>

                {/* 6-Digit OTP Inputs */}
                <div>
                  <label className="block text-center font-sans text-midnight uppercase tracking-wider text-xs font-bold mb-3">
                    Insira o código de 6 dígitos
                  </label>
                  
                  <div className="flex items-center justify-center gap-2 sm:gap-2.5" onPaste={handleOtpPaste}>
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => (otpInputRefs.current[idx] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e.target.value ? e : e)}
                        className="w-11 h-13 sm:w-12 sm:h-14 text-center font-display text-xl sm:text-2xl font-black bg-cream border-2 border-cream-dark rounded-2xl text-midnight focus:bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-midnight-soft hover:bg-amber text-white font-extrabold text-xs uppercase tracking-widest rounded-full transition-all duration-500 shadow-warm active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <FaCheckCircle className="text-sm" />
                    <span>Verificar E-mail</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-cream-warm text-center space-y-2">
                  <p className="text-xs text-sand-taupe">
                    Não recebeu o código?{' '}
                    {canResend ? (
                      <button
                        type="button"
                        onClick={handleResendCode}
                        className="text-amber hover:text-gold font-bold hover:underline cursor-pointer transition-colors"
                      >
                        Reenviar código
                      </button>
                    ) : (
                      <span className="font-semibold text-walnut-light">
                        Reenviar em {resendTimer}s
                      </span>
                    )}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => setMode('register')}
                      className="text-[11px] text-walnut-light hover:text-amber font-bold underline cursor-pointer transition-colors"
                    >
                      Alterar endereço de e-mail
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* ===================== 2. LOGIN FORM ===================== */}
            {mode === 'login' && (
              <div>
                <div className="text-center mb-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight">
                    Acesse sua conta
                  </h2>
                  <p className="text-xs text-sand-taupe mt-1.5 font-light">
                    Insira suas credenciais para gerenciar pedidos e coleções.
                  </p>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block font-sans text-midnight uppercase tracking-wider text-xs font-bold mb-1.5">
                      Email
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="seuemail@exemplo.com"
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-full bg-cream border border-cream-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-xs font-medium text-midnight transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-midnight uppercase tracking-wider text-xs font-bold mb-1.5">
                      Senha
                    </label>
                    <div className="relative">
                      <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full pl-11 pr-11 py-3 rounded-full bg-cream border border-cream-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-xs font-medium text-midnight transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-sand-taupe hover:text-midnight cursor-pointer"
                      >
                        {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                      </button>
                    </div>

                    <div className="mt-2 text-right">
                      <button
                        type="button"
                        onClick={() => setForgotPasswordModal(true)}
                        className="text-xs text-amber hover:text-gold font-semibold hover:underline cursor-pointer transition-colors"
                      >
                        Esqueceu a senha?
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:flex-1 py-3.5 bg-midnight-soft hover:bg-amber text-white font-extrabold text-xs uppercase tracking-wider rounded-full transition-all duration-500 shadow-warm active:scale-98 cursor-pointer"
                    >
                      Entrar
                    </button>
                    
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="w-full sm:w-auto px-6 py-3.5 bg-cream hover:bg-cream-dark text-midnight font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-200 border border-cream-dark active:scale-98 cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>

                  <div className="pt-4 text-center border-t border-cream-warm mt-6">
                    <p className="text-xs text-walnut-light">
                      Não cadastrado?{' '}
                      <button
                        type="button"
                        onClick={() => { setMode('register'); setFeedbackMessage(null); }}
                        className="text-amber hover:text-gold-dark font-bold hover:underline cursor-pointer transition-colors"
                      >
                        Cadastre-se
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            )}

            {/* ===================== 3. REGISTER FORM ===================== */}
            {mode === 'register' && (
              <div>
                <div className="text-center mb-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight">
                    Registrar uma nova conta
                  </h2>
                  <p className="text-xs text-sand-taupe mt-1.5 font-light">
                    Junte-se ao nosso atelier e aproveite benefícios exclusivos.
                  </p>
                </div>

                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div>
                    <label className="block font-sans text-midnight uppercase tracking-wider text-xs font-bold mb-1.5">
                      Nome completo
                    </label>
                    <div className="relative">
                      <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                      <input
                        type="text"
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        placeholder="Seu nome completo"
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-full bg-cream border border-cream-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-xs font-medium text-midnight transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-midnight uppercase tracking-wider text-xs font-bold mb-1.5">
                      Email
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                      <input
                        type="email"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        placeholder="seuemail@exemplo.com"
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-full bg-cream border border-cream-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-xs font-medium text-midnight transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-midnight uppercase tracking-wider text-xs font-bold mb-1.5">
                      Senha
                    </label>
                    <div className="relative">
                      <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        placeholder="Mínimo de 6 caracteres"
                        required
                        minLength={6}
                        className="w-full pl-11 pr-11 py-3 rounded-full bg-cream border border-cream-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-xs font-medium text-midnight transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-sand-taupe hover:text-midnight cursor-pointer"
                      >
                        {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:flex-1 py-3.5 bg-midnight-soft hover:bg-amber text-white font-extrabold text-xs uppercase tracking-wider rounded-full transition-all duration-500 shadow-warm active:scale-98 cursor-pointer"
                    >
                      Registrar
                    </button>
                    
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="w-full sm:w-auto px-6 py-3.5 bg-cream hover:bg-cream-dark text-midnight font-bold text-xs uppercase tracking-wider rounded-full transition-all duration-200 border border-cream-dark active:scale-98 cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>

                  <div className="pt-4 text-center border-t border-cream-warm mt-6">
                    <p className="text-xs text-walnut-light">
                      Já possui uma conta?{' '}
                      <button
                        type="button"
                        onClick={() => { setMode('login'); setFeedbackMessage(null); }}
                        className="text-amber hover:text-gold-dark font-bold hover:underline cursor-pointer transition-colors"
                      >
                        Login
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            )}

            <div className="mt-8 flex items-center justify-center gap-1.5 text-[11px] text-sand-taupe">
              <FaShieldAlt className="text-teal" />
              <span>Dados 100% protegidos e criptografados (LGPD)</span>
            </div>

          </div>

        </main>

        <footer className="w-full max-w-lg mx-auto pt-6 text-center text-[11px] text-sand-taupe border-t border-cream-dark mt-auto">
          &copy; 2026 Clothes Store. Todos os direitos reservados.
        </footer>

      </div>

      {/* Modal: Esqueceu a Senha */}
      {forgotPasswordModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white p-6 sm:p-8 rounded-4xl max-w-md w-full border border-cream-dark shadow-warm-xl relative animate-scale-reveal">
            <h3 className="font-display text-xl font-bold text-midnight mb-2">Recuperar Senha</h3>
            <p className="text-xs text-sand-taupe mb-4 font-light leading-relaxed">
              Digite o endereço de e-mail associado à sua conta. Enviaremos um link seguro para redefinição.
            </p>
            
            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-taupe text-xs" />
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-cream border border-cream-dark focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold text-xs font-medium text-midnight"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full sm:flex-1 py-3 bg-midnight-soft hover:bg-amber text-white font-bold text-xs rounded-full transition-colors duration-500 shadow-warm cursor-pointer"
                >
                  Enviar Instruções
                </button>
                <button
                  type="button"
                  onClick={() => setForgotPasswordModal(false)}
                  className="w-full sm:w-auto px-5 py-3 bg-cream hover:bg-cream-dark text-midnight font-bold text-xs rounded-full transition-colors cursor-pointer border border-cream-dark"
                >
                  Fechar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Auth;



