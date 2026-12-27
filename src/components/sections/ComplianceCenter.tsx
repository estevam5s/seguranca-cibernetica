'use client';

import { Shield, FileCheck, Globe, Award, CheckCircle, Download, ExternalLink, Book } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Standard {
  id: string;
  name: string;
  fullName: string;
  description: string;
  version: string;
  category: 'ISO' | 'NIST' | 'GDPR' | 'Nacional' | 'Setorial';
  applicability: string[];
  complexity: 'Básico' | 'Intermediário' | 'Avançado';
  implementationTime: string;
  benefits: string[];
  documents: {
    checklist: boolean;
    template: boolean;
    guide: boolean;
    assessment: boolean;
  };
  icon: React.ComponentType<{ className?: string }>;
}

const complianceStandards: Standard[] = [
  {
    id: 'iso27001',
    name: 'ISO 27001',
    fullName: 'ISO/IEC 27001:2022 - Sistema de Gestão de Segurança da Informação',
    description: 'Padrão internacional para estabelecer, implementar, manter e melhorar continuamente um Sistema de Gestão de Segurança da Informação (SGSI).',
    version: '2022',
    category: 'ISO',
    applicability: ['Todas as organizações', 'Qualquer setor', 'Qualquer tamanho'],
    complexity: 'Avançado',
    implementationTime: '6-12 meses',
    benefits: [
      'Redução de riscos de segurança da informação',
      'Melhoria da confiança de clientes e stakeholders',
      'Conformidade com requisitos legais e regulamentares',
      'Vantagem competitiva no mercado',
      'Melhoria contínua dos processos de segurança'
    ],
    documents: {
      checklist: true,
      template: true,
      guide: true,
      assessment: true
    },
    icon: Shield
  },
  {
    id: 'lgpd',
    name: 'LGPD',
    fullName: 'Lei Geral de Proteção de Dados Pessoais - Lei 13.709/2018',
    description: 'Legislação brasileira que regula o tratamento de dados pessoais por pessoas físicas e jurídicas de direito público ou privado.',
    version: '2018',
    category: 'Nacional',
    applicability: ['Empresas brasileiras', 'Empresas que operam no Brasil', 'Tratamento de dados de brasileiros'],
    complexity: 'Intermediário',
    implementationTime: '3-6 meses',
    benefits: [
      'Conformidade legal obrigatória',
      'Evita multas de até R$ 50 milhões',
      'Melhora a confiança dos clientes',
      'Reduz riscos de vazamento de dados',
      'Melhora processos internos'
    ],
    documents: {
      checklist: true,
      template: true,
      guide: true,
      assessment: true
    },
    icon: FileCheck
  },
  {
    id: 'nist',
    name: 'NIST CSF',
    fullName: 'NIST Cybersecurity Framework 2.0',
    description: 'Framework de cibersegurança desenvolvido pelo National Institute of Standards and Technology dos EUA.',
    version: '2.0',
    category: 'NIST',
    applicability: ['Infraestrutura crítica', 'Organizações americanas', 'Empresas multinacionais'],
    complexity: 'Avançado',
    implementationTime: '9-18 meses',
    benefits: [
      'Abordagem baseada em riscos',
      'Flexibilidade de implementação',
      'Reconhecimento internacional',
      'Melhoria da postura de cibersegurança',
      'Facilita comunicação com stakeholders'
    ],
    documents: {
      checklist: true,
      template: false,
      guide: true,
      assessment: true
    },
    icon: Globe
  },
  {
    id: 'iso27002',
    name: 'ISO 27002',
    fullName: 'ISO/IEC 27002:2022 - Controles de Segurança da Informação',
    description: 'Código de prática para controles de segurança da informação, complementar à ISO 27001.',
    version: '2022',
    category: 'ISO',
    applicability: ['Implementadores ISO 27001', 'Profissionais de segurança', 'Auditores'],
    complexity: 'Intermediário',
    implementationTime: '3-9 meses',
    benefits: [
      '93 controles de segurança detalhados',
      'Orientações práticas de implementação',
      'Base para auditorias de segurança',
      'Melhores práticas reconhecidas mundialmente',
      'Suporte à certificação ISO 27001'
    ],
    documents: {
      checklist: true,
      template: true,
      guide: true,
      assessment: false
    },
    icon: Book
  },
  {
    id: 'pci-dss',
    name: 'PCI DSS',
    fullName: 'Payment Card Industry Data Security Standard',
    description: 'Padrão de segurança para organizações que processam, armazenam ou transmitem dados de cartão de crédito.',
    version: '4.0',
    category: 'Setorial',
    applicability: ['Adquirentes', 'Processadores', 'Comerciantes', 'Provedores de serviço'],
    complexity: 'Avançado',
    implementationTime: '6-12 meses',
    benefits: [
      'Proteção de dados de cartão',
      'Redução de riscos de fraude',
      'Conformidade obrigatória do setor',
      'Melhoria da confiança dos clientes',
      'Evita penalidades financeiras'
    ],
    documents: {
      checklist: true,
      template: false,
      guide: true,
      assessment: true
    },
    icon: Award
  },
  {
    id: 'gdpr',
    name: 'GDPR',
    fullName: 'General Data Protection Regulation',
    description: 'Regulamento europeu de proteção de dados que estabelece regras para processamento de dados pessoais.',
    version: '2018',
    category: 'GDPR',
    applicability: ['Empresas europeias', 'Empresas que operam na UE', 'Tratamento de dados de europeus'],
    complexity: 'Avançado',
    implementationTime: '6-12 meses',
    benefits: [
      'Conformidade com mercado europeu',
      'Evita multas de até 4% do faturamento',
      'Melhora processos de dados',
      'Aumenta confiança internacional',
      'Harmoniza práticas de privacidade'
    ],
    documents: {
      checklist: true,
      template: true,
      guide: true,
      assessment: true
    },
    icon: Globe
  }
];

const categories = ['Todos', 'ISO', 'NIST', 'GDPR', 'Nacional', 'Setorial'];

export function ComplianceCenter() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedStandard, setSelectedStandard] = useState<Standard | null>(null);

  const filteredStandards = complianceStandards.filter(standard => 
    selectedCategory === 'Todos' || standard.category === selectedCategory
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'ISO': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'NIST': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'GDPR': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Nacional': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Setorial': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Básico': return 'text-green-400';
      case 'Intermediário': return 'text-yellow-400';
      case 'Avançado': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <section id="compliance-center" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Centro de <span className="text-green-400">Compliance</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-4xl mx-auto">
            Guias completos, templates e ferramentas para implementação de normas internacionais 
            de segurança, privacidade e compliance regulatório
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStandards.map((standard) => (
            <Card 
              key={standard.id} 
              className="p-6 bg-slate-900 border border-slate-800 hover:border-green-500/50 transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedStandard(standard)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-500/10 rounded-lg">
                  <standard.icon className="h-6 w-6 text-green-400" />
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge variant="outline" className={getCategoryColor(standard.category)}>
                    {standard.category}
                  </Badge>
                  <span className={`text-sm font-medium ${getComplexityColor(standard.complexity)}`}>
                    {standard.complexity}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                {standard.name}
              </h3>

              <h4 className="text-sm text-slate-400 mb-3 font-medium">
                {standard.fullName}
              </h4>

              <p className="text-slate-400 mb-4 leading-relaxed text-sm">
                {standard.description}
              </p>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-500">Versão:</span>
                  <span className="text-white">{standard.version}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Implementação:</span>
                  <span className="text-white">{standard.implementationTime}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  {standard.documents.checklist && (
                    <div className="w-2 h-2 bg-green-400 rounded-full" title="Checklist disponível"></div>
                  )}
                  {standard.documents.template && (
                    <div className="w-2 h-2 bg-blue-400 rounded-full" title="Templates disponíveis"></div>
                  )}
                  {standard.documents.guide && (
                    <div className="w-2 h-2 bg-yellow-400 rounded-full" title="Guia disponível"></div>
                  )}
                  {standard.documents.assessment && (
                    <div className="w-2 h-2 bg-purple-400 rounded-full" title="Assessment disponível"></div>
                  )}
                </div>
                <span className="text-green-400 text-sm hover:text-green-300 transition-colors">
                  Ver detalhes →
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">25+</div>
            <div className="text-slate-400">Normas Cobertas</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">200+</div>
            <div className="text-slate-400">Templates</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">50+</div>
            <div className="text-slate-400">Checklists</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">95%</div>
            <div className="text-slate-400">Taxa de Aprovação</div>
          </div>
        </div>

        {/* Standard Detail Modal */}
        {selectedStandard && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setSelectedStandard(null)}>
            <Card className="max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{selectedStandard.name}</h3>
                    <h4 className="text-lg text-slate-300 mb-4">{selectedStandard.fullName}</h4>
                    <div className="flex items-center space-x-3 mb-4">
                      <Badge variant="outline" className={getCategoryColor(selectedStandard.category)}>
                        {selectedStandard.category}
                      </Badge>
                      <Badge variant="outline" className="text-slate-400 border-slate-700">
                        Versão {selectedStandard.version}
                      </Badge>
                      <span className={`text-sm font-medium ${getComplexityColor(selectedStandard.complexity)}`}>
                        Complexidade: {selectedStandard.complexity}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedStandard(null)}
                    className="text-slate-400 hover:text-white transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>

                <p className="text-slate-300 mb-8 leading-relaxed text-lg">{selectedStandard.description}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h5 className="text-xl font-semibold text-white mb-4">Aplicabilidade</h5>
                    <ul className="space-y-2 mb-6">
                      {selectedStandard.applicability.map((item, index) => (
                        <li key={index} className="flex items-center text-slate-300">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-3" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <h5 className="text-xl font-semibold text-white mb-4">Principais Benefícios</h5>
                    <ul className="space-y-2">
                      {selectedStandard.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start text-slate-300">
                          <Award className="h-4 w-4 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-xl font-semibold text-white mb-4">Documentos Disponíveis</h5>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <Card className={`p-4 ${selectedStandard.documents.checklist ? 'bg-green-500/10 border-green-500/30' : 'bg-slate-800 border-slate-700'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h6 className="font-medium text-white">Checklist</h6>
                            <p className="text-xs text-slate-400">Lista de verificação</p>
                          </div>
                          {selectedStandard.documents.checklist ? (
                            <Download className="h-5 w-5 text-green-400" />
                          ) : (
                            <div className="h-5 w-5 bg-slate-600 rounded"></div>
                          )}
                        </div>
                      </Card>

                      <Card className={`p-4 ${selectedStandard.documents.template ? 'bg-blue-500/10 border-blue-500/30' : 'bg-slate-800 border-slate-700'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h6 className="font-medium text-white">Templates</h6>
                            <p className="text-xs text-slate-400">Modelos prontos</p>
                          </div>
                          {selectedStandard.documents.template ? (
                            <Download className="h-5 w-5 text-blue-400" />
                          ) : (
                            <div className="h-5 w-5 bg-slate-600 rounded"></div>
                          )}
                        </div>
                      </Card>

                      <Card className={`p-4 ${selectedStandard.documents.guide ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-slate-800 border-slate-700'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h6 className="font-medium text-white">Guia</h6>
                            <p className="text-xs text-slate-400">Manual completo</p>
                          </div>
                          {selectedStandard.documents.guide ? (
                            <Download className="h-5 w-5 text-yellow-400" />
                          ) : (
                            <div className="h-5 w-5 bg-slate-600 rounded"></div>
                          )}
                        </div>
                      </Card>

                      <Card className={`p-4 ${selectedStandard.documents.assessment ? 'bg-purple-500/10 border-purple-500/30' : 'bg-slate-800 border-slate-700'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h6 className="font-medium text-white">Assessment</h6>
                            <p className="text-xs text-slate-400">Avaliação inicial</p>
                          </div>
                          {selectedStandard.documents.assessment ? (
                            <Download className="h-5 w-5 text-purple-400" />
                          ) : (
                            <div className="h-5 w-5 bg-slate-600 rounded"></div>
                          )}
                        </div>
                      </Card>
                    </div>

                    <div className="bg-slate-800 rounded-lg p-4">
                      <h6 className="font-medium text-white mb-2">Informações de Implementação</h6>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Tempo estimado:</span>
                          <span className="text-white">{selectedStandard.implementationTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Complexidade:</span>
                          <span className={getComplexityColor(selectedStandard.complexity)}>
                            {selectedStandard.complexity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-center">
                  <button className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center space-x-2">
                    <Download className="h-5 w-5" />
                    <span>Baixar Kit Completo</span>
                  </button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
