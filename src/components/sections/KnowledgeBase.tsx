'use client';

import { Book, FileText, Shield, Users, Zap, AlertTriangle, Download, ArrowRight, Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Article {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  downloads: number;
  lastUpdated: string;
  icon: React.ComponentType<{ className?: string }>;
}

const knowledgeArticles: Article[] = [
  {
    id: '1',
    title: 'Guia Completo de OWASP Top 10 2023',
    description: 'Análise detalhada das 10 principais vulnerabilidades de aplicações web segundo a OWASP, com exemplos práticos e soluções.',
    category: 'Vulnerabilidades',
    readTime: '45 min',
    difficulty: 'Intermediário',
    downloads: 15420,
    lastUpdated: '2023-12-15',
    icon: Shield
  },
  {
    id: '2',
    title: 'Manual de Resposta a Ransomware',
    description: 'Procedimentos completos para detecção, contenção e recuperação de ataques de ransomware em ambientes corporativos.',
    category: 'Incident Response',
    readTime: '60 min',
    difficulty: 'Avançado',
    downloads: 8930,
    lastUpdated: '2024-01-20',
    icon: AlertTriangle
  },
  {
    id: '3',
    title: 'Implementação de Zero Trust Architecture',
    description: 'Guia prático para implementar arquitetura Zero Trust em infraestruturas corporativas modernas.',
    category: 'Arquitetura',
    readTime: '90 min',
    difficulty: 'Avançado',
    downloads: 6750,
    lastUpdated: '2024-02-10',
    icon: Zap
  },
  {
    id: '4',
    title: 'Checklist de Hardening Windows Server',
    description: 'Lista completa de configurações de segurança para Windows Server 2019/2022 baseada em benchmarks do CIS.',
    category: 'Hardening',
    readTime: '30 min',
    difficulty: 'Intermediário',
    downloads: 12800,
    lastUpdated: '2024-03-05',
    icon: FileText
  },
  {
    id: '5',
    title: 'Treinamento de Conscientização Anti-Phishing',
    description: 'Material completo para treinamento de colaboradores sobre identificação e prevenção de ataques de phishing.',
    category: 'Awareness',
    readTime: '25 min',
    difficulty: 'Iniciante',
    downloads: 22150,
    lastUpdated: '2024-01-15',
    icon: Users
  },
  {
    id: '6',
    title: 'Metodologia de Pentest em APIs RESTful',
    description: 'Abordagem sistemática para testes de penetração em APIs REST, incluindo ferramentas e técnicas avançadas.',
    category: 'Pentest',
    readTime: '75 min',
    difficulty: 'Avançado',
    downloads: 5620,
    lastUpdated: '2024-02-28',
    icon: Book
  }
];

const categories = ['Todos', 'Vulnerabilidades', 'Incident Response', 'Arquitetura', 'Hardening', 'Awareness', 'Pentest'];

export function KnowledgeBase() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArticles = knowledgeArticles.filter(article => {
    const matchesCategory = selectedCategory === 'Todos' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Iniciante': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Intermediário': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Avançado': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <section id="knowledge-base" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Base de <span className="text-blue-400">Conhecimento</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-4xl mx-auto">
            Acesso completo a guias, manuais, cartilhas e documentações técnicas para fortalecer 
            a postura de segurança da sua organização
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Buscar por título ou conteúdo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="p-6 bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <article.icon className="h-6 w-6 text-blue-400" />
                </div>
                <Badge variant="outline" className={getDifficultyColor(article.difficulty)}>
                  {article.difficulty}
                </Badge>
              </div>

              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {article.title}
              </h3>

              <p className="text-slate-400 mb-4 leading-relaxed">
                {article.description}
              </p>

              <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                <span>📖 {article.readTime}</span>
                <span>⬇️ {article.downloads.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <Badge variant="outline" className="text-xs text-slate-400 border-slate-700 mb-1">
                    {article.category}
                  </Badge>
                  <span className="text-xs text-slate-500">
                    Atualizado: {new Date(article.lastUpdated).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 group-hover:scale-105">
                  <Download className="h-4 w-4" />
                  <span>Baixar</span>
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">150+</div>
            <div className="text-slate-400">Documentos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">500K+</div>
            <div className="text-slate-400">Downloads</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">25+</div>
            <div className="text-slate-400">Categorias</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">99%</div>
            <div className="text-slate-400">Satisfação</div>
          </div>
        </div>
      </div>
    </section>
  );
}
