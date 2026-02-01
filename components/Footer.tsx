
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Partners Section */}
        <div className="border-b border-slate-800 pb-16 mb-16">
          <p className="text-center text-slate-500 font-semibold mb-8 uppercase tracking-widest text-sm">Empresas que confiam em nossa tecnologia</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-40 grayscale hover:grayscale-0 transition-all">
            {['TechCorp', 'Nexus', 'Inova', 'Flux', 'Quantum', 'Vortex'].map((partner) => (
              <div key={partner} className="text-center">
                <span className="text-xl font-bold tracking-tighter">{partner}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-tech rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="font-bold text-xl tracking-tight">
                Oliveira <span className="text-[#A78BFA]">Tech</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Transformando o cenário digital com inovação, automação inteligente e software de alta performance.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholders */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center hover:bg-gradient-tech transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Serviços</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Sistemas Web</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Apps Mobile</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Automação de Processos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Consultoria Tech</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Empresa</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Portfólio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Receba insights sobre tech e automação.</p>
            <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1 overflow-hidden">
              <input 
                type="email" 
                placeholder="Seu email" 
                className="bg-transparent px-4 py-2 w-full outline-none text-sm"
              />
              <button className="bg-white text-slate-950 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-200 transition-colors">OK</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm space-y-4 md:space-y-0">
          <p>© {currentYear} Oliveira Tech - Todos os direitos reservados.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos de Uso</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
