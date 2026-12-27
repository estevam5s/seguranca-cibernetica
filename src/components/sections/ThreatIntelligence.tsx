'use client';

import { AlertTriangle, TrendingUp, Globe, Clock, Eye, Shield, Zap, Users, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ThreatNews {
  id: string;
  title: string;
  description: string;
  severity: 'Crítica' | 'Alta' | 'Média' | 'Baixa';
  category: string;
  source: string;
  publishedAt: string;
  affectedSystems: string[];
  recommendations: string[];
}

interface AttackVector {
  name: string;
  description: string;
  frequency: number;
  trend: 'up' | 'down' | 'stable';
  icon: React.ComponentType<{ className?: string }>;
}

const latestThreats: ThreatNews[] = [
  {
    id: '1',
    title: 'Nova Variante de Ransomware "CyberLock" Detectada',
    description: 'Grupo APT descoberto usando técnicas de evasão avançadas para comprometer redes corporativas através de e-mails de phishing sofisticados.',
    severity: 'Crítica',
    category: 'Ransomware',
    source: 'CISA',
    publishedAt: '2024-09-06T10:30:00Z',
    affectedSystems: ['Windows 10/11', 'Windows Server 2019/2022', 'Office 365'],
    recommendations: [
      'Implementar autenticação multifator imediatamente',
      'Atualizar sistemas com patches de segurança mais recentes',
      'Realizar backup offline de dados críticos',
      'Treinar funcionários sobre reconhecimento de phishing'
    ]
  },
  {
    id: '2',
    title: 'Vulnerabilidade Zero-Day em Apache Struts Explorada Ativamente',
    description: 'CVE-2024-XXXX permite execução remota de código em aplicações web que utilizam versões desatualizadas do framework.',
    severity: 'Crítica',
    category: 'Vulnerabilidade',
    source: 'Apache Foundation',
    publishedAt: '2024-09-05T14:20:00Z',
    affectedSystems: ['Apache Struts 2.3.x', 'Apache Struts 2.5.x'],
    recommendations: [
      'Atualizar para Apache Struts 2.5.32 ou superior',
      'Implementar WAF com regras específicas',
      'Monitorar logs de aplicação para tentativas de exploração',
      'Realizar varredura de vulnerabilidades'
    ]
  },
  {
    id: '3',
    title: 'Campanha de Phishing Direcionada ao Setor Financeiro',
    description: 'Atacantes estão personalizando e-mails usando informações de funcionários obtidas em redes sociais para aumentar taxa de sucesso.',
    severity: 'Alta',
    category: 'Phishing',
    source: 'FBI IC3',
    publishedAt: '2024-09-04T09:15:00Z',
    affectedSystems: ['Outlook', 'Gmail', 'Sistemas bancários'],
    recommendations: [
      'Implementar filtros de e-mail avançados',
      'Realizar simulações de phishing regulares',
      'Configurar DMARC, SPF e DKIM',
      'Educar funcionários sobre engenharia social'
    ]
  }
];

const attackVectors: AttackVector[] = [
  {
    name: 'Ransomware',
    description: 'Malware que criptografa dados e exige pagamento',
    frequency: 89,
    trend: 'up',
    icon: AlertTriangle
  },
  {
    name: 'Phishing',
    description: 'E-mails fraudulentos para roubar credenciais',
    frequency: 76,
    trend: 'up',
    icon: Mail
  },
  {
    name: 'Malware',
    description: 'Software malicioso para comprometer sistemas',
    frequency: 65,
    trend: 'stable',
    icon: Shield
  },
  {
    name: 'DDoS',
    description: 'Ataques de negação de serviço distribuído',
    frequency: 45,
    trend: 'down',
    icon: Zap
  },
  {
    name: 'Insider Threat',
    description: 'Ameaças internas por funcionários',
    frequency: 34,
    trend: 'up',
    icon: Users
  },
  {
    name: 'Supply Chain',
    description: 'Compromisso da cadeia de suprimentos',
    frequency: 28,
    trend: 'up',
    icon: Globe
  }
];

export function ThreatIntelligence() {
  const [selectedThreat, setSelectedThreat] = useState<ThreatNews | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Crítica': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Alta': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Média': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Baixa': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-red-400" />;
      case 'down': return <TrendingUp className="h-4 w-4 text-green-400 rotate-180" />;
      default: return <div className="h-4 w-4 bg-yellow-400 rounded-full"></div>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <section id="threat-intelligence" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Threat <span className="text-red-400">Intelligence</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-4xl mx-auto">
            Monitoramento em tempo real de ameaças cibernéticas, análise de vetores de ataque 
            e recomendações de proteção baseadas em inteligência global
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Latest Threats */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <AlertTriangle className="h-6 w-6 text-red-400 mr-3" />
              Ameaças Recentes
            </h3>
            
            <div className="space-y-6">
              {latestThreats.map((threat) => (
                <Card 
                  key={threat.id} 
                  className="p-6 bg-slate-900 border border-slate-800 hover:border-red-500/50 transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedThreat(threat)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-red-500/10 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-red-400" />
                      </div>
                      <div>
                        <Badge variant="outline" className={getSeverityColor(threat.severity)}>
                          {threat.severity}
                        </Badge>
                        <Badge variant="outline" className="ml-2 text-xs text-slate-400 border-slate-700">
                          {threat.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatDate(threat.publishedAt)}
                    </div>
                  </div>

                  <h4 className="text-lg font-semibold text-white mb-2 hover:text-red-400 transition-colors">
                    {threat.title}
                  </h4>

                  <p className="text-slate-400 mb-4 leading-relaxed">
                    {threat.description}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Fonte: {threat.source}</span>
                    <span className="text-blue-400 hover:text-blue-300 transition-colors">
                      Ver detalhes →
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Attack Vectors */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <TrendingUp className="h-6 w-6 text-blue-400 mr-3" />
              Vetores de Ataque
            </h3>
            
            <div className="space-y-4">
              {attackVectors.map((vector, index) => (
                <Card key={index} className="p-4 bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-500/10 rounded-lg">
                        <vector.icon className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{vector.name}</h4>
                        <p className="text-sm text-slate-400">{vector.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getTrendIcon(vector.trend)}
                      <span className="text-sm text-slate-300">{vector.frequency}%</span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-red-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${vector.frequency}%` }}
                    ></div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Global Stats */}
            <Card className="mt-8 p-6 bg-slate-900 border border-slate-800">
              <h4 className="text-lg font-semibold text-white mb-4">Estatísticas Globais (24h)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400 mb-1">2.4M+</div>
                  <div className="text-sm text-slate-400">Ataques Detectados</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-1">450+</div>
                  <div className="text-sm text-slate-400">Novas Variantes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">89%</div>
                  <div className="text-sm text-slate-400">Taxa de Bloqueio</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">156</div>
                  <div className="text-sm text-slate-400">Países Monitorados</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Threat Detail Modal */}
        {selectedThreat && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setSelectedThreat(null)}>
            <Card className="max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{selectedThreat.title}</h3>
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className={getSeverityColor(selectedThreat.severity)}>
                        {selectedThreat.severity}
                      </Badge>
                      <Badge variant="outline" className="text-slate-400 border-slate-700">
                        {selectedThreat.category}
                      </Badge>
                      <span className="text-sm text-slate-500">
                        {formatDate(selectedThreat.publishedAt)} • {selectedThreat.source}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedThreat(null)}
                    className="text-slate-400 hover:text-white transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>

                <p className="text-slate-300 mb-6 leading-relaxed">{selectedThreat.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Sistemas Afetados</h4>
                    <ul className="space-y-2">
                      {selectedThreat.affectedSystems.map((system, index) => (
                        <li key={index} className="flex items-center text-slate-300">
                          <AlertTriangle className="h-4 w-4 text-red-400 mr-2" />
                          {system}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Recomendações</h4>
                    <ul className="space-y-2">
                      {selectedThreat.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start text-slate-300">
                          <Shield className="h-4 w-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
