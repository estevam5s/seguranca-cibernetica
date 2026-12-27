"use client";

import Link from "next/link";
import { Shield, CheckCircle, ArrowRight, Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-3000"></div>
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
            <span className="text-white">A Maior Plataforma de</span>
            <br />
            <span className="bg-gradient-to-r from-green-400 via-blue-400 to-green-400 bg-clip-text text-transparent animate-pulse">
              Cibersegurança
            </span>
            <br />
            <span className="text-white">do Mundo</span>
          </h1>

          {/* Professional Description */}
          <p className={`text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Análises profissionais de pentest, inteligência de ameaças em tempo real, 
            compliance com normas internacionais e a maior base de conhecimento em segurança cibernética.
          </p>

          {/* Trust Indicators */}
          <div className={`flex flex-wrap justify-center items-center gap-6 mb-12 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center text-slate-400">
              <CheckCircle className="h-5 w-5 mr-2 text-green-400" />
              <span>150+ Documentos Técnicos</span>
            </div>
            <div className="flex items-center text-slate-400">
              <CheckCircle className="h-5 w-5 mr-2 text-green-400" />
              <span>Monitoramento 24/7</span>
            </div>
            <div className="flex items-center text-slate-400">
              <CheckCircle className="h-5 w-5 mr-2 text-green-400" />
              <span>Compliance Internacional</span>
            </div>
          </div>

          {/* Professional CTAs */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Link
              href="#services"
              className="group bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              Explorar Plataforma
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#contact"
              className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              Consultoria Especializada
              <Shield className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            </Link>
          </div>

          {/* Emergency Contact */}
          <div className={`bg-red-500/10 border border-red-500/30 rounded-lg p-6 mb-8 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center text-red-400">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">EMERGÊNCIA 24/7:</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="tel:+5511999988888" className="text-white font-bold hover:text-red-400 transition-colors">
                  +55 11 9999-8888
                </Link>
                <Link href="mailto:emergency@cybersec.pro" className="flex items-center text-white hover:text-red-400 transition-colors">
                  <Mail className="h-4 w-4 mr-1" />
                  emergency@cybersec.pro
                </Link>
              </div>
            </div>
          </div>

          {/* Professional Stats */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">99.9%</div>
              <div className="text-slate-400">Disponibilidade</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">15K+</div>
              <div className="text-slate-400">Ameaças Detectadas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">2.5M+</div>
              <div className="text-slate-400">Usuários Protegidos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-slate-400">Monitoramento</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-green-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
