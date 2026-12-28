'use client';

import { Shield, Search, FileCheck, Eye, GraduationCap, AlertTriangle, ArrowRight, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const services = [
  {
    icon: Shield,
    title: 'Pentest Completo',
    description: 'Teste de penetração abrangente em infraestrutura, aplicações web e mobile com metodologia OWASP.',
    price: 'A partir de R$ 15.000',
    duration: '15-30 dias úteis',
    deliverables: [
      'Relatório executivo e técnico',
      'Matriz de riscos CVSS 3.1',
      'Plano de remediação priorizado',
      'Reteste das vulnerabilidades'
    ],
    certifications: ['OSCP', 'CEH', 'CISSP'],
    popular: true
  },
  {
    icon: Search,
    title: 'Auditoria de Segurança',
    description: 'Análise completa de políticas, processos e controles de segurança alinhados às melhores práticas.',
    price: 'A partir de R$ 8.000',
    duration: '10-20 dias úteis',
    deliverables: [
      'Assessment de segurança',
      'Gap analysis detalhado',
      'Roadmap de melhorias',
      'Templates de políticas'
    ],
    certifications: ['ISO 27001', 'CISA', 'CISM']
  },
  {
    icon: FileCheck,
    title: 'Consultoria LGPD/ISO',
    description: 'Adequação completa à LGPD e certificação ISO 27001 com acompanhamento até a auditoria.',
    price: 'A partir de R$ 12.000',
    duration: '30-60 dias úteis',
    deliverables: [
      'DPO (Data Protection Officer)',
      'Documentação LGPD completa',
      'SGSI ISO 27001',
      'Treinamentos obrigatórios'
    ],
    certifications: ['LGPD', 'ISO 27001', 'GDPR']
  },
  {
    icon: Eye,
    title: 'SOC 24/7',
    description: 'Centro de Operações de Segurança com monitoramento contínuo e resposta a incidentes.',
    price: 'A partir de R$ 5.000/mês',
    duration: 'Contrato anual',
    deliverables: [
      'SIEM personalizado',
      'Análise de logs 24/7',
      'Threat hunting proativo',
      'Relatórios mensais'
    ],
    certifications: ['GCIH', 'GCFA', 'GNFA']
  },
  {
    icon: GraduationCap,
    title: 'Treinamento Corporativo',
    description: 'Capacitação da equipe em conscientização de segurança e boas práticas corporativas.',
    price: 'A partir de R$ 3.000',
    duration: '2-5 dias',
    deliverables: [
      'Treinamento personalizado',
      'Simulações de phishing',
      'Certificados de conclusão',
      'Material didático'
    ],
    certifications: ['SANS', 'CompTIA', 'ISC2']
  },
  {
    icon: AlertTriangle,
    title: 'Resposta a Incidentes',
    description: 'Serviço de emergência para contenção, investigação e recuperação de incidentes de segurança.',
    price: 'A partir de R$ 20.000',
    duration: '24-48 horas',
    deliverables: [
      'Resposta imediata 24/7',
      'Forense digital',
      'Plano de recuperação',
      'Lessons learned'
    ],
    certifications: ['GCIH', 'GCFA', 'GCFE'],
    urgent: true
  }
];

export function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Serviços <span className="text-blue-400">Especializados</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Soluções completas de cibersegurança para empresas que precisam de proteção de nível corporativo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className={`relative p-6 bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 group ${service.popular ? 'ring-2 ring-blue-500/30' : ''}`}>
              {service.popular && (
                <Badge className="absolute -top-3 left-6 bg-blue-600 text-white">
                  Mais Procurado
                </Badge>
              )}
              {service.urgent && (
                <Badge className="absolute -top-3 left-6 bg-red-600 text-white">
                  Emergencial
                </Badge>
              )}
              
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-500/10 rounded-lg mr-4">
                  <service.icon className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">{service.title}</h3>
                  <p className="text-blue-400 font-medium">{service.price}</p>
                </div>
              </div>

              <p className="text-slate-400 mb-4 leading-relaxed">{service.description}</p>

              <div className="mb-4">
                <p className="text-sm text-slate-500 mb-2">
                  <strong>Prazo:</strong> {service.duration}
                </p>
                <p className="text-sm text-slate-500 mb-3">
                  <strong>Entregáveis:</strong>
                </p>
                <ul className="space-y-1">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center text-sm text-slate-400">
                      <CheckCircle className="h-3 w-3 text-green-400 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <p className="text-xs text-slate-500 mb-2">Certificações da equipe:</p>
                <div className="flex flex-wrap gap-1">
                  {service.certifications.map((cert, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs text-slate-400 border-slate-700">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>

              <button
                onClick={scrollToContact}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-medium rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 group-hover:shadow-lg"
              >
                <span>Solicitar Orçamento</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center px-6 py-3 bg-slate-900 border border-slate-800 rounded-lg">
            <Shield className="h-5 w-5 text-blue-400 mr-3" />
            <span className="text-slate-300">
              Todos os serviços incluem NDA e seguro de responsabilidade civil
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}