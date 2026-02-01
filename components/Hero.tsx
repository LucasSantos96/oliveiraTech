
import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.12;
        heroRef.current.style.transform = `translate3d(0, ${rate}px, 0)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-white">
      {/* Background Decorativo Fluido */}
      <div className="absolute top-0 right-0 w-[65%] h-full opacity-[0.04] pointer-events-none select-none">
        <svg viewBox="0 0 500 500" className="w-full h-full text-[#7C3AED] fill-current animate-pulse duration-[15s]">
          <path d="M428.5,316.3Q371,382.5,301.5,431.5Q232,480.5,152.5,436.5Q73,392.5,73,311.5Q73,230.5,115.5,151Q158,71.5,231,90Q304,108.5,395,142Q486,175.5,428.5,316.3Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-10 animate-fade-in">
          <div className="inline-flex items-center space-x-3 bg-slate-50 px-5 py-2.5 rounded-full border border-slate-100 text-[#7C3AED] font-semibold text-sm shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-600"></span>
            </span>
            <span className="tracking-wide uppercase font-bold">Software & Automação</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.05] tracking-tight">
            Elevamos sua operação a <span className="text-gradient-tech">outro nível</span> com tecnologia.
          </h1>
          
          <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
            Especialistas em transformar processos complexos em fluxos inteligentes. Reduza custos e escale sua empresa com software sob medida e automação de ponta.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="https://wa.me/5521999999999" 
              className="group relative w-full sm:w-auto px-10 py-5 bg-gradient-tech text-white rounded-2xl font-bold text-lg shadow-2xl shadow-purple-500/25 hover:scale-105 transition-all active:scale-95 text-center overflow-hidden"
            >
              <span className="relative z-10">Agendar Consultoria</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
            </a>
            <a href="#services" className="font-semibold text-slate-800 hover:text-[#7C3AED] transition-colors flex items-center group py-2">
              Ver soluções
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="pt-10 border-t border-slate-100 grid grid-cols-3 gap-8">
            <div>
              <p className="text-3xl font-black text-slate-900 leading-none">15%+</p>
              <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wider">Conversão Média</p>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 leading-none">24/7</p>
              <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wider">Suporte Local</p>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 leading-none">50+</p>
              <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wider">Projetos Ativos</p>
            </div>
          </div>
        </div>

        <div className="relative" ref={heroRef}>
          {/* Container da Imagem Principal */}
          <div className="relative group rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(124,58,237,0.25)] border-4 sm:border-8 border-white bg-slate-100 min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
              className="w-full h-full min-h-[400px] max-h-[600px] object-cover transition-transform duration-1000 group-hover:scale-110" 
              alt="Equipe de software trabalhando em ambiente moderno"
              loading="eager"
            />
            {/* Overlay sutil ao passar o mouse */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#7C3AED]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Card Flutuante de Stats Interno */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 bg-white/95 backdrop-blur-md p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 shadow-2xl flex items-center justify-between transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
               <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-tech rounded-full flex items-center justify-center text-white shadow-lg">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm sm:text-base">Qualidade Oliveira Tech</p>
                    <p className="text-xs sm:text-sm text-slate-500">Entregas de alta performance</p>
                  </div>
               </div>
               <div className="hidden xs:block">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-200">Online</span>
               </div>
            </div>
          </div>
          
          {/* Brilhos de Acento (Glows) */}
          <div className="absolute -top-10 -right-10 w-48 h-48 sm:w-64 sm:h-64 bg-purple-500/20 blur-[100px] rounded-full -z-10 animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 sm:w-80 sm:h-80 bg-blue-500/20 blur-[120px] rounded-full -z-10 animate-pulse delay-700"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
