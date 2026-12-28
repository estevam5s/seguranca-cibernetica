'use client';

import { Search, Filter, BookOpen, Shield, Users, AlertTriangle, FileText, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: 'knowledge' | 'threat' | 'compliance' | 'education' | 'incident' | 'tool';
  url: string;
  relevance: number;
  tags: string[];
  lastUpdated: Date;
  icon: React.ComponentType<{ className?: string }>;
}

interface SearchCategory {
  id: string;
  name: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const searchDatabase: SearchResult[] = [
  // Knowledge Base
  {
    id: 'kb-owasp-top10',
    title: 'OWASP Top 10 2021 - Guia Completo',
    description: 'Lista atualizada das 10 principais vulnerabilidades de segurança em aplicações web.',
    category: 'knowledge',
    url: '#knowledge-base',
    relevance: 95,
    tags: ['OWASP', 'vulnerabilidades', 'web security', 'top 10'],
    lastUpdated: new Date('2024-01-15'),
    icon: BookOpen
  },
  {
    id: 'kb-ransomware-manual',
    title: 'Manual de Prevenção contra Ransomware',
    description: 'Estratégias completas para prevenção, detecção e resposta a ataques de ransomware.',
    category: 'knowledge',
    url: '#knowledge-base',
    relevance: 92,
    tags: ['ransomware', 'malware', 'prevenção', 'backup'],
    lastUpdated: new Date('2024-02-10'),
    icon: Shield
  },
  
  // Threat Intelligence
  {
    id: 'threat-apt29',
    title: 'APT29 (Cozy Bear) - Análise de TTPs',
    description: 'Análise detalhada das táticas, técnicas e procedimentos do grupo APT29.',
    category: 'threat',
    url: '#threat-intelligence',
    relevance: 88,
    tags: ['APT29', 'Cozy Bear', 'Russia', 'cyber espionage'],
    lastUpdated: new Date('2024-03-05'),
    icon: AlertTriangle
  },
  {
    id: 'threat-zero-day',
    title: 'Vulnerabilidade Zero-day em Apache Struts',
    description: 'Nova vulnerabilidade crítica descoberta no framework Apache Struts.',
    category: 'threat',
    url: '#threat-intelligence',
    relevance: 97,
    tags: ['zero-day', 'Apache Struts', 'CVE-2024-1234', 'critical'],
    lastUpdated: new Date('2024-03-08'),
    icon: Zap
  },

  // Compliance
  {
    id: 'compliance-iso27001',
    title: 'ISO 27001:2022 - Guia de Implementação',
    description: 'Guia completo para implementação da norma ISO 27001 versão 2022.',
    category: 'compliance',
    url: '#compliance-center',
    relevance: 90,
    tags: ['ISO 27001', 'SGSI', 'certificação', 'compliance'],
    lastUpdated: new Date('2024-01-20'),
    icon: FileText
  },
  {
    id: 'compliance-lgpd',
    title: 'LGPD - Kit de Conformidade Completo',
    description: 'Templates, checklists e procedimentos para adequação à Lei Geral de Proteção de Dados.',
    category: 'compliance',
    url: '#compliance-center',
    relevance: 93,
    tags: ['LGPD', 'privacidade', 'dados pessoais', 'Brasil'],
    lastUpdated: new Date('2024-02-28'),
    icon: Shield
  },

  // Education
  {
    id: 'edu-ethical-hacking',
    title: 'Curso de Ethical Hacking Avançado',
    description: 'Curso completo de hacking ético com metodologias de pentest e análise de vulnerabilidades.',
    category: 'education',
    url: '#security-education',
    relevance: 89,
    tags: ['ethical hacking', 'pentest', 'curso', 'certificação'],
    lastUpdated: new Date('2024-03-01'),
    icon: Users
  },
  {
    id: 'edu-incident-response',
    title: 'Especialização em Resposta a Incidentes',
    description: 'Programa de especialização em metodologias de resposta e gestão de incidentes de segurança.',
    category: 'education',
    url: '#security-education',
    relevance: 86,
    tags: ['incident response', 'NIST', 'forensics', 'especialização'],
    lastUpdated: new Date('2024-02-15'),
    icon: AlertTriangle
  },

  // Incident Response
  {
    id: 'ir-ransomware-playbook',
    title: 'Playbook de Resposta a Ransomware',
    description: 'Procedimentos detalhados para resposta a incidentes de ransomware.',
    category: 'incident',
    url: '#incident-response',
    relevance: 94,
    tags: ['ransomware', 'playbook', 'resposta', 'contenção'],
    lastUpdated: new Date('2024-03-03'),
    icon: AlertTriangle
  },
  {
    id: 'ir-data-breach',
    title: 'Resposta a Vazamento de Dados',
    description: 'Procedimentos para gestão de incidentes de vazamento de dados pessoais.',
    category: 'incident',
    url: '#incident-response',
    relevance: 91,
    tags: ['data breach', 'vazamento', 'LGPD', 'ANPD'],
    lastUpdated: new Date('2024-02-25'),
    icon: Shield
  }
];

const categories: SearchCategory[] = [
  { id: 'all', name: 'Todos', count: searchDatabase.length, icon: Search, color: 'slate' },
  { id: 'knowledge', name: 'Base de Conhecimento', count: searchDatabase.filter(r => r.category === 'knowledge').length, icon: BookOpen, color: 'blue' },
  { id: 'threat', name: 'Ameaças', count: searchDatabase.filter(r => r.category === 'threat').length, icon: AlertTriangle, color: 'red' },
  { id: 'compliance', name: 'Compliance', count: searchDatabase.filter(r => r.category === 'compliance').length, icon: FileText, color: 'green' },
  { id: 'education', name: 'Educação', count: searchDatabase.filter(r => r.category === 'education').length, icon: Users, color: 'purple' },
  { id: 'incident', name: 'Incidentes', count: searchDatabase.filter(r => r.category === 'incident').length, icon: Shield, color: 'orange' }
];

export function GlobalSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setResults([]);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    
    // Simular delay de busca
    const searchTimeout = setTimeout(() => {
      const filtered = searchDatabase.filter(item => {
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        const matchesQuery = 
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        
        return matchesCategory && matchesQuery;
      });

      // Ordenar por relevância
      const sorted = filtered.sort((a, b) => b.relevance - a.relevance);
      
      setResults(sorted);
      setShowResults(true);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [searchQuery, selectedCategory]);

  const getCategoryColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'red': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'green': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'purple': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'orange': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="relative">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Buscar por vulnerabilidades, ameaças, normas, cursos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
        />
        {isSearching && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-400"></div>
          </div>
        )}
      </div>

      {/* Categories */}
      {searchQuery && (
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-all duration-200 ${
                selectedCategory === category.id
                  ? getCategoryColor(category.color)
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600'
              }`}
            >
              <category.icon className="h-4 w-4" />
              <span className="text-sm font-medium">{category.name}</span>
              <Badge variant="outline" className="text-xs">
                {category.count}
              </Badge>
            </button>
          ))}
        </div>
      )}

      {/* Search Results */}
      {showResults && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">
              {results.length} resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}
            </h3>
            {results.length > 0 && (
              <span className="text-sm text-slate-400">
                Ordenado por relevância
              </span>
            )}
          </div>

          {results.length === 0 ? (
            <Card className="p-8 bg-slate-900 border border-slate-800 text-center">
              <div className="text-slate-400 mb-2">Nenhum resultado encontrado</div>
              <div className="text-sm text-slate-500">
                Tente usar termos diferentes ou verifique a categoria selecionada
              </div>
            </Card>
          ) : (
            <div className="space-y-3">
              {results.map((result) => (
                <Card key={result.id} className="p-6 bg-slate-900 border border-slate-800 hover:border-green-500/50 transition-all duration-300 cursor-pointer">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-green-500/10 rounded-lg">
                      <result.icon className="h-5 w-5 text-green-400" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-lg font-semibold text-white hover:text-green-400 transition-colors">
                          {result.title}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className={getCategoryColor(
                            categories.find(c => c.id === result.category)?.color || 'slate'
                          )}>
                            {categories.find(c => c.id === result.category)?.name}
                          </Badge>
                          <span className="text-sm text-slate-400">
                            {result.relevance}% relevante
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-slate-400 mb-3">{result.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {result.tags.slice(0, 4).map((tag, index) => (
                            <span key={index} className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-xs">
                              {tag}
                            </span>
                          ))}
                          {result.tags.length > 4 && (
                            <span className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-xs">
                              +{result.tags.length - 4}
                            </span>
                          )}
                        </div>
                        
                        <span className="text-sm text-slate-500">
                          Atualizado em {formatDate(result.lastUpdated)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Popular Searches */}
      {!searchQuery && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-white mb-4">Buscas Populares</h3>
          <div className="flex flex-wrap gap-2">
            {['OWASP Top 10', 'Ransomware', 'ISO 27001', 'LGPD', 'Zero-day', 'APT', 'Phishing', 'Incident Response'].map((term) => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="px-3 py-2 bg-slate-800 text-slate-400 rounded-lg hover:bg-slate-700 hover:text-white transition-all duration-200 text-sm"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
