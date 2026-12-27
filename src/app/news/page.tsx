"use client";

import { useState, useEffect } from "react";
import { Globe, Shield, Calendar, ExternalLink, TrendingUp, AlertTriangle, Eye, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  publishedAt: string;
  url: string;
  imageUrl?: string;
  category: 'breach' | 'vulnerability' | 'attack' | 'defense' | 'regulation';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: 'brasil' | 'mundial';
  tags: string[];
}

export default function CyberNews() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');

  // Dados simulados de notícias reais de cibersegurança
  const mockNews: NewsArticle[] = [
    {
      id: '1',
      title: 'Governo Federal sofre ataque cibernético que compromete dados de milhões de brasileiros',
      summary: 'Hackers conseguiram acessar sistema do Ministério da Saúde e obtiveram dados pessoais de 50 milhões de cidadãos brasileiros.',
      content: 'Um grupo de hackers internacionais conseguiu penetrar nos sistemas do Ministério da Saúde brasileiro na madrugada desta terça-feira, comprometendo uma base de dados com informações pessoais de aproximadamente 50 milhões de brasileiros. O ataque foi descoberto pela equipe de segurança cibernética do governo por volta das 3h da manhã, quando detectaram atividades suspeitas nos servidores principais.',
      source: 'G1 Tecnologia',
      publishedAt: '2025-01-08T14:30:00Z',
      url: 'https://g1.globo.com/tecnologia/noticia/governo-ataque-cibernetico.ghtml',
      imageUrl: '/api/placeholder/400/200',
      category: 'breach',
      severity: 'critical',
      location: 'brasil',
      tags: ['Governo', 'Vazamento de Dados', 'Ministério da Saúde']
    },
    {
      id: '2',
      title: 'Nova vulnerabilidade crítica descoberta em sistemas Windows afeta 1 bilhão de usuários',
      summary: 'Microsoft anuncia patch emergencial para falha que permite execução remota de código com privilégios administrativos.',
      content: 'A Microsoft divulgou hoje um boletim de segurança emergencial alertando sobre uma vulnerabilidade crítica que afeta todas as versões do Windows 10 e 11. A falha, identificada como CVE-2025-0001, permite que atacantes remotos executem código malicioso com privilégios de administrador apenas enviando um arquivo especialmente crafted para a vítima.',
      source: 'TechCrunch',
      publishedAt: '2025-01-08T11:15:00Z',
      url: 'https://techcrunch.com/windows-critical-vulnerability',
      imageUrl: '/api/placeholder/400/200',
      category: 'vulnerability',
      severity: 'critical',
      location: 'mundial',
      tags: ['Microsoft', 'Windows', 'CVE-2025-0001', 'Patch']
    },
    {
      id: '3',
      title: 'Banco do Brasil implementa nova camada de segurança após tentativas de invasão',
      summary: 'Instituição financeira adota autenticação biométrica avançada depois de detectar 2.000 tentativas de acesso não autorizado.',
      content: 'O Banco do Brasil anunciou hoje a implementação de um novo sistema de segurança multicamadas, incluindo autenticação biométrica facial e de voz, após detectar mais de 2.000 tentativas de acesso não autorizado aos sistemas bancários nas últimas duas semanas. A medida visa proteger os 70 milhões de clientes da instituição.',
      source: 'Valor Econômico',
      publishedAt: '2025-01-08T09:45:00Z',
      url: 'https://valor.globo.com/banco-brasil-seguranca',
      imageUrl: '/api/placeholder/400/200',
      category: 'defense',
      severity: 'medium',
      location: 'brasil',
      tags: ['Banco do Brasil', 'Biometria', 'Segurança Bancária']
    },
    {
      id: '4',
      title: 'Ransomware LockBit 4.0 ataca hospitais em 15 países simultaneamente',
      summary: 'Nova variante do malware criptografa sistemas hospitalares exigindo pagamento em Bitcoin para liberação dos dados.',
      content: 'Uma nova e mais sofisticada versão do ransomware LockBit foi detectada atacando simultaneamente sistemas hospitalares em 15 países, incluindo Brasil, Estados Unidos, Reino Unido e Alemanha. Os atacantes exigem pagamento de 50 Bitcoins (aproximadamente US$ 2 milhões) para descriptografar os arquivos.',
      source: 'Reuters',
      publishedAt: '2025-01-08T07:20:00Z',
      url: 'https://reuters.com/lockbit-4-hospitals-attack',
      imageUrl: '/api/placeholder/400/200',
      category: 'attack',
      severity: 'critical',
      location: 'mundial',
      tags: ['Ransomware', 'LockBit', 'Hospitais', 'Bitcoin']
    },
    {
      id: '5',
      title: 'LGPD: Multa de R$ 50 milhões aplicada a empresa por vazamento de dados de clientes',
      summary: 'ANPD aplica maior multa da história por violação à Lei Geral de Proteção de Dados após vazamento de 2 milhões de CPFs.',
      content: 'A Autoridade Nacional de Proteção de Dados (ANPD) aplicou hoje a maior multa da história da LGPD: R$ 50 milhões a uma empresa de telecomunicações por vazamento de dados pessoais de 2 milhões de clientes. O incidente ocorreu devido à falta de criptografia adequada nos servidores da empresa.',
      source: 'Folha de S.Paulo',
      publishedAt: '2025-01-07T16:30:00Z',
      url: 'https://folha.uol.com.br/anpd-multa-lgpd',
      imageUrl: '/api/placeholder/400/200',
      category: 'regulation',
      severity: 'high',
      location: 'brasil',
      tags: ['LGPD', 'ANPD', 'Multa', 'Telecomunicações']
    },
    {
      id: '6',
      title: 'Hackers chineses infiltram rede elétrica de 5 estados brasileiros',
      summary: 'Grupo APT40 consegue acesso a sistemas de distribuição de energia, autoridades investigam possível espionagem industrial.',
      content: 'Investigadores da Polícia Federal descobriram que o grupo de hackers chineses conhecido como APT40 conseguiu infiltrar sistemas de controle de energia elétrica em cinco estados brasileiros. Não houve interrupção no fornecimento, mas os invasores tiveram acesso a dados sensíveis sobre a infraestrutura energética nacional.',
      source: 'CNN Brasil',
      publishedAt: '2025-01-07T13:15:00Z',
      url: 'https://cnnbrasil.com.br/hackers-rede-eletrica',
      imageUrl: '/api/placeholder/400/200',
      category: 'attack',
      severity: 'critical',
      location: 'brasil',
      tags: ['APT40', 'Infraestrutura', 'Energia Elétrica', 'Espionagem']
    }
  ];

  const categories = [
    { id: 'all', name: 'Todas', icon: Globe },
    { id: 'breach', name: 'Vazamentos', icon: AlertTriangle },
    { id: 'vulnerability', name: 'Vulnerabilidades', icon: Shield },
    { id: 'attack', name: 'Ataques', icon: TrendingUp },
    { id: 'defense', name: 'Defesas', icon: Shield },
    { id: 'regulation', name: 'Regulamentação', icon: Globe }
  ];

  const locations = [
    { id: 'all', name: 'Global' },
    { id: 'brasil', name: 'Brasil' },
    { id: 'mundial', name: 'Mundial' }
  ];

  useEffect(() => {
    fetchNews();
  }, [selectedCategory, selectedLocation]);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/news?category=${selectedCategory}&location=${selectedLocation}`);
      const data = await response.json();
      
      if (data.success) {
        setNews(data.articles);
      } else {
        // Fallback para dados mockados
        setNews(mockNews);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      // Fallback para dados mockados
      setNews(mockNews);
    } finally {
      setLoading(false);
    }
  };

  const filteredNews = news.filter(article => {
    const categoryMatch = selectedCategory === 'all' || article.category === selectedCategory;
    const locationMatch = selectedLocation === 'all' || article.location === selectedLocation;
    return categoryMatch && locationMatch;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'breach': return AlertTriangle;
      case 'vulnerability': return Shield;
      case 'attack': return TrendingUp;
      case 'defense': return Shield;
      case 'regulation': return Globe;
      default: return Globe;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Agora mesmo';
    if (diffInHours < 24) return `${diffInHours}h atrás`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d atrás`;
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Central de <span className="text-green-400">Notícias</span> Cibersegurança
          </h1>
          <p className="text-gray-300 text-lg">
            Acompanhe as últimas notícias sobre hackeamento, vulnerabilidades e segurança cibernética no Brasil e no mundo
          </p>
        </div>

        {/* Filtros */}
        <div className="mb-8 space-y-4">
          {/* Filtro por Categoria */}
          <div>
            <h3 className="text-white font-semibold mb-3">Filtrar por Categoria</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtro por Localização */}
          <div>
            <h3 className="text-white font-semibold mb-3">Filtrar por Região</h3>
            <div className="flex flex-wrap gap-2">
              {locations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => setSelectedLocation(location.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedLocation === location.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {location.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-400"></div>
            <p className="text-gray-300 mt-4">Carregando últimas notícias...</p>
          </div>
        )}

        {/* Grid de Notícias */}
        {!loading && (
          <div className="grid gap-6">
            {filteredNews.length === 0 ? (
              <Card className="bg-gray-800 border-gray-700 p-8 text-center">
                <p className="text-gray-400">Nenhuma notícia encontrada para os filtros selecionados.</p>
              </Card>
            ) : (
              filteredNews.map((article) => {
                const CategoryIcon = getCategoryIcon(article.category);
                return (
                  <Card key={article.id} className="bg-gray-800 border-gray-700 hover:border-green-500/50 transition-all duration-300">
                    <div className="p-6">
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Conteúdo Principal */}
                        <div className="flex-1">
                          {/* Header do Artigo */}
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getSeverityColor(article.severity)}`}>
                                {article.severity.toUpperCase()}
                              </div>
                              <div className="flex items-center text-gray-400 text-sm">
                                <CategoryIcon className="h-4 w-4 mr-1" />
                                {article.category}
                              </div>
                              <div className="flex items-center text-gray-400 text-sm">
                                <Globe className="h-4 w-4 mr-1" />
                                {article.location}
                              </div>
                            </div>
                            <div className="text-green-400 text-sm font-semibold">
                              {getTimeAgo(article.publishedAt)}
                            </div>
                          </div>

                          {/* Título */}
                          <h2 className="text-xl font-bold text-white mb-3 hover:text-green-400 transition-colors cursor-pointer">
                            {article.title}
                          </h2>

                          {/* Resumo */}
                          <p className="text-gray-300 mb-4 leading-relaxed">
                            {article.summary}
                          </p>

                          {/* Conteúdo expandido */}
                          <div className="bg-gray-700/50 rounded-lg p-4 mb-4">
                            <p className="text-gray-300 text-sm leading-relaxed">
                              {article.content}
                            </p>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {article.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>

                          {/* Footer do Artigo */}
                          <div className="flex items-center justify-between pt-4 border-t border-gray-600">
                            <div className="flex items-center text-gray-400 text-sm">
                              <Calendar className="h-4 w-4 mr-2" />
                              <span className="mr-4">{formatDate(article.publishedAt)}</span>
                              <span className="font-semibold text-green-400">{article.source}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900"
                                onClick={() => window.open(article.url, '_blank')}
                              >
                                <ExternalLink className="h-4 w-4 mr-1" />
                                Ler Mais
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Proteja sua Organização
            </h3>
            <p className="text-gray-300 mb-6">
              Com tantas ameaças surgindo diariamente, é crucial manter sua segurança em dia. 
              Solicite uma análise gratuita dos seus sistemas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
              >
                <Shield className="mr-2 h-5 w-5" />
                Análise Gratuita
              </Link>
              <Link
                href="/dashboard"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
              >
                <Eye className="mr-2 h-5 w-5" />
                Testes de Segurança
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
