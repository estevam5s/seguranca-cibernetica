"use client";

import { useState } from "react";
import { Globe, Search, Shield, DollarSign, CheckCircle, AlertCircle, Clock, Users, Database, Code, Lock, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface SiteAnalysis {
  url: string;
  status: 'analyzing' | 'completed' | 'error';
  characteristics: {
    type: string;
    complexity: 'low' | 'medium' | 'high' | 'enterprise';
    technologies: string[];
    userCount: string;
    dataTypes: string[];
    complianceNeeds: string[];
    riskFactors: string[];
  };
  recommendations: {
    service: string;
    priority: 'high' | 'medium' | 'low';
    price: number;
    duration: string;
    description: string;
  }[];
  totalEstimate: number;
  analysisProgress: number;
}

interface QuoteRequest {
  url: string;
  businessType: string;
  hasUserData: boolean;
  processesPayments: boolean;
  needsCompliance: string[];
  urgency: 'low' | 'medium' | 'high';
  budget: string;
  isOwner: boolean;
  adminEmail?: string;
}

export default function QuoteAnalyzer() {
  const [analysis, setAnalysis] = useState<SiteAnalysis | null>(null);
  const [quoteData, setQuoteData] = useState<QuoteRequest>({
    url: '',
    businessType: '',
    hasUserData: false,
    processesPayments: false,
    needsCompliance: [],
    urgency: 'medium',
    budget: '',
    isOwner: false,
    adminEmail: ''
  });

  const businessTypes = [
    'E-commerce',
    'Instituição Financeira',
    'Saúde/Medicina',
    'Educação',
    'Governo',
    'Tecnologia/SaaS',
    'Serviços Profissionais',
    'Indústria',
    'Outros'
  ];

  const complianceOptions = [
    'LGPD (Lei Geral de Proteção de Dados)',
    'PCI DSS (Cartões de Crédito)',
    'ISO 27001',
    'SOX (Sarbanes-Oxley)',
    'HIPAA (Saúde - EUA)',
    'SOC 2',
    'Não sei / Preciso de orientação'
  ];

  const analyzeWebsite = async (url: string) => {
    console.log('=== INICIANDO ANÁLISE ===');
    console.log('URL:', url);
    console.log('Dados do formulário:', quoteData);
    
    setAnalysis({
      url,
      status: 'analyzing',
      characteristics: {
        type: '',
        complexity: 'low',
        technologies: [],
        userCount: '',
        dataTypes: [],
        complianceNeeds: [],
        riskFactors: []
      },
      recommendations: [],
      totalEstimate: 0,
      analysisProgress: 0
    });

    console.log('Análise inicial definida, iniciando simulação...');

    // Simular análise progressiva
    const steps = [
      { progress: 20, message: 'Verificando disponibilidade...' },
      { progress: 40, message: 'Analisando tecnologias...' },
      { progress: 60, message: 'Identificando riscos...' },
      { progress: 80, message: 'Calculando complexidade...' },
      { progress: 100, message: 'Análise concluída!' }
    ];

    for (const step of steps) {
      console.log(`Progresso: ${step.progress}% - ${step.message}`);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setAnalysis(prev => prev ? { ...prev, analysisProgress: step.progress } : null);
    }

    // Simular resultado da análise baseado no tipo de negócio e características
    const mockAnalysis = generateMockAnalysis(url, quoteData);
    console.log('Análise concluída:', mockAnalysis);
    setAnalysis(mockAnalysis);
  };

  const generateMockAnalysis = (url: string, data: QuoteRequest): SiteAnalysis => {
    const domain = url.replace(/https?:\/\//, '').split('/')[0];
    
    // Determinar complexidade baseada nas características
    let complexity: 'low' | 'medium' | 'high' | 'enterprise' = 'medium';
    let basePrice = 8000;

    if (data.businessType === 'Instituição Financeira' || data.businessType === 'Governo') {
      complexity = 'enterprise';
      basePrice = 25000;
    } else if (data.businessType === 'E-commerce' || data.processesPayments) {
      complexity = 'high';
      basePrice = 15000;
    } else if (data.hasUserData || data.needsCompliance.length > 0) {
      complexity = 'medium';
      basePrice = 10000;
    }

    // Ajustar preço pela urgência
    if (data.urgency === 'high') basePrice *= 1.5;
    if (data.urgency === 'low') basePrice *= 0.8;

    const technologies = [
      'HTTPS/SSL',
      'JavaScript/React',
      'WordPress',
      'MySQL Database',
      'PHP Backend'
    ];

    const riskFactors = [];
    if (data.processesPayments) riskFactors.push('Processamento de pagamentos');
    if (data.hasUserData) riskFactors.push('Dados pessoais de usuários');
    if (data.needsCompliance.length > 0) riskFactors.push('Requisitos de compliance');

    const recommendations: {
      service: string;
      priority: 'high' | 'medium' | 'low';
      price: number;
      duration: string;
      description: string;
    }[] = [
      {
        service: 'Pentest Aplicação Web',
        priority: 'high',
        price: basePrice,
        duration: complexity === 'enterprise' ? '7-10 dias' : complexity === 'high' ? '5-7 dias' : '3-5 dias',
        description: 'Teste de penetração completo da aplicação web incluindo OWASP Top 10'
      }
    ];

    if (data.processesPayments) {
      recommendations.push({
        service: 'Auditoria PCI DSS',
        priority: 'high',
        price: 12000,
        duration: '3-4 dias',
        description: 'Auditoria específica para compliance com padrões de segurança de cartões'
      });
    }

    if (data.needsCompliance.includes('LGPD (Lei Geral de Proteção de Dados)')) {
      recommendations.push({
        service: 'Adequação LGPD',
        priority: 'medium',
        price: 8000,
        duration: '2-3 semanas',
        description: 'Análise e adequação completa à Lei Geral de Proteção de Dados'
      });
    }

    if (complexity === 'enterprise') {
      recommendations.push({
        service: 'Pentest de Infraestrutura',
        priority: 'high',
        price: 18000,
        duration: '5-7 dias',
        description: 'Teste de penetração da infraestrutura de rede e servidores'
      });
    }

    return {
      url,
      status: 'completed',
      characteristics: {
        type: data.businessType,
        complexity,
        technologies,
        userCount: data.hasUserData ? 'Alto volume' : 'Baixo volume',
        dataTypes: data.hasUserData ? ['Dados pessoais', 'Credenciais'] : ['Dados públicos'],
        complianceNeeds: data.needsCompliance,
        riskFactors
      },
      recommendations,
      totalEstimate: recommendations.reduce((sum, rec) => sum + rec.price, 0),
      analysisProgress: 100
    };
  };

  const handleInputChange = (field: keyof QuoteRequest, value: any) => {
    setQuoteData(prev => ({ ...prev, [field]: value }));
  };

  const handleStartAnalysis = () => {
    if (!quoteData.url) {
      alert('Por favor, insira a URL do site');
      return;
    }
    
    if (!quoteData.businessType) {
      alert('Por favor, selecione o tipo de negócio');
      return;
    }
    
    console.log('Iniciando análise para:', quoteData);
    analyzeWebsite(quoteData.url);
  };

  const handleRequestPentest = () => {
    const message = `Solicitação de Pentest Autorizado
    
Site: ${analysis?.url}
Tipo: ${analysis?.characteristics.type}
Complexidade: ${analysis?.characteristics.complexity}
Orçamento Total: R$ ${analysis?.totalEstimate.toLocaleString('pt-BR')}

Confirmo que sou o administrador/proprietário deste site e autorizo a execução dos testes de penetração.

Email: ${quoteData.adminEmail}
Data: ${new Date().toLocaleString('pt-BR')}`;

    // Simular envio da solicitação
    navigator.clipboard.writeText(message);
    alert('Solicitação copiada! Cole no WhatsApp (11) 99999-9999 ou envie por email para contato@cybersecpro.com.br');
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Orçamento <span className="text-green-400">Inteligente</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Análise automatizada do seu site para gerar orçamento personalizado de segurança
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulário de Análise */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gray-800 border-gray-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Search className="h-6 w-6 text-green-400 mr-2" />
                Informações do Site
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">
                    URL do Site *
                  </label>
                  <input
                    type="url"
                    value={quoteData.url}
                    onChange={(e) => handleInputChange('url', e.target.value)}
                    placeholder="https://exemplo.com.br"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">
                    Tipo de Negócio *
                  </label>
                  <select
                    value={quoteData.businessType}
                    onChange={(e) => handleInputChange('businessType', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  >
                    <option value="">Selecione o tipo</option>
                    {businessTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center text-white">
                      <input
                        type="checkbox"
                        checked={quoteData.hasUserData}
                        onChange={(e) => handleInputChange('hasUserData', e.target.checked)}
                        className="mr-2"
                      />
                      Possui dados de usuários
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center text-white">
                      <input
                        type="checkbox"
                        checked={quoteData.processesPayments}
                        onChange={(e) => handleInputChange('processesPayments', e.target.checked)}
                        className="mr-2"
                      />
                      Processa pagamentos
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">
                    Necessidades de Compliance
                  </label>
                  <div className="grid md:grid-cols-2 gap-2">
                    {complianceOptions.map(option => (
                      <label key={option} className="flex items-center text-white text-sm">
                        <input
                          type="checkbox"
                          checked={quoteData.needsCompliance.includes(option)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleInputChange('needsCompliance', [...quoteData.needsCompliance, option]);
                            } else {
                              handleInputChange('needsCompliance', quoteData.needsCompliance.filter(item => item !== option));
                            }
                          }}
                          className="mr-2"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">
                    Urgência
                  </label>
                  <select
                    value={quoteData.urgency}
                    onChange={(e) => handleInputChange('urgency', e.target.value as 'low' | 'medium' | 'high')}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  >
                    <option value="low">Baixa (+ de 30 dias)</option>
                    <option value="medium">Média (15-30 dias)</option>
                    <option value="high">Alta (menos de 15 dias)</option>
                  </select>
                </div>

                <div className="border-t border-gray-600 pt-4">
                  <label className="flex items-center text-white mb-4">
                    <input
                      type="checkbox"
                      checked={quoteData.isOwner}
                      onChange={(e) => handleInputChange('isOwner', e.target.checked)}
                      className="mr-2"
                    />
                    Sou proprietário/administrador deste site
                  </label>

                  {quoteData.isOwner && (
                    <div>
                      <label className="block text-white font-medium mb-2">
                        Email para contato
                      </label>
                      <input
                        type="email"
                        value={quoteData.adminEmail}
                        onChange={(e) => handleInputChange('adminEmail', e.target.value)}
                        placeholder="seu@email.com"
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                      />
                    </div>
                  )}
                </div>

                <Button 
                  onClick={handleStartAnalysis}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                  disabled={!quoteData.url || !quoteData.businessType}
                >
                  <Search className="h-5 w-5 mr-2" />
                  Analisar Site e Gerar Orçamento
                </Button>
              </div>
            </Card>

            {/* Resultados da Análise */}
            {analysis && (
              <Card className="bg-gray-800 border-gray-700 p-6">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <Globe className="h-6 w-6 text-green-400 mr-2" />
                  Análise de {analysis.url}
                </h2>

                {analysis.status === 'analyzing' && (
                  <div className="text-center py-8">
                    <div className="bg-gray-700 rounded-full h-4 mb-4">
                      <div 
                        className="bg-green-400 h-4 rounded-full transition-all duration-500"
                        style={{ width: `${analysis.analysisProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-gray-300">Analisando... {analysis.analysisProgress}%</p>
                  </div>
                )}

                {analysis.status === 'completed' && (
                  <div className="space-y-6">
                    {/* Características Identificadas */}
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Características Identificadas</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-700 rounded-lg p-4">
                          <h4 className="text-green-400 font-medium mb-2">Tipo de Site</h4>
                          <p className="text-white">{analysis.characteristics.type}</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4">
                          <h4 className="text-green-400 font-medium mb-2">Complexidade</h4>
                          <p className="text-white capitalize">{analysis.characteristics.complexity}</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4">
                          <h4 className="text-green-400 font-medium mb-2">Tecnologias</h4>
                          <p className="text-white text-sm">{analysis.characteristics.technologies.join(', ')}</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4">
                          <h4 className="text-green-400 font-medium mb-2">Fatores de Risco</h4>
                          <p className="text-white text-sm">{analysis.characteristics.riskFactors.join(', ') || 'Baixo risco'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Serviços Recomendados */}
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Serviços Recomendados</h3>
                      <div className="space-y-4">
                        {analysis.recommendations.map((rec, index) => (
                          <div key={index} className="bg-gray-700 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="text-white font-semibold">{rec.service}</h4>
                              <div className="text-right">
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                  rec.priority === 'high' ? 'bg-red-400/20 text-red-400' :
                                  rec.priority === 'medium' ? 'bg-yellow-400/20 text-yellow-400' :
                                  'bg-green-400/20 text-green-400'
                                }`}>
                                  {rec.priority === 'high' ? 'ALTA' : rec.priority === 'medium' ? 'MÉDIA' : 'BAIXA'} PRIORIDADE
                                </span>
                              </div>
                            </div>
                            <p className="text-gray-300 text-sm mb-3">{rec.description}</p>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-400">
                                <Clock className="h-4 w-4 inline mr-1" />
                                {rec.duration}
                              </span>
                              <span className="text-green-400 font-bold text-lg">
                                R$ {rec.price.toLocaleString('pt-BR')}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Total e Ações */}
                    <div className="border-t border-gray-600 pt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold text-white">Total Estimado:</span>
                        <span className="text-2xl font-bold text-green-400">
                          R$ {analysis.totalEstimate.toLocaleString('pt-BR')}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                          href="/payment"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors text-center"
                        >
                          <DollarSign className="h-5 w-5 inline mr-2" />
                          Contratar Serviços
                        </Link>
                        
                        {quoteData.isOwner && quoteData.adminEmail && (
                          <div className="flex flex-col sm:flex-row gap-3">
                            <Button
                              onClick={handleRequestPentest}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              <Shield className="h-5 w-5 mr-2" />
                              Solicitar Pentest Rápido
                            </Button>
                            <Link
                              href="/pentest-request"
                              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors text-center"
                            >
                              <FileText className="h-5 w-5 inline mr-2" />
                              Formulário Completo
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            )}
          </div>

          {/* Sidebar Informativa */}
          <div className="space-y-6">
            <Card className="bg-gray-800 border-gray-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Como Funciona</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start">
                  <div className="bg-green-400 text-gray-900 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</div>
                  <p className="text-gray-300">Insira a URL e características do seu site</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-400 text-gray-900 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</div>
                  <p className="text-gray-300">Nossa IA analisa tecnologias e riscos</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-400 text-gray-900 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</div>
                  <p className="text-gray-300">Receba orçamento personalizado instantâneo</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-400 text-gray-900 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">4</div>
                  <p className="text-gray-300">Contrate ou solicite pentest autorizado</p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-800 border-gray-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Fatores de Preço</h3>
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-center">
                  <Code className="h-4 w-4 text-green-400 mr-2" />
                  Complexidade técnica
                </div>
                <div className="flex items-center">
                  <Database className="h-4 w-4 text-green-400 mr-2" />
                  Tipos de dados processados
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-green-400 mr-2" />
                  Volume de usuários
                </div>
                <div className="flex items-center">
                  <Lock className="h-4 w-4 text-green-400 mr-2" />
                  Requisitos de compliance
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-green-400 mr-2" />
                  Urgência do projeto
                </div>
              </div>
            </Card>

            <Card className="bg-gray-800 border-gray-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">🛡️ Garantias</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  Orçamento sem compromisso
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  Análise confidencial
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  Preços transparentes
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  Relatórios detalhados
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
