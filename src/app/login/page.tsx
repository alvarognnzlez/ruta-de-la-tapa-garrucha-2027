'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { registerUser, loginUser, requestPasswordReset } from '@/app/actions/auth';
import { FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';

export default function LoginPage() {
  const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setMessage({ type: '', text: '' });
    
    try {
      let response;
      if (view === 'login') {
        response = await loginUser(formData);
      } else if (view === 'register') {
        response = await registerUser(formData);
      } else {
        response = await requestPasswordReset(formData);
      }

      if (response.error) {
        setMessage({ type: 'error', text: response.error });
      } else if (response.success) {
        setMessage({ type: 'success', text: response.message || 'Operación exitosa' });
        // Si tuvo éxito el reset, no cambiamos de vista para que el usuario lea el aviso
      }
    } catch (e) {
      setMessage({ type: 'error', text: 'Error inesperado.' });
    } finally {
      setLoading(false);
    }
  }

  const isLogin = view === 'login';
  const isRegister = view === 'register';
  const isForgot = view === 'forgot';

  return (
    <main className="min-h-screen bg-transparent flex flex-col">
      <Header />
      
      <section className="flex-1 flex items-center justify-center p-4 relative" style={{ minHeight: '80vh' }}>
        
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.1), transparent 70%)' }} />

        <div className="w-full max-w-md relative z-10 transition-all duration-500 animate-page-in">
          <div className="bg-white/90 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] shadow-[0_20px_60px_rgba(0,35,102,0.12)] border border-white/60">
            
            {isForgot && (
              <button 
                onClick={() => { setView('login'); setMessage({type:'', text:''}); }}
                className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary mb-4 transition-colors"
              >
                <FaArrowLeft size={12} /> Volver al inicio
              </button>
            )}

            <div className="text-center mb-8">
              <h1 className="text-3xl font-display font-bold text-primary mb-2">
                {isLogin && 'Bienvenido'}
                {isRegister && 'Únete a la Ruta'}
                {isForgot && 'Recuperar Clave'}
              </h1>
              <p className="text-sm text-gray-500 font-accent">
                {isLogin && 'Accede a tu pasaporte digital'}
                {isRegister && 'Regístrate para empezar a votar'}
                {isForgot && 'Te enviaremos un email de restauración'}
              </p>
            </div>

            {!isForgot && (
              <>
                {/* Redes Sociales */}
                <div className="flex gap-4 mb-6">
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all font-bold text-sm text-gray-700 shadow-sm hover:shadow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all font-bold text-sm text-[#1877F2] shadow-sm hover:shadow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-gray-200"></div>
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">o continúa con email</span>
                  <div className="h-px flex-1 bg-gray-200"></div>
                </div>
              </>
            )}

            {message.text && (
              <div className={`p-4 mb-6 rounded-xl text-sm font-bold ${
                message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-700 border border-green-100'
              }`}>
                {message.text}
              </div>
            )}

            <form className="space-y-4" action={handleSubmit}>
              <div>
                <label className="block text-sm font-bold text-primary mb-1.5 ml-1">Usuario / Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="tu@email.com" 
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all font-accent text-sm"
                />
              </div>

              {!isForgot && (
                <div>
                  <label className="block text-sm font-bold text-primary mb-1.5 ml-1">Contraseña</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      name="password"
                      required
                      placeholder="••••••••" 
                      className="w-full px-5 py-3.5 pr-12 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all font-accent text-sm"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                    >
                      {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                    </button>
                  </div>
                </div>
              )}

              {isRegister && (
                <div className="animate-page-in" style={{ animationDuration: '0.3s' }}>
                  <label className="block text-sm font-bold text-primary mb-1.5 ml-1">
                    Teléfono <span className="text-gray-400 font-normal">(Opcional)</span>
                  </label>
                  <input 
                    type="tel" 
                    name="phone"
                    placeholder="+34 600 000 000" 
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all font-accent text-sm"
                  />
                  <p className="text-xs text-gray-400 mt-2 ml-1">
                    Útil para contactarte si resultas ganador del sorteo.
                  </p>
                </div>
              )}

              {isLogin && (
                <div className="flex justify-end pt-1">
                  <button 
                    type="button"
                    onClick={() => { setView('forgot'); setMessage({type:'', text:''}); }}
                    className="text-xs font-bold text-secondary hover:text-primary transition-colors bg-transparent border-none p-0"
                  >
                    ¿Has olvidado tu contraseña?
                  </button>
                </div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-4 rounded-xl font-bold text-white text-base transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
                style={{ background: 'linear-gradient(135deg, #002366, #0047ab)' }}
              >
                {loading ? 'Procesando...' : (
                  isLogin ? 'Entrar al Pasaporte' : (isRegister ? 'Crear Cuenta' : 'Enviar Correo de Reseteo')
                )}
              </button>
            </form>

            {!isForgot && (
              <div className="mt-8 text-center">
                <p className="text-sm text-gray-500">
                  {isLogin ? '¿Aún no tienes cuenta? ' : '¿Ya tienes una cuenta? '}
                  <button 
                    onClick={() => { setView(isLogin ? 'register' : 'login'); setMessage({ type: '', text: '' }); }} 
                    className="font-bold text-secondary hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0"
                  >
                    {isLogin ? 'Regístrate aquí' : 'Inicia Sesión'}
                  </button>
                </p>
              </div>
            )}

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
