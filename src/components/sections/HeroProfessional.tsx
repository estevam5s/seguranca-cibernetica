"use client";

import Link from "next/link";
import { Shield, CheckCircle, ArrowRight, Phone, Mail, FileText, Search } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden flex items-center">
      {/* Subtle Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Professional Badge */}
          <div className={`inline-flex items-center px-4 py-2 bg-slate-800/60 border border-slate-700 rounded-full text-slate-300 text-sm font-medium mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Shield className="h-4 w-4 mr-2 text-green-400" />
            Consultoria Especializada em Cibersegurança
          </div>

          {/* Clean Heading */}
          <h1 className={`text-4xl md:text-6xl font-bold mb-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-white">Segurança Cibernética</span>
            <br />
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Profissional
            </span>
          </h1>

          {/* Clear Value Proposition */}
          <p className={`text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Consultoria especializada, análises de vulnerabilidade e implementação de controles de segurança para empresas.
          </p>

          {/* Real Services */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-6">
              <Shield className="h-8 w-8 text-green-400 mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Pentest</h3>
              <p className="text-slate-400 text-sm">Testes de penetração profissionais</p>
            </div>
            <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-6">
              <FileText className="h-8 w-8 text-blue-400 mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Compliance</h3>
              <p className="text-slate-400 text-sm">Adequação LGPD, ISO 27001</p>
            </div>
            <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-6">
              <CheckCircle className="h-8 w-8 text-green-400 mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Consultoria</h3>
              <p className="text-slate-400 text-sm">Estratégias de segurança</p>
            </div>
          </div>

          {/* Professional CTAs */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Link
              href="/quote"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center"
            >
              <Search className="mr-2 h-5 w-5" />
              Orçamento Inteligente
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/dashboard"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center"
            >
              <Shield className="mr-2 h-5 w-5" />
              Iniciar Teste Agora
            </Link>
            <Link
              href="#servicos"
              className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Ver Todos os Serviços
            </Link>
          </div>

          {/* Contact Info */}
          <div className={`text-center text-slate-400 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="mb-2">Atendimento comercial:</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="tel:+5511999999999" className="flex items-center hover:text-white transition-colors">
                <Phone className="h-4 w-4 mr-2" />
                (11) 99999-9999
              </Link>
              <Link href="mailto:contato@cybersecpro.com.br" className="flex items-center hover:text-white transition-colors">
                <Mail className="h-4 w-4 mr-2" />
                contato@cybersecpro.com.br
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
