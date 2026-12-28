"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send, Clock, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

export function ContactReal() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envio do formulário
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <section id="contato" className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-12 bg-slate-800 border border-green-500/30">
              <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Mensagem Enviada!</h3>
              <p className="text-slate-400 mb-6">
                Recebemos sua solicitação e entraremos em contato em até 24 horas.
              </p>
              <div className="text-sm text-slate-500">
                Redirecionando...
              </div>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contato" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Entre em <span className="text-green-400">Contato</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Fale conosco para discutir como podemos ajudar a fortalecer a segurança da sua empresa
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-6">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <Phone className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Telefone</h4>
                    <p className="text-slate-400">(11) 99999-9999</p>
                    <p className="text-slate-500 text-sm">Seg-Sex: 9h às 18h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <Mail className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">E-mail</h4>
                    <p className="text-slate-400">contato@cybersecpro.com.br</p>
                    <p className="text-slate-500 text-sm">Resposta em até 24h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-purple-500/10 rounded-lg">
                    <MapPin className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Localização</h4>
                    <p className="text-slate-400">São Paulo, SP</p>
                    <p className="text-slate-500 text-sm">Atendimento presencial ou remoto</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-orange-500/10 rounded-lg">
                    <Clock className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Horário de Atendimento</h4>
                    <p className="text-slate-400">Segunda a Sexta</p>
                    <p className="text-slate-500 text-sm">9:00 às 18:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <Card className="p-6 bg-red-500/10 border border-red-500/30">
              <h4 className="text-red-400 font-semibold mb-3">Emergência de Segurança?</h4>
              <p className="text-slate-400 text-sm mb-4">
                Para incidentes de segurança urgentes, entre em contato imediatamente:
              </p>
              <p className="text-white font-bold">(11) 99999-8888</p>
              <p className="text-red-400 text-sm">Disponível 24/7</p>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 bg-slate-800 border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-6">Solicitar Orçamento</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-white mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                      placeholder="Nome da sua empresa"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-white mb-2">
                    Serviço de Interesse
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-green-500"
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="pentest">Teste de Penetração</option>
                    <option value="lgpd">Adequação LGPD</option>
                    <option value="auditoria">Auditoria de Segurança</option>
                    <option value="incidentes">Resposta a Incidentes</option>
                    <option value="treinamento">Treinamento</option>
                    <option value="iso27001">Consultoria ISO 27001</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                    placeholder="Descreva suas necessidades, objetivos e qualquer informação relevante para o projeto..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-800 text-white py-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Enviar Solicitação
                    </>
                  )}
                </button>
              </form>

              <p className="text-slate-500 text-sm mt-4 text-center">
                Responderemos sua solicitação em até 24 horas úteis.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
