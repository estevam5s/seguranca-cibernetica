"use client";

import { useState } from "react";
import { BookOpen, Download, Play, FileText, Users, Clock, Star, Search, Filter } from "lucide-react";

interface Recurso {
  id: string;
  titulo: string;
  tipo: "guia" | "template" | "checklist" | "video" | "webinar" | "ebook";
  categoria: "lgpd" | "iso27001" | "nist" | "gdpr" | "geral" | "implementacao";
  descricao: string;
  duracao?: string;
  nivel: "iniciante" | "intermediario" | "avancado";
  downloads: number;
  avaliacao: number;
  gratuito: boolean;
  autor: string;
  dataPublicacao: string;
  tags: string[];
}

const recursos: Recurso[] = [
  {
    id: "lgpd-checklist",
    titulo: "Checklist Completo de Adequação LGPD",
    tipo: "checklist",
    categoria: "lgpd",
    descricao: "Lista de verificação completa com todos os requisitos necessários para adequação à Lei Geral de Proteção de Dados.",
    nivel: "intermediario",
    downloads: 2847,
    avaliacao: 4.8,
    gratuito: true,
    autor: "Equipe CyberSec Pro",
    dataPublicacao: "2024-08-15",
    tags: ["LGPD", "Compliance", "Checklist", "Brasil"]
  },
  {
    id: "iso27001-guia",
    titulo: "Guia de Implementação ISO 27001:2022",
    tipo: "guia",
    categoria: "iso27001",
    descricao: "Guia passo-a-passo para implementação do Sistema de Gestão de Segurança da Informação conforme ISO 27001:2022.",
    duracao: "45 min leitura",
    nivel: "avancado",
    downloads: 1523,
    avaliacao: 4.9,
    gratuito: false,
    autor: "Dr. Carlos Silva",
    dataPublicacao: "2024-07-20",
    tags: ["ISO 27001", "SGSI", "Implementação", "Certificação"]
  },
  {
    id: "nist-webinar",
    titulo: "Webinar: NIST Cybersecurity Framework 2.0",
    tipo: "webinar",
    categoria: "nist",
    descricao: "Apresentação das principais novidades e atualizações do NIST CSF 2.0 lançado em 2024.",
    duracao: "1h 30min",
    nivel: "intermediario",
    downloads: 892,
    avaliacao: 4.7,
    gratuito: true,
    autor: "Ana Paula Rodrigues",
    dataPublicacao: "2024-09-01",
    tags: ["NIST", "Framework", "Cibersegurança", "Atualização"]
  },
  {
    id: "gdpr-template",
    titulo: "Templates GDPR para DPO",
    tipo: "template",
    categoria: "gdpr",
    descricao: "Conjunto de templates editáveis para Data Protection Officers incluindo DPIA, registros de atividades e políticas.",
    nivel: "avancado",
    downloads: 654,
    avaliacao: 4.6,
    gratuito: false,
    autor: "Maria Santos",
    dataPublicacao: "2024-06-10",
    tags: ["GDPR", "DPO", "Templates", "União Europeia"]
  },
  {
    id: "seguranca-basica",
    titulo: "E-book: Fundamentos de Segurança da Informação",
    tipo: "ebook",
    categoria: "geral",
    descricao: "Introdução completa aos conceitos fundamentais de segurança da informação para iniciantes.",
    duracao: "2h leitura",
    nivel: "iniciante",
    downloads: 5234,
    avaliacao: 4.5,
    gratuito: true,
    autor: "João Mendes",
    dataPublicacao: "2024-05-15",
    tags: ["Segurança", "Fundamentos", "Iniciante", "E-book"]
  },
  {
    id: "implementacao-video",
    titulo: "Série de Vídeos: Implementação de Controles",
    tipo: "video",
    categoria: "implementacao",
    descricao: "Série de 10 vídeos práticos mostrando como implementar os principais controles de segurança.",
    duracao: "5h total",
    nivel: "intermediario",
    downloads: 1876,
    avaliacao: 4.8,
    gratuito: false,
    autor: "Ricardo Ferreira",
    dataPublicacao: "2024-08-30",
    tags: ["Vídeo", "Controles", "Implementação", "Prático"]
  },
  {
    id: "riscos-template",
    titulo: "Template de Análise de Riscos",
    tipo: "template",
    categoria: "geral",
    descricao: "Planilha Excel completa para análise e gestão de riscos de segurança da informação.",
    nivel: "intermediario",
    downloads: 3421,
    avaliacao: 4.7,
    gratuito: true,
    autor: "Equipe CyberSec Pro",
    dataPublicacao: "2024-07-05",
    tags: ["Riscos", "Template", "Excel", "Gestão"]
  },
  {
    id: "incidentes-guia",
    titulo: "Guia de Resposta a Incidentes",
    tipo: "guia",
    categoria: "implementacao",
    descricao: "Manual completo para criação e implementação de um plano de resposta a incidentes de segurança.",
    duracao: "30 min leitura",
    nivel: "avancado",
    downloads: 1287,
    avaliacao: 4.9,
    gratuito: false,
    autor: "Luiza Costa",
    dataPublicacao: "2024-08-01",
    tags: ["Incidentes", "Resposta", "Plano", "Manual"]
  }
];

export default function RecursosPage() {
  const [filtroTipo, setFiltroTipo] = useState<string>("all");
  const [filtroCategoria, setFiltroCategoria] = useState<string>("all");
  const [filtroNivel, setFiltroNivel] = useState<string>("all");
  const [filtroGratuito, setFiltroGratuito] = useState<boolean | null>(null);
  const [busca, setBusca] = useState("");

  const recursosFiltered = recursos.filter(recurso => {
    const matchTipo = filtroTipo === "all" || recurso.tipo === filtroTipo;
    const matchCategoria = filtroCategoria === "all" || recurso.categoria === filtroCategoria;
    const matchNivel = filtroNivel === "all" || recurso.nivel === filtroNivel;
    const matchGratuito = filtroGratuito === null || recurso.gratuito === filtroGratuito;
    const matchBusca = busca === "" || 
      recurso.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      recurso.descricao.toLowerCase().includes(busca.toLowerCase()) ||
      recurso.tags.some(tag => tag.toLowerCase().includes(busca.toLowerCase()));
    
    return matchTipo && matchCategoria && matchNivel && matchGratuito && matchBusca;
  });

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case "guia": return <BookOpen className="h-5 w-5" />;
      case "template": return <FileText className="h-5 w-5" />;
      case "checklist": return <FileText className="h-5 w-5" />;
      case "video": return <Play className="h-5 w-5" />;
      case "webinar": return <Users className="h-5 w-5" />;
      case "ebook": return <BookOpen className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case "guia": return "bg-blue-100 text-blue-800";
      case "template": return "bg-green-100 text-green-800";
      case "checklist": return "bg-yellow-100 text-yellow-800";
      case "video": return "bg-red-100 text-red-800";
      case "webinar": return "bg-purple-100 text-purple-800";
      case "ebook": return "bg-indigo-100 text-indigo-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case "iniciante": return "text-green-400";
      case "intermediario": return "text-yellow-400";
      case "avancado": return "text-red-400";
      default: return "text-slate-400";
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Recursos <span className="text-green-400">Educacionais</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Guias, templates, checklists e conteúdos educacionais para implementação 
              de normas e melhoria da postura de segurança
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filtros */}
        <div className="bg-slate-800 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            {/* Busca */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar recursos..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Filtro Tipo */}
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todos os Tipos</option>
              <option value="guia">Guias</option>
              <option value="template">Templates</option>
              <option value="checklist">Checklists</option>
              <option value="video">Vídeos</option>
              <option value="webinar">Webinars</option>
              <option value="ebook">E-books</option>
            </select>

            {/* Filtro Categoria */}
            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todas as Categorias</option>
              <option value="lgpd">LGPD</option>
              <option value="iso27001">ISO 27001</option>
              <option value="nist">NIST</option>
              <option value="gdpr">GDPR</option>
              <option value="geral">Geral</option>
              <option value="implementacao">Implementação</option>
            </select>

            {/* Filtro Nível */}
            <select
              value={filtroNivel}
              onChange={(e) => setFiltroNivel(e.target.value)}
              className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todos os Níveis</option>
              <option value="iniciante">Iniciante</option>
              <option value="intermediario">Intermediário</option>
              <option value="avancado">Avançado</option>
            </select>

            {/* Filtro Gratuito */}
            <select
              value={filtroGratuito === null ? "all" : filtroGratuito.toString()}
              onChange={(e) => {
                const value = e.target.value;
                setFiltroGratuito(value === "all" ? null : value === "true");
              }}
              className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todos</option>
              <option value="true">Gratuitos</option>
              <option value="false">Premium</option>
            </select>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-green-400 mb-2">{recursos.length}</div>
            <div className="text-slate-300">Total de Recursos</div>
          </div>
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-blue-400 mb-2">
              {recursos.filter(r => r.gratuito).length}
            </div>
            <div className="text-slate-300">Recursos Gratuitos</div>
          </div>
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-2">
              {recursos.reduce((sum, r) => sum + r.downloads, 0).toLocaleString()}
            </div>
            <div className="text-slate-300">Total de Downloads</div>
          </div>
          <div className="bg-slate-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2">4.7</div>
            <div className="text-slate-300">Avaliação Média</div>
          </div>
        </div>

        {/* Grid de Recursos */}
        <div className="grid gap-6">
          {recursosFiltered.map((recurso) => (
            <div key={recurso.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition-all">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Informações Principais */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center justify-center text-green-400">
                      {getTipoIcon(recurso.tipo)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">{recurso.titulo}</h3>
                        {recurso.gratuito && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                            Gratuito
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-400 mb-2">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getTipoColor(recurso.tipo)}`}>
                          {recurso.tipo.charAt(0).toUpperCase() + recurso.tipo.slice(1)}
                        </span>
                        <span className={`font-medium ${getNivelColor(recurso.nivel)}`}>
                          {recurso.nivel.charAt(0).toUpperCase() + recurso.nivel.slice(1)}
                        </span>
                        {recurso.duracao && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{recurso.duracao}</span>
                          </div>
                        )}
                      </div>
                      <p className="text-slate-300 mb-4">{recurso.descricao}</p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {recurso.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Autor e Data */}
                      <div className="text-sm text-slate-400">
                        <span>Por {recurso.autor}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(recurso.dataPublicacao).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sidebar com Estatísticas */}
                <div className="lg:w-60 space-y-4">
                  {/* Avaliação */}
                  <div className="bg-slate-700/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="font-semibold text-white">{recurso.avaliacao}</span>
                    </div>
                    <div className="text-sm text-slate-400">{recurso.downloads.toLocaleString()} downloads</div>
                  </div>

                  {/* Botão de Download */}
                  <button className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 font-semibold">
                    <Download className="h-4 w-4" />
                    {recurso.gratuito ? "Download Gratuito" : "Comprar Recurso"}
                  </button>

                  {/* Preview (se aplicável) */}
                  {(recurso.tipo === "video" || recurso.tipo === "webinar") && (
                    <button className="w-full px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2">
                      <Play className="h-4 w-4" />
                      Preview
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {recursosFiltered.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 text-lg mb-4">
              Nenhum recurso encontrado com os filtros aplicados.
            </div>
            <button
              onClick={() => {
                setFiltroTipo("all");
                setFiltroCategoria("all");
                setFiltroNivel("all");
                setFiltroGratuito(null);
                setBusca("");
              }}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Limpar Filtros
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 text-center bg-slate-800 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-white mb-4">
            Não encontrou o que procurava?
          </h3>
          <p className="text-slate-300 mb-6">
            Nossa equipe pode criar recursos personalizados para as necessidades da sua organização.
          </p>
          <button className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors">
            Solicitar Recurso Personalizado
          </button>
        </div>
      </div>
    </div>
  );
}
