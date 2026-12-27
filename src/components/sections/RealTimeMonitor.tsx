'use client';

import { Activity, TrendingUp, TrendingDown, Shield, AlertTriangle, Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface RealTimeStats {
  id: string;
  title: string;
  value: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  description: string;
  lastUpdate: Date;
}

interface GlobalAlert {
  id: string;
  type: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  location: string;
  timestamp: Date;
  source: string;
  affected: number;
}

export function RealTimeMonitor() {
  const [stats, setStats] = useState<RealTimeStats[]>([
    {
      id: 'threats-detected',
      title: 'Ameaças Detectadas',
      value: 15420,
      unit: 'hoje',
      change: 12.5,
      trend: 'up',
      icon: AlertTriangle,
      color: 'red',
      description: 'Ameaças identificadas nas últimas 24h',
      lastUpdate: new Date()
    },
    {
      id: 'blocked-attacks',
      title: 'Ataques Bloqueados',
      value: 8930,
      unit: 'hoje',
      change: -5.3,
      trend: 'down',
      icon: Shield,
      color: 'green',
      description: 'Tentativas de ataque neutralizadas',
      lastUpdate: new Date()
    },
    {
      id: 'active-users',
      title: 'Usuários Protegidos',
      value: 2540000,
      unit: 'online',
      change: 8.7,
      trend: 'up',
      icon: Users,
      color: 'blue',
      description: 'Usuários sob proteção ativa',
      lastUpdate: new Date()
    },
    {
      id: 'system-health',
      title: 'Saúde do Sistema',
      value: 99.8,
      unit: '%',
      change: 0.2,
      trend: 'stable',
      icon: Activity,
      color: 'green',
      description: 'Disponibilidade dos sistemas de segurança',
      lastUpdate: new Date()
    }
  ]);

  const [alerts, setAlerts] = useState<GlobalAlert[]>([
    {
      id: 'alert-1',
      type: 'critical',
      message: 'Nova campanha de ransomware detectada',
      location: 'Global',
      timestamp: new Date(),
      source: 'Threat Intel',
      affected: 15000
    },
    {
      id: 'alert-2',
      type: 'high',
      message: 'Vulnerabilidade zero-day em Apache Struts',
      location: 'América do Norte',
      timestamp: new Date(Date.now() - 300000), // 5 min ago
      source: 'CVE Database',
      affected: 8500
    },
    {
      id: 'alert-3',
      type: 'medium',
      message: 'Aumento de ataques de phishing',
      location: 'Europa',
      timestamp: new Date(Date.now() - 900000), // 15 min ago
      source: 'Email Security',
      affected: 3200
    }
  ]);

  // Simular atualizações em tempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => 
        prevStats.map(stat => ({
          ...stat,
          value: stat.value + Math.floor(Math.random() * 100) - 50,
          change: (Math.random() - 0.5) * 20,
          lastUpdate: new Date()
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-red-400';
      case 'down': return 'text-green-400';
      default: return 'text-slate-400';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return TrendingUp;
      case 'down': return TrendingDown;
      default: return Activity;
    }
  };

  return (
    <section className="py-16 bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Monitoramento em <span className="text-green-400">Tempo Real</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Acompanhe as estatísticas globais de segurança cibernética em tempo real
          </p>
        </div>

        {/* Real-time Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => {
            const TrendIcon = getTrendIcon(stat.trend);
            const IconComponent = stat.icon;

            return (
              <Card key={stat.id} className="p-6 bg-slate-900 border border-slate-800 relative overflow-hidden">
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent"></div>
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-${stat.color}-500/10`}>
                      <IconComponent className={`h-6 w-6 text-${stat.color}-400`} />
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendIcon className={`h-4 w-4 ${getTrendColor(stat.trend)}`} />
                      <span className={`text-sm font-medium ${getTrendColor(stat.trend)}`}>
                        {stat.change > 0 ? '+' : ''}{stat.change.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  <div className="mb-2">
                    <div className="text-3xl font-bold text-white mb-1">
                      {stat.title === 'Saúde do Sistema' ? stat.value.toFixed(1) : formatNumber(stat.value)}
                      <span className="text-lg text-slate-400 ml-1">{stat.unit}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{stat.title}</h3>
                  </div>

                  <p className="text-sm text-slate-400 mb-3">{stat.description}</p>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Atualizado agora</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>Live</span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Global Alerts */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Alertas Globais</h3>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className="p-6 bg-slate-900 border border-slate-800 hover:border-green-500/50 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Badge variant="outline" className={getAlertColor(alert.type)}>
                        {alert.type.toUpperCase()}
                      </Badge>
                      <span className="text-sm text-slate-400">{alert.location}</span>
                      <span className="text-sm text-slate-500">
                        {alert.timestamp.toLocaleTimeString('pt-BR')}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-white mb-2">{alert.message}</h4>
                    
                    <div className="flex items-center space-x-4 text-sm text-slate-400">
                      <span>Fonte: {alert.source}</span>
                      <span>•</span>
                      <span>Afetados: {formatNumber(alert.affected)}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${
                      alert.type === 'critical' ? 'bg-red-400 animate-pulse' :
                      alert.type === 'high' ? 'bg-orange-400' :
                      alert.type === 'medium' ? 'bg-yellow-400' :
                      'bg-green-400'
                    }`}></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="mt-12">
          <Card className="p-8 bg-slate-900 border border-slate-800">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-2xl font-bold text-white">Todos os Sistemas Operacionais</span>
              </div>
              <p className="text-slate-400 mb-6">
                Monitoramento ativo • Última verificação: {new Date().toLocaleTimeString('pt-BR')}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-green-400 text-sm font-medium mb-1">Detecção de Ameaças</div>
                  <div className="text-2xl font-bold text-white">99.9%</div>
                </div>
                <div className="text-center">
                  <div className="text-green-400 text-sm font-medium mb-1">Tempo de Resposta</div>
                  <div className="text-2xl font-bold text-white">&lt; 1ms</div>
                </div>
                <div className="text-center">
                  <div className="text-green-400 text-sm font-medium mb-1">Uptime</div>
                  <div className="text-2xl font-bold text-white">99.98%</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
