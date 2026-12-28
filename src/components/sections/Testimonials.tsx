"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Carlos Silva",
      role: "CTO",
      company: "TechCorp Brasil",
      avatar: "CS",
      rating: 5,
      content: "A CyberSec Pro transformou completamente nossa postura de segurança. Suas análises de pentest identificaram vulnerabilidades críticas que passaram despercebidas por anos. O relatório detalhado e o plano de ação nos permitiram corrigir todos os problemas de forma eficiente.",
      results: "Redução de 95% em incidentes de segurança"
    },
    {
      name: "Maria Fernanda",
      role: "CISO",
      company: "FinanceSecure",
      avatar: "MF",
      rating: 5,
      content: "Excelente trabalho da equipe CyberSec Pro! A consultoria em conformidade ISO 27001 foi fundamental para nossa certificação. O suporte 24/7 e a expertise da equipe fazem toda a diferença quando se trata de segurança financeira.",
      results: "Certificação ISO 27001 obtida em 6 meses"
    },
    {
      name: "Roberto Santos",
      role: "Diretor de TI",
      company: "MegaRetail",
      avatar: "RS",
      rating: 5,
      content: "Contratamos a CyberSec Pro após um incidente de segurança e o resultado superou todas as expectativas. A resposta rápida, investigação forense detalhada e implementação de medidas preventivas nos deram total confiança na segurança de nossa infraestrutura.",
      results: "Zero incidentes nos últimos 18 meses"
    },
    {
      name: "Ana Costa",
      role: "Head of Security",
      company: "CloudTech Solutions",
      avatar: "AC",
      rating: 5,
      content: "A plataforma de monitoramento da CyberSec Pro é impressionante. A integração foi simples e os alertas em tempo real nos permitiram detectar e neutralizar ameaças antes que causassem qualquer dano. Recomendo sem hesitação!",
      results: "100% de ameaças detectadas em tempo real"
    },
    {
      name: "João Oliveira",
      role: "CEO",
      company: "StartupInnovate",
      avatar: "JO",
      rating: 5,
      content: "Como startup, precisávamos de uma solução de segurança robusta mas acessível. A CyberSec Pro ofereceu exatamente isso. O treinamento da equipe e as políticas customizadas estabeleceram uma cultura de segurança desde o início.",
      results: "Cultura de segurança implementada com sucesso"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  return (
    <section className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            O que nossos <span className="cyber-text">Clientes</span> dizem
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A confiança de centenas de empresas ao redor do mundo é nossa maior conquista. 
            Veja o que nossos clientes têm a dizer sobre nossos serviços.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-slate-800 border border-green-500/20 rounded-xl p-8 lg:p-12 cyber-border">
            {/* Quote Icon */}
            <div className="flex justify-center mb-8">
              <Quote className="h-12 w-12 text-green-400" />
            </div>

            {/* Content */}
            <div className="text-center mb-8">
              <blockquote className="text-xl lg:text-2xl text-gray-300 leading-relaxed mb-8">
                &ldquo;{testimonials[currentTestimonial].content}&rdquo;
              </blockquote>

              {/* Results */}
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-8 inline-block">
                <div className="text-green-400 font-semibold">
                  ✓ {testimonials[currentTestimonial].results}
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div className="text-left">
                  <div className="text-white font-bold text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-green-400 font-medium">
                    {testimonials[currentTestimonial].role}
                  </div>
                  <div className="text-gray-400">
                    {testimonials[currentTestimonial].company}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full border border-green-500/20 text-green-400 hover:bg-green-500/10 transition-all"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentTestimonial
                        ? 'bg-green-400'
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full border border-green-500/20 text-green-400 hover:bg-green-500/10 transition-all"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Confiança de <span className="cyber-text">Empresas Líderes</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {/* Placeholder for company logos */}
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="bg-slate-800 border border-slate-700 rounded-lg h-16 flex items-center justify-center"
              >
                <span className="text-gray-500 font-medium">Logo {index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
