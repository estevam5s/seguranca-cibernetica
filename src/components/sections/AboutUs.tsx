"use client";

import { Award, Users, Clock, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

export function AboutUs() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sobre <span className="text-green-400">Nós</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Especialistas em cibersegurança comprometidos com a proteção do seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Experiência e Confiabilidade em Segurança Cibernética
            </h3>
            
            <p className="text-slate-400 mb-6 leading-relaxed">
              Somos uma consultoria especializada em cibersegurança com foco em soluções práticas 
              e eficazes para empresas de todos os portes. Nossa equipe é formada por profissionais 
              certificados com ampla experiência em segurança da informação.
            </p>

            <p className="text-slate-400 mb-8 leading-relaxed">
              Oferecemos serviços de consultoria, auditoria, testes de penetração e adequação 
              a normas como LGPD e ISO 27001, sempre com foco na realidade e necessidades 
              específicas de cada cliente.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">5+</div>
                <div className="text-slate-400 text-sm">Anos de Experiência</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">50+</div>
                <div className="text-slate-400 text-sm">Projetos Entregues</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">30+</div>
                <div className="text-slate-400 text-sm">Clientes Atendidos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">98%</div>
                <div className="text-slate-400 text-sm">Satisfação</div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="space-y-6">
            <Card className="p-6 bg-slate-800 border border-slate-700">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-500/10 rounded-lg">
                  <Target className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Foco em Resultados</h4>
                  <p className="text-slate-400 text-sm">
                    Priorizamos soluções práticas que realmente fortalecem a segurança da sua organização.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-slate-800 border border-slate-700">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Award className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Expertise Certificada</h4>
                  <p className="text-slate-400 text-sm">
                    Equipe com certificações reconhecidas no mercado (CISSP, CISM, CEH).
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-slate-800 border border-slate-700">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-500/10 rounded-lg">
                  <Users className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Atendimento Personalizado</h4>
                  <p className="text-slate-400 text-sm">
                    Cada projeto é único. Desenvolvemos soluções sob medida para sua realidade.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-slate-800 border border-slate-700">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-orange-500/10 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Suporte Contínuo</h4>
                  <p className="text-slate-400 text-sm">
                    Não apenas entregamos o projeto, mas oferecemos suporte contínuo para sua evolução.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold text-white mb-8">Certificações e Parcerias</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-slate-400 font-semibold">CISSP</div>
            <div className="text-slate-400 font-semibold">CISM</div>
            <div className="text-slate-400 font-semibold">CEH</div>
            <div className="text-slate-400 font-semibold">ISO 27001</div>
            <div className="text-slate-400 font-semibold">LGPD</div>
          </div>
        </div>
      </div>
    </section>
  );
}
