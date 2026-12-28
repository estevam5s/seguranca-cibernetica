"use client";

import Link from "next/link";
import { Shield, FileCheck, Users, AlertTriangle, Search, BookOpen, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  features: string[];
  duration: string;
  price: string;
}

const services: Service[] = [
  {
    icon: Shield,
    title: "Teste de Penetração",
    description: "Avaliação completa da segurança de sua infraestrutura através de testes de penetração profissionais.",
    features: [
      "Análise de vulnerabilidades",
      "Teste de aplicações web",
      "Avaliação de rede",
      "Relatório executivo e técnico"
    ],
    duration: "2-4 semanas",
    price: "A partir de R$ 8.000"
  },
  {
    icon: FileCheck,
    title: "Adequação LGPD",
    description: "Consultoria completa para adequação à Lei Geral de Proteção de Dados Pessoais.",
    features: [
      "Diagnóstico atual",
      "Mapeamento de dados",
      "Políticas e procedimentos",
      "Treinamento da equipe"
    ],
    duration: "1-3 meses",
    price: "A partir de R$ 12.000"
  },
  {
    icon: Search,
    title: "Auditoria de Segurança",
    description: "Avaliação detalhada dos controles de segurança implementados em sua organização.",
    features: [
      "Revisão de políticas",
      "Análise de controles",
      "Gap analysis",
      "Plano de melhorias"
    ],
    duration: "3-6 semanas",
    price: "A partir de R$ 6.000"
  },
  {
    icon: AlertTriangle,
    title: "Resposta a Incidentes",
    description: "Suporte especializado para resposta e recuperação de incidentes de segurança.",
    features: [
      "Análise forense",
      "Contenção de ameaças",
      "Recuperação de sistemas",
      "Relatório de incidente"
    ],
    duration: "Imediato",
    price: "R$ 300/hora"
  },
  {
    icon: Users,
    title: "Treinamento em Segurança",
    description: "Capacitação da equipe em boas práticas de segurança da informação.",
    features: [
      "Awareness de segurança",
      "Phishing simulation",
      "Treinamento técnico",
      "Certificação de conclusão"
    ],
    duration: "1-2 dias",
    price: "R$ 150/pessoa"
  },
  {
    icon: BookOpen,
    title: "Consultoria ISO 27001",
    description: "Implementação e certificação do Sistema de Gestão de Segurança da Informação.",
    features: [
      "Gap analysis inicial",
      "Implementação do SGSI",
      "Documentação completa",
      "Suporte para certificação"
    ],
    duration: "6-12 meses",
    price: "A partir de R$ 25.000"
  },
  {
    icon: Globe,
    title: "Consulta de Conformidade",
    description: "Análise personalizada de normas e regulamentações aplicáveis ao seu negócio.",
    features: [
      "Análise do perfil empresarial",
      "Recomendações personalizadas",
      "Roadmap de implementação",
      "Relatório de conformidade"
    ],
    duration: "1-2 semanas",
    price: "A partir de R$ 3.500"
  }
];

export function ServicesReal() {
  return (
    <section id="servicos" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Nossos <span className="text-green-400">Serviços</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Soluções profissionais em cibersegurança para proteger e fortalecer sua organização
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-8 bg-slate-800 border border-slate-700 hover:border-green-500/50 transition-all duration-300 h-full">
              <div className="flex flex-col h-full">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-green-500/10 rounded-lg mr-4">
                    <service.icon className="h-8 w-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                </div>

                <p className="text-slate-400 mb-6 leading-relaxed flex-grow">
                  {service.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">O que inclui:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-slate-400 text-sm flex items-start">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between items-center mb-4 text-sm">
                    <span className="text-slate-500">Prazo:</span>
                    <span className="text-white font-medium">{service.duration}</span>
                  </div>
                  <div className="flex justify-between items-center mb-6 text-sm">
                    <span className="text-slate-500">Investimento:</span>
                    <span className="text-green-400 font-bold">{service.price}</span>
                  </div>
                  
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors">
                    Solicitar Orçamento
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 space-y-8">
          {/* Orçamento Inteligente */}
          <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 rounded-lg p-8 max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-4">
                🤖 Orçamento Inteligente com IA
              </h3>
              <p className="text-slate-300 mb-6">
                Nossa IA analisa seu site automaticamente e gera um orçamento personalizado baseado nas características técnicas, 
                riscos identificados e necessidades de compliance.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6 text-center">
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="text-2xl mb-2">⚡</div>
                <h4 className="text-white font-semibold mb-1">Análise Instantânea</h4>
                <p className="text-gray-400 text-sm">Resultados em 2 minutos</p>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="text-white font-semibold mb-1">Preços Precisos</h4>
                <p className="text-gray-400 text-sm">Baseado em características reais</p>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="text-2xl mb-2">🔒</div>
                <h4 className="text-white font-semibold mb-1">Pentest Autorizado</h4>
                <p className="text-gray-400 text-sm">Para proprietários do site</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
              >
                <Search className="mr-2 h-5 w-5" />
                Gerar Orçamento Agora
              </Link>
              <Link
                href="/dashboard"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
              >
                <Shield className="mr-2 h-5 w-5" />
                Testes Automatizados
              </Link>
            </div>
          </div>

          {/* Serviços Tradicionais */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Mantenha-se Atualizado
            </h3>
            <p className="text-slate-400 mb-6">
              Acompanhe as últimas notícias sobre ameaças cibernéticas, vulnerabilidades e ataques no Brasil e no mundo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/news"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
              >
                <Globe className="mr-2 h-5 w-5" />
                Central de Notícias
              </Link>
              <button className="bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Falar com Especialista
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
