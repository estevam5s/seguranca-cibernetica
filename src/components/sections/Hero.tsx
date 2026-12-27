"use client";

import Link from "next/link";
import { Shield, CheckCircle, ArrowRight, Phone, Mail, Play, Star } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: "Excelente trabalho! Identificaram vulnerabilidades críticas que nem sabíamos que existiam.",
      author: "João Silva",
      role: "CTO, TechCorp",
      rating: 5
    },
    {
      text: "Profissionais altamente qualificados. Relatórios detalhados e soluções práticas.",
      author: "Maria Santos",
      role: "CISO, FinanceGroup",
      rating: 5
    },
    {
      text: "Resposta rápida em emergências. Salvaram nossa empresa de um ataque ransomware.",
      author: "Carlos Oliveira",
      role: "CEO, StartupTech",
      rating: 5
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Auto-rotate testimonials
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Professional Badge */}
          <div className={`inline-flex items-center px-6 py-3 bg-slate-800/80 border border-slate-600 rounded-lg text-slate-300 text-sm font-medium mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Shield className="h-4 w-4 mr-2 text-blue-400" />
            Consultoria Especializada em Cibersegurança Corporativa
          </div>

          {/* Professional Heading */}
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-white">Proteção</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Corporativa
            </span>
            <br />
            <span className="text-slate-300 text-3xl md:text-4xl lg:text-5xl">
              de Nível Empresarial
            </span>
          </h1>

          {/* Professional Description */}
          <p className={`text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Consultoria especializada em <strong className="text-white">pentest</strong>, auditoria de segurança e conformidade regulatória para empresas que levam a sério a proteção de dados.
          </p>

          {/* Key Benefits */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center space-x-2 text-slate-300">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Certificações ISO 27001</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-slate-300">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Conformidade LGPD</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-slate-300">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Resposta 24/7</span>
            </div>
          </div>

          {/* Professional CTAs */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button
              onClick={() => scrollToSection('contact-form')}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <span>Solicitar Consultoria</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <a
              href="tel:+5511999999999"
              className="px-8 py-4 border-2 border-slate-600 text-slate-300 hover:border-slate-500 hover:text-white font-semibold rounded-lg transition-all duration-300 flex items-center space-x-2"
            >
              <Phone className="h-5 w-5" />
              <span>(11) 99999-9999</span>
            </a>
          </div>

          {/* Professional Stats */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-slate-800 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-slate-400 text-sm">Empresas Atendidas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">15+</div>
              <div className="text-slate-400 text-sm">Anos de Experiência</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">99.9%</div>
              <div className="text-slate-400 text-sm">Uptime Garantido</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-slate-400 text-sm">Suporte Técnico</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
