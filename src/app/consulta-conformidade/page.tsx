"use client";

import { useState } from "react";
import { Search, Shield, FileText, Download, CheckCircle, AlertTriangle, Clock, ArrowRight, Building, User, Globe } from "lucide-react";

interface ConsultaConformidade {
  empresa: string;
  setor: string;
  porte: string;
  localizacao: string;
  normasInteresse: string[];
  objetivo: string;
}

interface Recomendacao {
  norma: string;
  prioridade: "alta" | "media" | "baixa";
  obrigatoria: boolean;
  prazo: string;
  custo: string;
  beneficios: string[];
}

export default function ConsultaConformidadePage() {
  const [etapa, setEtapa] = useState(1);
  const [consulta, setConsulta] = useState<ConsultaConformidade>({
    empresa: "",
    setor: "",
    porte: "",
    localizacao: "",
    normasInteresse: [],
    objetivo: ""
  });
  const [recomendacoes, setRecomendacoes] = useState<Recomendacao[]>([]);
  const [carregando, setCarregando] = useState(false);

  const setores = [
    "Tecnologia da Informação",
    "Serviços Financeiros",
    "Saúde",
    "E-commerce",
    "Educação",
    "Governo",
    "Telecomunicações",
    "Energia",
    "Manufatura",
    "Outros"
  ];

  const portes = [
    "Microempresa (até 9 funcionários)",
    "Pequena empresa (10-49 funcionários)", 
    "Média empresa (50-249 funcionários)",
    "Grande empresa (250+ funcionários)"
  ];

  const localizacoes = [
    "Brasil apenas",
    "Brasil + América Latina",
    "Brasil + América do Norte",
    "Brasil + União Europeia",
    "Global"
  ];

  const normasDisponiveis = [
    { id: "lgpd", nome: "LGPD - Lei Geral de Proteção de Dados" },
    { id: "iso27001", nome: "ISO 27001 - Sistema de Gestão de Segurança" },
    { id: "nist", nome: "NIST Cybersecurity Framework" },
    { id: "gdpr", nome: "GDPR - Regulamento Europeu" },
    { id: "pci-dss", nome: "PCI DSS - Segurança de Cartões" },
    { id: "sox", nome: "SOX - Sarbanes-Oxley" },
    { id: "iso27002", nome: "ISO 27002 - Controles de Segurança" },
    { id: "hipaa", nome: "HIPAA - Saúde (EUA)" }
  ];

  const objetivos = [
    "Conformidade regulatória obrigatória",
    "Certificação para vantagem competitiva", 
    "Melhoria da segurança da informação",
    "Preparação para auditoria",
    "Redução de riscos operacionais",
    "Adequação para mercados internacionais"
  ];

  const handleNormaChange = (normaId: string, checked: boolean) => {
    setConsulta(prev => ({
      ...prev,
      normasInteresse: checked 
        ? [...prev.normasInteresse, normaId]
        : prev.normasInteresse.filter(id => id !== normaId)
    }));
  };

  const gerarRecomendacoes = async () => {
    setCarregando(true);
    
    // Simular API call para análise de conformidade
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const novasRecomendacoes: Recomendacao[] = [];

    // Lógica de recomendação baseada no perfil
    if (consulta.localizacao.includes("Brasil")) {
      novasRecomendacoes.push({
        norma: "LGPD - Lei Geral de Proteção de Dados",
        prioridade: "alta",
        obrigatoria: true,
        prazo: "Imediato - já em vigor",
        custo: "R$ 15.000 - R$ 80.000",
        beneficios: ["Conformidade legal", "Evita multas até R$ 50 milhões", "Melhora confiança dos clientes"]
      });
    }

    if (consulta.setor === "Serviços Financeiros" || consulta.normasInteresse.includes("pci-dss")) {
      novasRecomendacoes.push({
        norma: "PCI DSS - Payment Card Industry",
        prioridade: "alta",
        obrigatoria: true,
        prazo: "6-12 meses",
        custo: "US$ 30.000 - US$ 150.000",
        beneficios: ["Proteção contra fraudes", "Compliance obrigatório", "Redução de riscos financeiros"]
      });
    }

    if (consulta.porte.includes("Grande") || consulta.objetivo.includes("competitiva")) {
      novasRecomendacoes.push({
        norma: "ISO 27001 - Sistema de Gestão de Segurança",
        prioridade: "media",
        obrigatoria: false,
        prazo: "6-18 meses",
        custo: "R$ 50.000 - R$ 300.000",
        beneficios: ["Certificação internacional", "Vantagem competitiva", "Melhoria contínua"]
      });
    }

    if (consulta.localizacao.includes("União Europeia")) {
      novasRecomendacoes.push({
        norma: "GDPR - General Data Protection Regulation",
        prioridade: "alta",
        obrigatoria: true,
        prazo: "3-9 meses",
        custo: "€25.000 - €200.000",
        beneficios: ["Acesso ao mercado europeu", "Evita multas até €20 milhões", "Conformidade internacional"]
      });
    }

    if (consulta.setor === "Tecnologia da Informação" || consulta.normasInteresse.includes("nist")) {
      novasRecomendacoes.push({
        norma: "NIST Cybersecurity Framework 2.0",
        prioridade: "media",
        obrigatoria: false,
        prazo: "9-24 meses",
        custo: "R$ 75.000 - R$ 500.000",
        beneficios: ["Framework flexível", "Reconhecimento internacional", "Melhoria da postura de segurança"]
      });
    }

    setRecomendacoes(novasRecomendacoes);
    setCarregando(false);
    setEtapa(3);
  };

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case "alta": return "bg-red-100 text-red-800 border-red-200";
      case "media": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "baixa": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPrioridadeIcon = (prioridade: string) => {
    switch (prioridade) {
      case "alta": return <AlertTriangle className="h-4 w-4" />;
      case "media": return <Clock className="h-4 w-4" />;
      case "baixa": return <CheckCircle className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Consulta de <span className="text-green-400">Conformidade</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Receba recomendações personalizadas de normas e regulamentações 
              baseadas no perfil da sua organização
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${etapa >= 1 ? 'bg-green-600' : 'bg-slate-700'}`}>
              <span className="text-sm font-bold">1</span>
            </div>
            <div className={`w-16 h-1 ${etapa >= 2 ? 'bg-green-600' : 'bg-slate-700'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${etapa >= 2 ? 'bg-green-600' : 'bg-slate-700'}`}>
              <span className="text-sm font-bold">2</span>
            </div>
            <div className={`w-16 h-1 ${etapa >= 3 ? 'bg-green-600' : 'bg-slate-700'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${etapa >= 3 ? 'bg-green-600' : 'bg-slate-700'}`}>
              <span className="text-sm font-bold">3</span>
            </div>
          </div>
          <div className="text-center text-slate-400">
            {etapa === 1 && "Informações da Empresa"}
            {etapa === 2 && "Análise de Necessidades"}
            {etapa === 3 && "Recomendações Personalizadas"}
          </div>
        </div>

        {/* Etapa 1: Informações da Empresa */}
        {etapa === 1 && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Building className="h-6 w-6 text-green-400" />
                Informações da Empresa
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Nome da Empresa
                  </label>
                  <input
                    type="text"
                    value={consulta.empresa}
                    onChange={(e) => setConsulta(prev => ({ ...prev, empresa: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Digite o nome da sua empresa"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Setor de Atuação
                  </label>
                  <select
                    value={consulta.setor}
                    onChange={(e) => setConsulta(prev => ({ ...prev, setor: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Selecione o setor</option>
                    {setores.map(setor => (
                      <option key={setor} value={setor}>{setor}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Porte da Empresa
                  </label>
                  <select
                    value={consulta.porte}
                    onChange={(e) => setConsulta(prev => ({ ...prev, porte: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Selecione o porte</option>
                    {portes.map(porte => (
                      <option key={porte} value={porte}>{porte}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Localização/Mercados de Atuação
                  </label>
                  <select
                    value={consulta.localizacao}
                    onChange={(e) => setConsulta(prev => ({ ...prev, localizacao: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Selecione a localização</option>
                    {localizacoes.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => setEtapa(2)}
                  disabled={!consulta.empresa || !consulta.setor || !consulta.porte || !consulta.localizacao}
                  className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  Próximo: Análise de Necessidades
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Etapa 2: Análise de Necessidades */}
        {etapa === 2 && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-slate-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Search className="h-6 w-6 text-green-400" />
                Análise de Necessidades
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-4">
                    Normas de Interesse (marque todas que se aplicam)
                  </label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {normasDisponiveis.map(norma => (
                      <label key={norma.id} className="flex items-center gap-3 p-3 bg-slate-700 rounded-lg cursor-pointer hover:bg-slate-600 transition-colors">
                        <input
                          type="checkbox"
                          checked={consulta.normasInteresse.includes(norma.id)}
                          onChange={(e) => handleNormaChange(norma.id, e.target.checked)}
                          className="w-4 h-4 text-green-600 bg-slate-700 border-slate-600 rounded focus:ring-green-500"
                        />
                        <span className="text-slate-300">{norma.nome}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Principal Objetivo da Conformidade
                  </label>
                  <select
                    value={consulta.objetivo}
                    onChange={(e) => setConsulta(prev => ({ ...prev, objetivo: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Selecione o objetivo principal</option>
                    {objetivos.map(obj => (
                      <option key={obj} value={obj}>{obj}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setEtapa(1)}
                    className="px-6 py-3 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={gerarRecomendacoes}
                    disabled={!consulta.objetivo}
                    className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {carregando ? "Analisando..." : "Gerar Recomendações"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Etapa 3: Recomendações */}
        {etapa === 3 && (
          <div className="max-w-5xl mx-auto">
            <div className="bg-slate-800 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <FileText className="h-6 w-6 text-green-400" />
                Recomendações Personalizadas
              </h2>

              <div className="bg-slate-700/50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-white mb-2">Resumo da Análise:</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-300">
                  <div><strong>Empresa:</strong> {consulta.empresa}</div>
                  <div><strong>Setor:</strong> {consulta.setor}</div>
                  <div><strong>Porte:</strong> {consulta.porte}</div>
                  <div><strong>Localização:</strong> {consulta.localizacao}</div>
                </div>
              </div>

              <div className="space-y-6">
                {recomendacoes.map((rec, index) => (
                  <div key={index} className="bg-slate-700 rounded-lg p-6 border-l-4 border-green-500">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                          {rec.norma}
                          {rec.obrigatoria && (
                            <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                              Obrigatória
                            </span>
                          )}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>Prazo: {rec.prazo}</span>
                          </div>
                          <div>Custo estimado: {rec.custo}</div>
                        </div>
                      </div>
                      <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getPrioridadeColor(rec.prioridade)}`}>
                        {getPrioridadeIcon(rec.prioridade)}
                        Prioridade {rec.prioridade}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h5 className="font-semibold text-slate-300 mb-2">Principais Benefícios:</h5>
                      <ul className="space-y-1">
                        {rec.beneficios.map((beneficio, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-slate-400">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            {beneficio}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Download className="h-4 w-4" />
                    Baixar Relatório PDF
                  </button>
                  <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors">
                    Solicitar Consultoria
                  </button>
                  <button 
                    onClick={() => { setEtapa(1); setRecomendacoes([]); }}
                    className="px-6 py-3 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Nova Consulta
                  </button>
                </div>
                
                <p className="text-slate-400 text-sm">
                  Este relatório foi gerado com base nas informações fornecidas. 
                  Para uma análise mais detalhada, entre em contato com nossos especialistas.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
