import { Shield, Clock, Globe, Users, CheckCircle, Zap } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Shield,
      title: "Segurança Avançada",
      description: "Utilizamos as mais modernas técnicas de análise e proteção contra ameaças cibernéticas."
    },
    {
      icon: Clock,
      title: "Atendimento 24/7",
      description: "Suporte especializado disponível 24 horas por dia, 7 dias por semana para emergências."
    },
    {
      icon: Globe,
      title: "Cobertura Global",
      description: "Atendemos empresas em todo o mundo com padrões internacionais de qualidade."
    },
    {
      icon: Users,
      title: "Especialistas Certificados",
      description: "Equipe formada pelos melhores profissionais com certificações internacionais."
    },
    {
      icon: CheckCircle,
      title: "Conformidade Garantida",
      description: "Garantimos conformidade com as principais normas e regulamentações do mercado."
    },
    {
      icon: Zap,
      title: "Resposta Rápida",
      description: "Tempo de resposta otimizado para minimizar impactos em sua operação."
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Por que escolher a <span className="cyber-text">CyberSec Pro</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Somos líderes globais em cibersegurança, oferecendo soluções inovadoras 
            e confiáveis para proteger seu negócio.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group bg-slate-800 border border-slate-700 rounded-xl p-8 hover:border-green-500/50 hover:transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-600/20 to-cyan-600/20 border border-green-500/30 rounded-lg flex items-center justify-center group-hover:border-green-400 transition-all">
                    <IconComponent className="h-8 w-8 text-green-400" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">
              Tecnologia de <span className="cyber-text">Ponta</span>
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Utilizamos inteligência artificial, machine learning e as mais avançadas 
              ferramentas de análise para identificar e neutralizar ameaças antes que 
              elas causem danos ao seu negócio.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <span className="text-white">Análise automatizada de vulnerabilidades</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <span className="text-white">Detecção de ameaças em tempo real</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <span className="text-white">Relatórios inteligentes e acionáveis</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <span className="text-white">Integração com principais plataformas</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="space-y-8">
            <div className="bg-slate-800 border border-green-500/20 rounded-xl p-8 cyber-border">
              <div className="text-center">
                <div className="text-4xl font-bold cyber-text mb-2">99.9%</div>
                <div className="text-white font-medium mb-2">Taxa de Detecção</div>
                <div className="text-gray-400 text-sm">
                  Nossa IA identifica 99.9% das ameaças conhecidas e emergentes
                </div>
              </div>
            </div>

            <div className="bg-slate-800 border border-green-500/20 rounded-xl p-8 cyber-border">
              <div className="text-center">
                <div className="text-4xl font-bold cyber-text mb-2">&lt; 5min</div>
                <div className="text-white font-medium mb-2">Tempo de Resposta</div>
                <div className="text-gray-400 text-sm">
                  Resposta média de emergência em menos de 5 minutos
                </div>
              </div>
            </div>

            <div className="bg-slate-800 border border-green-500/20 rounded-xl p-8 cyber-border">
              <div className="text-center">
                <div className="text-4xl font-bold cyber-text mb-2">0</div>
                <div className="text-white font-medium mb-2">Falsos Positivos</div>
                <div className="text-gray-400 text-sm">
                  Algoritmo otimizado elimina alertas desnecessários
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
