
import React, { useState, useEffect } from 'react';

const Confetti: React.FC = () => {
  const colors = ['#7C3AED', '#3B82F6', '#A78BFA', '#22C55E', '#F59E0B'];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[2.5rem]">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
};

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', whatsapp: '', description: '' });
      setTimeout(() => setStatus('idle'), 8000);
    }, 1800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-slate-100 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-10 reveal active">
          <h2 className="text-4xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
            Vamos construir o seu <br />
            <span className="text-gradient-tech">próximo sucesso.</span>
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            Nossa equipe de especialistas está pronta para analisar seu fluxo de trabalho e sugerir melhorias imediatas via software.
          </p>
          
          <div className="space-y-8 pt-4">
            <div className="flex items-start space-x-6 group">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-[#7C3AED] transition-transform group-hover:scale-110">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-slate-900 text-lg">Envie um Email</p>
                <p className="text-slate-500 text-lg">contato@oliveiratech.com.br</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6 group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 transition-transform group-hover:scale-110">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-slate-900 text-lg">Onde estamos</p>
                <p className="text-slate-500 text-lg">Rio de Janeiro, RJ - Hub Inovação</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="bg-slate-50 p-8 lg:p-14 rounded-[3rem] shadow-2xl shadow-slate-200/60 relative overflow-hidden z-10 border border-slate-100">
            {status === 'success' && <Confetti />}
            
            {status === 'success' ? (
              <div className="text-center py-16 space-y-6 animate-fade-in">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-4xl font-black text-slate-900 tracking-tight">Solicitação Recebida!</h3>
                <p className="text-slate-600 text-lg max-w-xs mx-auto leading-relaxed">Prepare o café, entraremos em contato muito em breve.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-[#7C3AED] font-bold hover:underline"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 gap-8">
                  <div className="group">
                    <label className="block text-sm font-bold text-slate-700 mb-3 group-focus-within:text-[#7C3AED] transition-colors">Nome Completo</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-7 py-5 rounded-[1.25rem] bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/10 focus:border-[#7C3AED] transition-all text-lg shadow-sm"
                      placeholder="Ex: João da Silva"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">Seu Melhor Email</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-7 py-5 rounded-[1.25rem] bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/10 focus:border-[#7C3AED] transition-all text-lg shadow-sm"
                        placeholder="email@suaempresa.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">WhatsApp</label>
                      <input 
                        type="tel" 
                        name="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handleChange}
                        className="w-full px-7 py-5 rounded-[1.25rem] bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/10 focus:border-[#7C3AED] transition-all text-lg shadow-sm"
                        placeholder="(21) 99999-9999"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">Fale sobre seu desafio</label>
                    <textarea 
                      rows={5} 
                      name="description"
                      required
                      value={formData.description}
                      onChange={handleChange}
                      className="w-full px-7 py-5 rounded-[1.25rem] bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/10 focus:border-[#7C3AED] transition-all resize-none text-lg shadow-sm"
                      placeholder="Como a Oliveira Tech pode impulsionar seu negócio hoje?"
                    ></textarea>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full py-6 bg-gradient-tech text-white rounded-[1.5rem] font-black text-xl hover:shadow-2xl hover:shadow-purple-500/40 transition-all flex items-center justify-center space-x-3 disabled:opacity-70 disabled:cursor-not-allowed group active:scale-[0.98]"
                >
                  {status === 'loading' ? (
                    <div className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Iniciar Jornada Digital</span>
                      <svg className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
          
          {/* Accent Shapes */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#7C3AED]/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
