'use client';

import { useState, useEffect } from 'react';
import { Shield, AlertTriangle, CheckCircle, TrendingUp, Building, Award } from 'lucide-react';

interface Metric {
  title: string;
  value: string;
  description: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
}

const metrics: Metric[] = [
  {
    title: 'Clientes Ativos',
    value: '500+',
    description: 'Empresas protegidas',
    change: '+15%',
    changeType: 'positive',
    icon: Building
  },
  {
    title: 'Anos de Experiência',
    value: '15+',
    description: 'Expertise consolidada',
    change: 'Desde 2009',
    changeType: 'neutral',
    icon: Award
  },
  {
    title: 'Penetration Tests',
    value: '1,200+',
    description: 'Realizados com sucesso',
    change: '+180 este ano',
    changeType: 'positive',
    icon: Shield
  },
  {
    title: 'Vulnerabilidades',
    value: '25,000+',
    description: 'Identificadas e corrigidas',
    change: '+2,500 este mês',
    changeType: 'positive',
    icon: AlertTriangle
  },
  {
    title: 'Certificações',
    value: '45+',
    description: 'OSCP, CEH, CISSP, ISO 27001',
    change: '+5 este ano',
    changeType: 'positive',
    icon: CheckCircle
  },
  {
    title: 'Uptime SLA',
    value: '99.9%',
    description: 'Disponibilidade garantida',
    change: 'Último ano',
    changeType: 'positive',
    icon: TrendingUp
  }
];

export function Dashboard() {
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({});

  useEffect(() => {
    const animateNumbers = () => {
      metrics.forEach((metric, index) => {
        const numericValue = parseFloat(metric.value.replace(/[^0-9.]/g, ''));
        if (isNaN(numericValue)) return;
        
        let start = 0;
        const duration = 2000;
        const increment = numericValue / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= numericValue) {
            start = numericValue;
            clearInterval(timer);
          }
          setAnimatedValues(prev => ({ ...prev, [index]: start }));
        }, 16);
      });
    };

    animateNumbers();
  }, []);

  const formatValue = (value: string, animatedValue?: number) => {
    if (animatedValue === undefined || isNaN(animatedValue)) return value;
    
    if (value.includes('%')) {
      return `${animatedValue.toFixed(1)}%`;
    }
    if (value.includes('+')) {
      return `${Math.floor(animatedValue)}+`;
    }
    if (value.includes(',')) {
      return `${Math.floor(animatedValue).toLocaleString()}+`;
    }
    return Math.floor(animatedValue).toString();
  };

  return (
    <section className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Nossa <span className="text-blue-400">Experiência</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Números que comprovam nossa excelência e confiabilidade no mercado de cibersegurança
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, index) => (
            <div
              key={metric.title}
              className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <metric.icon className="h-6 w-6 text-blue-400" />
                </div>
                <div className={`text-sm font-medium ${
                  metric.changeType === 'positive' ? 'text-green-400' : 
                  metric.changeType === 'negative' ? 'text-red-400' : 'text-slate-400'
                }`}>
                  {metric.change}
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{metric.title}</h3>
              <p className="text-3xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors mb-2">
                {formatValue(metric.value, animatedValues[index])}
              </p>
              <p className="text-sm text-slate-400">{metric.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-green-500/10 border border-green-500/30 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
            <span className="text-green-400 font-medium">
              Empresa certificada ISO 27001 | Registro CREA/SP | Seguro de responsabilidade civil ativo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}