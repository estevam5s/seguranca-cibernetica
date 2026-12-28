"use client";

import { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  Shield,
  MessageSquare,
  HeadphonesIcon,
  Calendar,
  FileText,
  AlertTriangle,
  Star
} from "lucide-react";
import { Card } from "@/components/ui/card";

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    urgency: 'normal',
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
        subject: '',
        urgency: 'normal',
        message: ''
      });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Telefone",
      primary: "(11) 99999-9999",
      secondary: "Seg-Sex: 9h às 18h",
      description: "Atendimento comercial e suporte técnico",
      color: "green"
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Business",
      primary: "(11) 99999-8888",
      secondary: "Disponível 24/7",
      description: "Chat direto com nossos especialistas",
      color: "emerald"
    },
    {
      icon: Mail,
      title: "E-mail",
      primary: "contato@cybersecpro.com.br",
      secondary: "Resposta em até 24h",
      description: "Envie sua dúvida ou solicitação",
      color: "blue"
    },
    {
      icon: HeadphonesIcon,
      title: "Suporte Técnico",
      primary: "suporte@cybersecpro.com.br",
      secondary: "Resposta em até 4h",
      description: "Suporte para clientes ativos",
      color: "purple"
    },
    {
      icon: Calendar,
      title: "Agendar Reunião",
      primary: "Consulta Estratégica",
      secondary: "30-60 minutos",
      description: "Reunião online personalizada",
      color: "orange"
    },
    {
      icon: MapPin,
      title: "Localização",
      primary: "São Paulo, SP",
      secondary: "Atendimento híbrido",
      description: "Presencial ou remoto conforme necessidade",
      color: "cyan"
    }
  ];

  const urgencyLevels = [
    { value: 'low', label: 'Baixa - Dúvida geral', color: 'text-blue-400' },
    { value: 'normal', label: 'Normal - Consulta comercial', color: 'text-green-400' },
    { value: 'high', label: 'Alta - Necessidade urgente', color: 'text-yellow-400' },
    { value: 'critical', label: 'Crítica - Incidente de segurança', color: 'text-red-400' }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: "bg-green-500/10 border-green-500/30 text-green-400",
      emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
      blue: "bg-blue-500/10 border-blue-500/30 text-blue-400",
      purple: "bg-purple-500/10 border-purple-500/30 text-purple-400",
      orange: "bg-orange-500/10 border-orange-500/30 text-orange-400",
      cyan: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-950 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-12 bg-slate-800/50 border border-green-500/30 backdrop-blur-sm">
              <CheckCircle className="h-20 w-20 text-green-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-white mb-4">Mensagem Enviada!</h2>
              <p className="text-slate-400 mb-6 text-lg">
                Recebemos sua solicitação e nossa equipe entrará em contato 
                {formData.urgency === 'critical' ? ' em até 30 minutos' : 
                 formData.urgency === 'high' ? ' em até 4 horas' : ' em até 24 horas'}.
              </p>
              <div className="text-sm text-slate-500">
                Redirecionando para a página inicial...
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-slate-800 border border-slate-700 rounded-full text-slate-300 text-sm mb-6">
              <Shield className="h-4 w-4 mr-2 text-green-400" />
              Entre em Contato
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Fale com Nossos <span className="text-green-400">Especialistas</span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Estamos prontos para ajudar você a fortalecer a segurança digital da sua empresa. 
              Entre em contato conosco e descubra como podemos proteger seu negócio.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">24/7</div>
                <div className="text-sm text-slate-400">Suporte Emergencial</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">30min</div>
                <div className="text-sm text-slate-400">Resposta Crítica</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">500+</div>
                <div className="text-sm text-slate-400">Empresas Atendidas</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-2xl font-bold text-green-400">4.9</span>
                </div>
                <div className="text-sm text-slate-400">Avaliação Média</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Canais de <span className="text-green-400">Atendimento</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Escolha o canal mais adequado para o seu tipo de solicitação
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 backdrop-blur-sm">
                  <div className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg border ${getColorClasses(method.color)}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-2">{method.title}</h3>
                        <p className="text-white font-medium mb-1">{method.primary}</p>
                        <p className="text-green-400 text-sm mb-2">{method.secondary}</p>
                        <p className="text-slate-400 text-sm">{method.description}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Emergency Alert */}
          <Card className="p-6 bg-red-500/10 border border-red-500/30 mb-16">
            <div className="flex items-start space-x-4">
              <AlertTriangle className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-red-400 font-semibold mb-2">Emergência de Segurança?</h3>
                <p className="text-slate-300 mb-3">
                  Se você está enfrentando um incidente de segurança ativo (ataque em andamento, 
                  vazamento de dados, ransomware), entre em contato imediatamente:
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="tel:+5511999998888"
                    className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>(11) 99999-8888</span>
                  </a>
                  <a 
                    href="mailto:emergencia@cybersecpro.com.br"
                    className="inline-flex items-center space-x-2 border border-red-500 text-red-400 hover:bg-red-500/10 font-medium px-4 py-2 rounded-lg transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>emergencia@cybersecpro.com.br</span>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Solicitar <span className="text-green-400">Consulta</span>
              </h2>
              <p className="text-slate-400">
                Preencha o formulário abaixo e nossa equipe entrará em contato para uma consulta personalizada
              </p>
            </div>

            <Card className="p-8 bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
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
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                      E-mail Corporativo *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="nome@empresa.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-white mb-2">
                      Empresa *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 transition-colors"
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
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-white mb-2">
                      Assunto *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors"
                    >
                      <option value="">Selecione o assunto</option>
                      <option value="pentest">Teste de Penetração</option>
                      <option value="lgpd">Adequação LGPD</option>
                      <option value="iso27001">Consultoria ISO 27001</option>
                      <option value="incident">Resposta a Incidentes</option>
                      <option value="training">Treinamento</option>
                      <option value="audit">Auditoria de Segurança</option>
                      <option value="consulting">Consultoria Geral</option>
                      <option value="other">Outros</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-white mb-2">
                      Nível de Urgência *
                    </label>
                    <select
                      id="urgency"
                      name="urgency"
                      required
                      value={formData.urgency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors"
                    >
                      {urgencyLevels.map((level) => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>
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
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500 transition-colors"
                    placeholder="Descreva sua necessidade, contexto atual de segurança, objetivos e qualquer informação relevante que nos ajude a preparar uma proposta personalizada..."
                  />
                </div>

                <div className="flex items-center space-x-3 text-sm text-slate-400">
                  <FileText className="h-4 w-4" />
                  <span>
                    Ao enviar este formulário, você concorda com nossa política de privacidade 
                    e tratamento de dados pessoais conforme LGPD.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:from-green-800 disabled:to-emerald-800 text-white py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-green-500/25"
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

              <div className="mt-6 text-center">
                <p className="text-slate-500 text-sm">
                  Responderemos sua solicitação conforme o nível de urgência selecionado. 
                  Para emergências, use nossos canais de atendimento imediato.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
