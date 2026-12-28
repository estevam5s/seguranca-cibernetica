"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Shield, Users, Award } from "lucide-react";

export function Statistics() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    attacks: 0,
    companies: 0,
    experts: 0,
    success: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('statistics');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const targets = {
        attacks: 1500000,
        companies: 500,
        experts: 150,
        success: 99.9
      };

      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      let step = 0;
      const interval = setInterval(() => {
        step++;
        const progress = step / steps;

        setCounts({
          attacks: Math.floor(targets.attacks * progress),
          companies: Math.floor(targets.companies * progress),
          experts: Math.floor(targets.experts * progress),
          success: Math.floor(targets.success * progress * 10) / 10
        });

        if (step >= steps) {
          clearInterval(interval);
          setCounts(targets);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const stats = [
    {
      icon: Shield,
      value: counts.attacks.toLocaleString(),
      suffix: "+",
      label: "Ataques Bloqueados",
      description: "Ameaças neutralizadas em tempo real"
    },
    {
      icon: Users,
      value: counts.companies.toString(),
      suffix: "+",
      label: "Empresas Protegidas",
      description: "Clientes ativos em todo o mundo"
    },
    {
      icon: Award,
      value: counts.experts.toString(),
      suffix: "+",
      label: "Especialistas Certificados",
      description: "Profissionais com certificações internacionais"
    },
    {
      icon: TrendingUp,
      value: counts.success.toString(),
      suffix: "%",
      label: "Taxa de Sucesso",
      description: "Eficácia comprovada em todas as operações"
    }
  ];

  return (
    <section id="statistics" className="py-20 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Números que <span className="cyber-text">Impressionam</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Nossa experiência e dedicação se refletem em números que demonstram 
            nossa liderança no mercado de cibersegurança.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className={`bg-slate-900 border border-green-500/20 rounded-xl p-8 text-center hover:border-green-400 transition-all duration-500 cyber-border transform ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-cyan-600 rounded-full flex items-center justify-center">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Number */}
                <div className="mb-4">
                  <span className="text-4xl lg:text-5xl font-bold cyber-text">
                    {stat.value}{stat.suffix}
                  </span>
                </div>

                {/* Label */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-slate-900 border border-green-500/20 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Reconhecimento <span className="cyber-text">Mundial</span>
            </h3>
            <p className="text-gray-300 mb-6">
              CyberSec Pro é reconhecida internacionalmente como líder em soluções de cibersegurança, 
              com certificações e parcerias com as principais organizações do setor.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold cyber-text mb-1">ISO 27001</div>
                <div className="text-gray-400 text-sm">Certificação</div>
              </div>
              <div>
                <div className="text-2xl font-bold cyber-text mb-1">SOC 2</div>
                <div className="text-gray-400 text-sm">Compliance</div>
              </div>
              <div>
                <div className="text-2xl font-bold cyber-text mb-1">PCI DSS</div>
                <div className="text-gray-400 text-sm">Certificação</div>
              </div>
              <div>
                <div className="text-2xl font-bold cyber-text mb-1">GDPR</div>
                <div className="text-gray-400 text-sm">Conformidade</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
