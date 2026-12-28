"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  Search,
  Filter,
  Tag,
  TrendingUp,
  Shield,
  Eye,
  Heart,
  Share2,
  BookOpen
} from "lucide-react";
import { Card } from "@/components/ui/card";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishDate: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  views: number;
  likes: number;
  featured: boolean;
}

export default function BlogPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'Todos os Artigos', count: 0 },
    { id: 'threats', name: 'Ameaças Cibernéticas', count: 0 },
    { id: 'compliance', name: 'Conformidade', count: 0 },
    { id: 'best-practices', name: 'Melhores Práticas', count: 0 },
    { id: 'case-studies', name: 'Casos de Estudo', count: 0 },
    { id: 'news', name: 'Notícias', count: 0 },
    { id: 'tutorials', name: 'Tutoriais', count: 0 }
  ];

  const mockArticles: Article[] = [
    {
      id: '1',
      title: 'Ransomware em 2024: Tendências e Como se Proteger',
      excerpt: 'Análise completa das principais ameaças de ransomware em 2024 e estratégias eficazes de proteção para empresas.',
      content: 'Conteúdo completo do artigo...',
      author: 'Dr. Carlos Silva',
      publishDate: '2024-01-15',
      readTime: '8 min',
      category: 'threats',
      tags: ['ransomware', 'cibersegurança', 'proteção'],
      image: '/api/placeholder/400/250',
      views: 1250,
      likes: 89,
      featured: true
    },
    {
      id: '2',
      title: 'LGPD: Checklist Completo para Adequação em 2024',
      excerpt: 'Guia prático com todas as etapas necessárias para adequar sua empresa à Lei Geral de Proteção de Dados.',
      content: 'Conteúdo completo do artigo...',
      author: 'Dra. Maria Santos',
      publishDate: '2024-01-12',
      readTime: '12 min',
      category: 'compliance',
      tags: ['lgpd', 'conformidade', 'dados'],
      image: '/api/placeholder/400/250',
      views: 890,
      likes: 67,
      featured: true
    },
    {
      id: '3',
      title: 'Como Implementar Zero Trust em Pequenas Empresas',
      excerpt: 'Estratégias práticas e acessíveis para implementar a arquitetura Zero Trust em empresas de pequeno e médio porte.',
      content: 'Conteúdo completo do artigo...',
      author: 'João Oliveira',
      publishDate: '2024-01-10',
      readTime: '6 min',
      category: 'best-practices',
      tags: ['zero-trust', 'arquitetura', 'pme'],
      image: '/api/placeholder/400/250',
      views: 650,
      likes: 45,
      featured: false
    },
    {
      id: '4',
      title: 'Caso de Sucesso: Como Evitamos um Ataque APT',
      excerpt: 'Relato detalhado de como nossa equipe identificou e neutralizou um ataque APT em uma empresa de tecnologia.',
      content: 'Conteúdo completo do artigo...',
      author: 'Equipe CyberSec Pro',
      publishDate: '2024-01-08',
      readTime: '10 min',
      category: 'case-studies',
      tags: ['apt', 'caso-real', 'prevenção'],
      image: '/api/placeholder/400/250',
      views: 1100,
      likes: 78,
      featured: false
    },
    {
      id: '5',
      title: 'ISO 27001: Passo a Passo para Certificação',
      excerpt: 'Guia completo para implementar e obter a certificação ISO 27001 na sua organização.',
      content: 'Conteúdo completo do artigo...',
      author: 'Ana Costa',
      publishDate: '2024-01-05',
      readTime: '15 min',
      category: 'compliance',
      tags: ['iso27001', 'certificação', 'sgsi'],
      image: '/api/placeholder/400/250',
      views: 720,
      likes: 52,
      featured: false
    },
    {
      id: '6',
      title: 'Phishing: Como Treinar sua Equipe para Identificar Ameaças',
      excerpt: 'Metodologias eficazes para treinar colaboradores na identificação e prevenção de ataques de phishing.',
      content: 'Conteúdo completo do artigo...',
      author: 'Pedro Lima',
      publishDate: '2024-01-03',
      readTime: '7 min',
      category: 'tutorials',
      tags: ['phishing', 'treinamento', 'conscientização'],
      image: '/api/placeholder/400/250',
      views: 950,
      likes: 71,
      featured: false
    }
  ];

  useEffect(() => {
    // Simular carregamento de artigos
    const loadArticles = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setArticles(mockArticles);
      setFilteredArticles(mockArticles);
      setLoading(false);
    };

    loadArticles();
  }, []);

  useEffect(() => {
    let filtered = articles;

    // Filtrar por categoria
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    // Filtrar por termo de busca
    if (searchTerm) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredArticles(filtered);
  }, [articles, selectedCategory, searchTerm]);

  const featuredArticles = articles.filter(article => article.featured);
  const recentArticles = articles.slice(0, 3);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
          <p className="text-slate-400">Carregando artigos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-slate-800 border border-slate-700 rounded-full text-slate-300 text-sm mb-6">
              <BookOpen className="h-4 w-4 mr-2 text-green-400" />
              Blog CyberSec Pro
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Conhecimento em <span className="text-green-400">Cibersegurança</span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Artigos especializados, análises de tendências e insights práticos 
              para manter sua empresa sempre protegida contra as ameaças mais recentes.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="h-5 w-5 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar artigos, temas ou palavras-chave..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16 bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-2 mb-8">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <h2 className="text-2xl font-bold text-white">Artigos em Destaque</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Card key={article.id} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 overflow-hidden group">
                  <div className="aspect-video bg-slate-700 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10" />
                    <div className="absolute bottom-4 left-4 z-20">
                      <span className="inline-block px-3 py-1 bg-green-600 text-white text-xs font-medium rounded-full mb-2">
                        {categories.find(cat => cat.id === article.category)?.name}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-slate-400 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(article.publishDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{article.views}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-slate-400 mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-slate-400" />
                        <span className="text-sm text-slate-400">{article.author}</span>
                      </div>

                      <Link 
                        href={`/blog/${article.id}`}
                        className="inline-flex items-center space-x-1 text-green-400 hover:text-green-300 font-medium transition-colors"
                      >
                        <span>Ler mais</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-8 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Filter className="h-4 w-4" />
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">
              {selectedCategory === 'all' ? 'Todos os Artigos' : categories.find(cat => cat.id === selectedCategory)?.name}
            </h2>
            <span className="text-slate-400">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'artigo' : 'artigos'}
            </span>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <Card key={article.id} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 overflow-hidden group">
                  <div className="aspect-video bg-slate-700 relative overflow-hidden">
                    <div className="absolute top-4 left-4 z-20">
                      <span className="inline-block px-3 py-1 bg-slate-900/80 text-white text-xs font-medium rounded-full">
                        {categories.find(cat => cat.id === article.category)?.name}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-slate-400 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(article.publishDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-green-400 transition-colors line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-slate-400 mb-4 text-sm leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="inline-flex items-center space-x-1 px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
                          <Tag className="h-3 w-3" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-slate-400">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-3 w-3" />
                          <span>{article.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="h-3 w-3" />
                          <span>{article.likes}</span>
                        </div>
                      </div>

                      <Link 
                        href={`/blog/${article.id}`}
                        className="inline-flex items-center space-x-1 text-green-400 hover:text-green-300 text-sm font-medium transition-colors"
                      >
                        <span>Ler</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="h-16 w-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Nenhum artigo encontrado</h3>
              <p className="text-slate-400 mb-6">
                Tente ajustar os filtros ou termos de busca para encontrar o conteúdo desejado.
              </p>
              <button 
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchTerm('');
                }}
                className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <span>Ver todos os artigos</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4">
          <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 text-center">
            <Shield className="h-12 w-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              Mantenha-se Atualizado
            </h3>
            <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
              Receba os artigos mais recentes sobre cibersegurança diretamente no seu e-mail. 
              Conteúdo exclusivo e insights valiosos para proteger sua empresa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu e-mail profissional"
                className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 transition-colors"
              />
              <button className="inline-flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                <span>Assinar</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
