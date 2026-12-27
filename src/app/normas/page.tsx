"use client";

import { useState } from "react";
import { Search, Shield, Book, Globe, Building, FileText, ExternalLink, Calendar, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface Norma {
  id: string;
  titulo: string;
  codigo: string;
  categoria: "iso" | "nist" | "lgpd" | "internacional" | "setor" | "nacional";
  tipo: "obrigatoria" | "recomendada" | "voluntaria";
  versao: string;
  dataAtualizacao: string;
  proximaRevisao: string;
  status: "vigente" | "revisao" | "nova" | "descontinuada";
  descricao: string;
  aplicabilidade: string[];
  link?: string;
  prazoImplementacao?: string;
  multa?: string;
  orgaoRegulador?: string;
}

const normasData: Norma[] = [
  // ISO Standards
  {
    id: "iso27001",
    titulo: "ISO/IEC 27001:2022 - Sistema de Gestão de Segurança da Informação",
    codigo: "ISO/IEC 27001:2022",
    categoria: "iso",
    tipo: "voluntaria",
    versao: "2022",
    dataAtualizacao: "2022-10-25",
    proximaRevisao: "2027-10-25",
    status: "vigente",
    descricao: "Especifica os requisitos para estabelecer, implementar, manter e melhorar continuamente um sistema de gestão da segurança da informação.",
    aplicabilidade: ["Todas as organizações", "Setor público", "Setor privado"],
    link: "https://www.iso.org/standard/27001",
    prazoImplementacao: "Não especificado"
  },
  {
    id: "iso27002",
    titulo: "ISO/IEC 27002:2022 - Código de Práticas para Controles de Segurança",
    codigo: "ISO/IEC 27002:2022",
    categoria: "iso",
    tipo: "recomendada",
    versao: "2022",
    dataAtualizacao: "2022-02-15",
    proximaRevisao: "2027-02-15",
    status: "vigente",
    descricao: "Fornece diretrizes para controles de segurança da informação aplicáveis para uso em SGSI.",
    aplicabilidade: ["Organizações certificadas ISO 27001", "Empresas de tecnologia"],
    link: "https://www.iso.org/standard/27002"
  },
  {
    id: "iso27017",
    titulo: "ISO/IEC 27017:2015 - Controles de Segurança para Cloud Computing",
    codigo: "ISO/IEC 27017:2015",
    categoria: "iso",
    tipo: "recomendada",
    versao: "2015",
    dataAtualizacao: "2015-12-01",
    proximaRevisao: "2025-12-01",
    status: "revisao",
    descricao: "Diretrizes de segurança da informação para serviços de computação em nuvem baseadas na ISO/IEC 27002.",
    aplicabilidade: ["Provedores de cloud", "Usuários de serviços cloud"],
    link: "https://www.iso.org/standard/43757.html"
  },
  {
    id: "iso27018",
    titulo: "ISO/IEC 27018:2019 - Proteção de Dados Pessoais na Nuvem",
    codigo: "ISO/IEC 27018:2019",
    categoria: "iso",
    tipo: "recomendada",
    versao: "2019",
    dataAtualizacao: "2019-01-15",
    proximaRevisao: "2024-01-15",
    status: "vigente",
    descricao: "Código de prática para proteção de informações pessoalmente identificáveis (PII) em nuvens públicas.",
    aplicabilidade: ["Provedores de cloud pública", "Processadores de dados pessoais"],
    link: "https://www.iso.org/standard/76559.html"
  },

  // LGPD e Regulamentações Nacionais
  {
    id: "lgpd",
    titulo: "Lei Geral de Proteção de Dados - LGPD",
    codigo: "Lei nº 13.709/2018",
    categoria: "lgpd",
    tipo: "obrigatoria",
    versao: "2024",
    dataAtualizacao: "2024-08-01",
    proximaRevisao: "2025-08-01",
    status: "vigente",
    descricao: "Regula o tratamento de dados pessoais, inclusive nos meios digitais, por pessoa natural ou por pessoa jurídica de direito público ou privado.",
    aplicabilidade: ["Todas as empresas que tratam dados pessoais", "Órgãos públicos", "Pessoas físicas"],
    multa: "Até R$ 50 milhões ou 2% do faturamento",
    orgaoRegulador: "ANPD - Autoridade Nacional de Proteção de Dados",
    prazoImplementacao: "Já em vigor desde setembro de 2020"
  },
  {
    id: "marco-civil",
    titulo: "Marco Civil da Internet",
    codigo: "Lei nº 12.965/2014",
    categoria: "nacional",
    tipo: "obrigatoria",
    versao: "2014",
    dataAtualizacao: "2014-04-23",
    proximaRevisao: "Sem previsão",
    status: "vigente",
    descricao: "Estabelece princípios, garantias, direitos e deveres para o uso da Internet no Brasil.",
    aplicabilidade: ["Provedores de internet", "Empresas com presença online", "Usuários de internet"],
    multa: "Variável conforme infração",
    orgaoRegulador: "Diversos (ANATEL, CGI.br, etc.)"
  },

  // NIST Framework
  {
    id: "nist-csf",
    titulo: "NIST Cybersecurity Framework 2.0",
    codigo: "NIST CSF 2.0",
    categoria: "nist",
    tipo: "recomendada",
    versao: "2.0",
    dataAtualizacao: "2024-02-26",
    proximaRevisao: "2029-02-26",
    status: "nova",
    descricao: "Framework para melhorar a segurança cibernética e a resiliência de infraestruturas críticas.",
    aplicabilidade: ["Infraestruturas críticas", "Organizações governamentais", "Empresas privadas"],
    link: "https://www.nist.gov/cyberframework"
  },
  {
    id: "nist-800-53",
    titulo: "NIST SP 800-53 Rev. 5 - Controles de Segurança e Privacidade",
    codigo: "NIST SP 800-53 Rev. 5",
    categoria: "nist",
    tipo: "recomendada",
    versao: "Rev. 5",
    dataAtualizacao: "2020-09-23",
    proximaRevisao: "2025-09-23",
    status: "vigente",
    descricao: "Catálogo de controles de segurança e privacidade para sistemas de informação federais e organizações.",
    aplicabilidade: ["Órgãos governamentais americanos", "Fornecedores do governo", "Empresas internacionais"],
    link: "https://csrc.nist.gov/publications/detail/sp/800-53/rev-5/final"
  },

  // Regulamentações Setoriais
  {
    id: "pci-dss",
    titulo: "Payment Card Industry Data Security Standard",
    codigo: "PCI DSS v4.0",
    categoria: "setor",
    tipo: "obrigatoria",
    versao: "4.0",
    dataAtualizacao: "2022-03-31",
    proximaRevisao: "2025-03-31",
    status: "vigente",
    descricao: "Padrão de segurança para organizações que processam, armazenam ou transmitem dados de cartões de pagamento.",
    aplicabilidade: ["Comerciantes", "Processadores de pagamento", "Bancos", "Provedores de serviços"],
    multa: "US$ 5.000 a US$ 100.000 por mês",
    orgaoRegulador: "PCI Security Standards Council"
  },
  {
    id: "sox",
    titulo: "Sarbanes-Oxley Act - Seção 404",
    codigo: "SOX 404",
    categoria: "setor",
    tipo: "obrigatoria",
    versao: "2024",
    dataAtualizacao: "2002-07-30",
    proximaRevisao: "Contínua",
    status: "vigente",
    descricao: "Estabelece controles internos sobre relatórios financeiros para empresas públicas.",
    aplicabilidade: ["Empresas listadas em bolsas americanas", "Subsidiárias de empresas americanas"],
    multa: "Até US$ 5 milhões e 25 anos de prisão",
    orgaoRegulador: "SEC - Securities and Exchange Commission"
  },

  // Regulamentações Internacionais
  {
    id: "gdpr",
    titulo: "General Data Protection Regulation - GDPR",
    codigo: "Regulamento (UE) 2016/679",
    categoria: "internacional",
    tipo: "obrigatoria",
    versao: "2018",
    dataAtualizacao: "2018-05-25",
    proximaRevisao: "2024-05-25",
    status: "vigente",
    descricao: "Regulamento da União Europeia sobre proteção de dados e privacidade na UE e Área Econômica Europeia.",
    aplicabilidade: ["Empresas que operam na UE", "Processadores de dados de cidadãos europeus"],
    multa: "Até €20 milhões ou 4% do faturamento global",
    orgaoRegulador: "Autoridades de Proteção de Dados da UE"
  },
  {
    id: "nis2",
    titulo: "Network and Information Security Directive 2",
    codigo: "Diretiva (UE) 2022/2555",
    categoria: "internacional",
    tipo: "obrigatoria",
    versao: "2022",
    dataAtualizacao: "2022-12-14",
    proximaRevisao: "2027-12-14",
    status: "nova",
    descricao: "Medidas para um alto nível comum de segurança de redes e sistemas de informação na União.",
    aplicabilidade: ["Setores essenciais e importantes na UE", "Provedores de serviços digitais"],
    multa: "Até €10 milhões ou 2% do faturamento",
    orgaoRegulador: "Autoridades nacionais competentes da UE"
  }
];

export default function NormasPage() {
  const [filtroCategoria, setFiltroCategoria] = useState<string>("all");
  const [filtroTipo, setFiltroTipo] = useState<string>("all");
  const [filtroStatus, setFiltroStatus] = useState<string>("all");
  const [busca, setBusca] = useState("");

  const normasFiltradas = normasData.filter(norma => {
    const matchCategoria = filtroCategoria === "all" || norma.categoria === filtroCategoria;
    const matchTipo = filtroTipo === "all" || norma.tipo === filtroTipo;
    const matchStatus = filtroStatus === "all" || norma.status === filtroStatus;
    const matchBusca = busca === "" || 
      norma.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      norma.codigo.toLowerCase().includes(busca.toLowerCase()) ||
      norma.descricao.toLowerCase().includes(busca.toLowerCase());
    
    return matchCategoria && matchTipo && matchStatus && matchBusca;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "vigente": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "revisao": return <Clock className="h-4 w-4 text-yellow-500" />;
      case "nova": return <AlertTriangle className="h-4 w-4 text-blue-500" />;
      case "descontinuada": return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default: return <CheckCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case "obrigatoria": return "bg-red-100 text-red-800";
      case "recomendada": return "bg-yellow-100 text-yellow-800";
      case "voluntaria": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoriaIcon = (categoria: string) => {
    switch (categoria) {
      case "iso": return <Globe className="h-5 w-5 text-blue-500" />;
      case "nist": return <Shield className="h-5 w-5 text-purple-500" />;
      case "lgpd": return <Book className="h-5 w-5 text-green-500" />;
      case "nacional": return <Building className="h-5 w-5 text-yellow-500" />;
      case "setor": return <FileText className="h-5 w-5 text-orange-500" />;
      case "internacional": return <Globe className="h-5 w-5 text-red-500" />;
      default: return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Normas e Regulamentações de 
              <span className="text-green-400"> Segurança da Informação</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Mantenha-se atualizado com as principais normas, regulamentações e frameworks 
              de segurança da informação vigentes em 2025
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filtros e Busca */}
        <div className="bg-slate-800 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Busca */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar normas..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Filtro Categoria */}
            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todas as Categorias</option>
              <option value="iso">ISO/IEC</option>
              <option value="nist">NIST</option>
              <option value="lgpd">LGPD</option>
              <option value="nacional">Nacional</option>
              <option value="setor">Setorial</option>
              <option value="internacional">Internacional</option>
            </select>

            {/* Filtro Tipo */}
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todos os Tipos</option>
              <option value="obrigatoria">Obrigatória</option>
              <option value="recomendada">Recomendada</option>
              <option value="voluntaria">Voluntária</option>
            </select>

            {/* Filtro Status */}
            <select
              value={filtroStatus}
              onChange={(e) => setFiltroStatus(e.target.value)}
              className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todos os Status</option>
              <option value="vigente">Vigente</option>
              <option value="revisao">Em Revisão</option>
              <option value="nova">Nova</option>
              <option value="descontinuada">Descontinuada</option>
            </select>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-green-400 mb-2">{normasData.length}</div>
            <div className="text-slate-300">Total de Normas</div>
          </div>
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-red-400 mb-2">
              {normasData.filter(n => n.tipo === "obrigatoria").length}
            </div>
            <div className="text-slate-300">Obrigatórias</div>
          </div>
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-blue-400 mb-2">
              {normasData.filter(n => n.status === "nova").length}
            </div>
            <div className="text-slate-300">Novas em 2024/25</div>
          </div>
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-2">
              {normasData.filter(n => n.status === "revisao").length}
            </div>
            <div className="text-slate-300">Em Revisão</div>
          </div>
        </div>

        {/* Lista de Normas */}
        <div className="grid gap-6">
          {normasFiltradas.map((norma) => (
            <div key={norma.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition-all">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                {/* Informações Principais */}
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    {getCategoriaIcon(norma.categoria)}
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {norma.titulo}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-slate-400">
                        <span className="font-mono">{norma.codigo}</span>
                        <span>•</span>
                        <span>Versão {norma.versao}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(norma.status)}
                          <span className="capitalize">{norma.status}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-300 mb-4">{norma.descricao}</p>

                  {/* Aplicabilidade */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-400 mb-2">Aplicabilidade:</h4>
                    <div className="flex flex-wrap gap-2">
                      {norma.aplicabilidade.map((item, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Informações Regulatórias */}
                  {(norma.multa || norma.orgaoRegulador || norma.prazoImplementacao) && (
                    <div className="bg-slate-700/50 rounded-lg p-4 mb-4">
                      {norma.orgaoRegulador && (
                        <div className="mb-2">
                          <span className="text-sm font-semibold text-slate-400">Órgão Regulador: </span>
                          <span className="text-slate-300">{norma.orgaoRegulador}</span>
                        </div>
                      )}
                      {norma.multa && (
                        <div className="mb-2">
                          <span className="text-sm font-semibold text-slate-400">Multa: </span>
                          <span className="text-red-400">{norma.multa}</span>
                        </div>
                      )}
                      {norma.prazoImplementacao && (
                        <div>
                          <span className="text-sm font-semibold text-slate-400">Prazo: </span>
                          <span className="text-slate-300">{norma.prazoImplementacao}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Sidebar com Informações */}
                <div className="lg:w-80 space-y-4">
                  {/* Tipo */}
                  <div>
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getTipoColor(norma.tipo)}`}>
                      {norma.tipo === "obrigatoria" ? "Obrigatória" : 
                       norma.tipo === "recomendada" ? "Recomendada" : "Voluntária"}
                    </span>
                  </div>

                  {/* Datas */}
                  <div className="bg-slate-700/50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Atualização:</span>
                      <span className="text-slate-300">
                        {new Date(norma.dataAtualizacao).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Próxima Revisão:</span>
                      <span className="text-slate-300">
                        {new Date(norma.proximaRevisao).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>

                  {/* Link Externo */}
                  {norma.link && (
                    <a
                      href={norma.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Ver Documentação
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {normasFiltradas.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 text-lg mb-4">
              Nenhuma norma encontrada com os filtros aplicados.
            </div>
            <button
              onClick={() => {
                setFiltroCategoria("all");
                setFiltroTipo("all");
                setFiltroStatus("all");
                setBusca("");
              }}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
