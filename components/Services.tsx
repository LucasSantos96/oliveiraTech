
import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => (
  <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] transition-all duration-300 hover:scale-[1.05] hover:border-[#7C3AED]/30 group service-card-glow cursor-default">
    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gradient-tech group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#7C3AED] transition-colors">
      {title}
    </h3>
    <p className="text-slate-600 leading-relaxed">
      {description}
    </p>
    <div className="mt-8 pt-6 border-t border-slate-50 flex items-center text-[#7C3AED] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
      Saber mais
      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </div>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900">
            Nossas Especialidades
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Soluções modulares e escaláveis desenhadas para o sucesso da sua infraestrutura digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard 
            title="Desenvolvimento Software"
            description="Criação de sistemas robustos, CRMs, ERPs e aplicativos mobile sob medida para o seu modelo de negócio."
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            }
          />
          <ServiceCard 
            title="Automação IA"
            description="Integração de inteligência artificial para automação de atendimento, processamento de dados e análise preditiva."
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
          />
          <ServiceCard 
            title="Integrações Custom"
            description="Conectamos suas ferramentas favoritas (APIs, Webhooks, Banco de Dados) para que tudo funcione em harmonia."
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
