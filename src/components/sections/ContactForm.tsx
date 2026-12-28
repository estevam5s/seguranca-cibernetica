'use client';

import React, { useState } from 'react';
import { 
  User, 
  Building, 
  Shield, 
  CheckCircle, 
  FileText,
  Mail,
  Phone,
  MapPin,
  Clock
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CyberButton } from '@/components/ui/interactive-effects';
import { useNotify } from '@/components/ui/notification-system';
import { useToastHelpers } from '@/components/ui/toast-system';

interface FormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  company: string;
  position: string;
  serviceType: string;
  urgency: string;
  description: string;
  budget: string;
  acceptTerms: boolean;
}

interface FormErrors {
  [key: string]: string;
}

// Funções de validação
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
  return phoneRegex.test(phone);
};

const validatePassword = (password: string): boolean => {
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasMinLength = password.length >= 8;
  return hasUpperCase && hasLowerCase && hasNumbers && hasMinLength;
};

export default function ContactForm() {
  const notify = useNotify();
  const toast = useToastHelpers();
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    company: "",
    position: "",
    serviceType: "pentest",
    urgency: "medium",
    description: "",
    budget: "",
    acceptTerms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const steps = [
    { id: 1, title: "Informações Pessoais", icon: <User className="w-5 h-5" /> },
    { id: 2, title: "Empresa & Cargo", icon: <Building className="w-5 h-5" /> },
    { id: 3, title: "Serviços & Detalhes", icon: <Shield className="w-5 h-5" /> },
    { id: 4, title: "Confirmação", icon: <CheckCircle className="w-5 h-5" /> },
  ];

  const serviceTypes = [
    { value: "pentest", label: "Pentest Completo", description: "Teste de penetração abrangente", price: "R$ 15.000" },
    { value: "audit", label: "Auditoria de Segurança", description: "Avaliação completa da infraestrutura", price: "R$ 8.000" },
    { value: "compliance", label: "Consultoria LGPD/ISO", description: "Adequação às normas de segurança", price: "R$ 12.000" },
    { value: "monitoring", label: "Monitoramento 24/7", description: "Monitoramento contínuo de ameaças", price: "R$ 5.000/mês" },
    { value: "training", label: "Treinamento Corporativo", description: "Capacitação da equipe", price: "R$ 3.000" },
    { value: "incident", label: "Resposta a Incidentes", description: "Suporte emergencial", price: "R$ 20.000" },
  ];

  const urgencyLevels = [
    { value: "low", label: "Baixa", description: "Até 30 dias", color: "text-green-400" },
    { value: "medium", label: "Média", description: "Até 15 dias", color: "text-yellow-400" },
    { value: "high", label: "Alta", description: "Até 7 dias", color: "text-orange-400" },
    { value: "critical", label: "Crítica", description: "24-48 horas", color: "text-red-400" },
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = "Nome é obrigatório";
        if (!formData.email.trim()) newErrors.email = "Email é obrigatório";
        else if (!validateEmail(formData.email)) newErrors.email = "Email inválido";
        if (!formData.phone.trim()) newErrors.phone = "Telefone é obrigatório";
        else if (!validatePhone(formData.phone)) newErrors.phone = "Telefone inválido";
        if (!formData.password.trim()) newErrors.password = "Senha é obrigatória";
        else if (!validatePassword(formData.password)) newErrors.password = "Senha deve ter pelo menos 8 caracteres, 1 maiúscula, 1 minúscula e 1 número";
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Senhas não coincidem";
        break;

      case 2:
        if (!formData.company.trim()) newErrors.company = "Empresa é obrigatória";
        if (!formData.position.trim()) newErrors.position = "Cargo é obrigatório";
        break;

      case 3:
        if (!formData.description.trim()) newErrors.description = "Descrição é obrigatória";
        if (!formData.budget.trim()) newErrors.budget = "Orçamento é obrigatório";
        break;

      case 4:
        if (!formData.acceptTerms) newErrors.acceptTerms = "Você deve aceitar os termos";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    
    try {
      // Simular envio da requisição
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Notificação tradicional
      notify.success('Solicitação enviada com sucesso!', {
        title: 'Sucesso',
        duration: 5000
      });
      
      // Toast moderno com ações
      toast.success('Sua solicitação foi processada com sucesso!', {
        title: 'Formulário Enviado',
        duration: 8000,
        actions: [
          {
            label: 'Ver Protocolo',
            onClick: () => {
              toast.info(`Protocolo: #CYB-${Date.now().toString().slice(-6)}`, {
                title: 'Número do Protocolo',
                duration: 0 // Não remove automaticamente
              });
            },
            variant: 'primary'
          },
          {
            label: 'Novo Formulário',
            onClick: () => {
              setCurrentStep(1);
              setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: "",
                company: "",
                position: "",
                serviceType: "pentest",
                urgency: "medium",
                description: "",
                budget: "",
                acceptTerms: false,
              });
              setErrors({});
            },
            variant: 'secondary'
          }
        ]
      });
      
      setShowSuccessModal(true);
      console.log('Dados do formulário:', formData);
    } catch (error) {
      notify.error('Erro ao enviar solicitação. Tente novamente.', {
        title: 'Erro',
        duration: 5000
      });
      
      toast.error('Falha ao processar sua solicitação. Verifique sua conexão e tente novamente.', {
        title: 'Erro de Envio',
        duration: 6000,
        actions: [
          {
            label: 'Tentar Novamente',
            onClick: () => handleSubmit(),
            variant: 'primary'
          }
        ]
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSelectedService = () => serviceTypes.find(s => s.value === formData.serviceType);
  const getSelectedUrgency = () => urgencyLevels.find(u => u.value === formData.urgency);

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Nome Completo
          </label>
          <Input
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            placeholder="Seu nome completo"
            className={`bg-slate-800 border-slate-600 text-white ${errors.name ? 'border-red-500' : ''}`}
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Email Corporativo
          </label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            placeholder="seu.email@empresa.com"
            className={`bg-slate-800 border-slate-600 text-white ${errors.email ? 'border-red-500' : ''}`}
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Telefone
          </label>
          <Input
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            placeholder="(11) 99999-9999"
            className={`bg-slate-800 border-slate-600 text-white ${errors.phone ? 'border-red-500' : ''}`}
          />
          {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Senha
          </label>
          <Input
            type="password"
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            placeholder="Crie uma senha segura"
            className={`bg-slate-800 border-slate-600 text-white ${errors.password ? 'border-red-500' : ''}`}
          />
          {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Confirmar Senha
        </label>
        <Input
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
          placeholder="Confirme sua senha"
          className={`bg-slate-800 border-slate-600 text-white ${errors.confirmPassword ? 'border-red-500' : ''}`}
        />
        {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Nome da Empresa
        </label>
        <Input
          value={formData.company}
          onChange={(e) => handleInputChange("company", e.target.value)}
          placeholder="Nome da sua empresa"
          className={`bg-slate-800 border-slate-600 text-white ${errors.company ? 'border-red-500' : ''}`}
        />
        {errors.company && <p className="text-red-400 text-sm mt-1">{errors.company}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Cargo/Posição
        </label>
        <Input
          value={formData.position}
          onChange={(e) => handleInputChange("position", e.target.value)}
          placeholder="Seu cargo na empresa"
          className={`bg-slate-800 border-slate-600 text-white ${errors.position ? 'border-red-500' : ''}`}
        />
        {errors.position && <p className="text-red-400 text-sm mt-1">{errors.position}</p>}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium text-slate-300 block mb-3">
          Tipo de Serviço
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {serviceTypes.map((service) => (
            <Card
              key={service.value}
              className={`p-4 cursor-pointer transition-all border ${
                formData.serviceType === service.value 
                  ? "border-green-500 bg-green-500/10" 
                  : "border-slate-600 bg-slate-800 hover:border-green-500/50"
              }`}
              onClick={() => handleInputChange("serviceType", service.value)}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-white">{service.label}</h4>
                <Badge className="bg-green-600 text-white">{service.price}</Badge>
              </div>
              <p className="text-sm text-slate-400">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-300 block mb-3">
          Nível de Urgência
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {urgencyLevels.map((level) => (
            <Card
              key={level.value}
              className={`p-3 cursor-pointer text-center transition-all border ${
                formData.urgency === level.value 
                  ? "border-green-500 bg-green-500/10" 
                  : "border-slate-600 bg-slate-800 hover:border-green-500/50"
              }`}
              onClick={() => handleInputChange("urgency", level.value)}
            >
              <p className={`font-semibold ${level.color}`}>{level.label}</p>
              <p className="text-xs text-slate-400 mt-1">{level.description}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Descrição do Projeto
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          placeholder="Descreva suas necessidades de segurança, infraestrutura atual e objetivos..."
          rows={4}
          className={`w-full bg-slate-800 border border-slate-600 text-white rounded-md p-3 resize-none ${errors.description ? 'border-red-500' : ''}`}
        />
        {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Orçamento Disponível
        </label>
        <Input
          value={formData.budget}
          onChange={(e) => handleInputChange("budget", e.target.value)}
          placeholder="R$ 50.000"
          className={`bg-slate-800 border-slate-600 text-white ${errors.budget ? 'border-red-500' : ''}`}
        />
        {errors.budget && <p className="text-red-400 text-sm mt-1">{errors.budget}</p>}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <Card className="p-6 bg-slate-800 border-slate-600">
        <h3 className="text-xl font-semibold text-white mb-4">Resumo do Pedido</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-slate-400">Nome:</span>
            <span className="text-white">{formData.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Email:</span>
            <span className="text-white">{formData.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Empresa:</span>
            <span className="text-white">{formData.company}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Serviço:</span>
            <span className="text-white">{getSelectedService()?.label}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Urgência:</span>
            <Badge className={
              formData.urgency === "critical" ? "bg-red-600" : 
              formData.urgency === "high" ? "bg-orange-600" : 
              formData.urgency === "medium" ? "bg-yellow-600" : "bg-green-600"
            }>
              {getSelectedUrgency()?.label}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Orçamento:</span>
            <span className="text-green-400 font-semibold">{formData.budget}</span>
          </div>
        </div>
      </Card>

      <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg">
        <input
          type="checkbox"
          id="terms"
          checked={formData.acceptTerms}
          onChange={(e) => handleInputChange("acceptTerms", e.target.checked)}
          className="w-4 h-4 text-green-600 bg-slate-700 border-slate-600 rounded focus:ring-green-500"
        />
        <label htmlFor="terms" className="text-sm text-slate-300">
          Aceito os{" "}
          <a href="#" className="text-green-400 hover:text-green-300 underline">
            termos de serviço
          </a>{" "}
          e{" "}
          <a href="#" className="text-green-400 hover:text-green-300 underline">
            política de privacidade
          </a>
        </label>
      </div>
      {errors.acceptTerms && (
        <p className="text-red-400 text-sm">{errors.acceptTerms}</p>
      )}
    </div>
  );

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Solicitar <span className="text-green-400">Consultoria</span>
          </h2>
          <p className="text-xl text-slate-400">
            Preencha o formulário para receber uma proposta personalizada
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
                    currentStep >= step.id
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-slate-600 bg-slate-800 text-slate-400"
                  }`}
                >
                  {currentStep > step.id ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    step.icon
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 h-0.5 mx-2 ${
                      currentStep > step.id ? "bg-green-500" : "bg-slate-600"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card className="p-8 bg-slate-900 border-slate-700">
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-white mb-2">
              {steps[currentStep - 1].title}
            </h3>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-600 to-cyan-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Form Steps */}
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              Anterior
            </Button>

            <div className="flex gap-3">
              {currentStep < 4 ? (
                <CyberButton onClick={nextStep}>
                  Próximo
                </CyberButton>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-700 hover:to-cyan-700 text-white"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Success Modal */}
        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="p-8 bg-slate-900 border-slate-700 max-w-md w-full mx-4">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-green-600/20 flex items-center justify-center text-green-400 mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Solicitação Enviada com Sucesso!
                </h3>
                <p className="text-slate-300 mb-4">
                  Recebemos sua solicitação e nossa equipe entrará em contato em até 24 horas.
                </p>
                <p className="text-slate-400 mb-6">
                  Número do protocolo: <span className="text-green-400 font-mono">#CYB-{Date.now().toString().slice(-6)}</span>
                </p>
                <div className="flex justify-center gap-4 mb-6">
                  <Badge className="bg-green-600 text-white">
                    {getSelectedService()?.label}
                  </Badge>
                  <Badge className={
                    formData.urgency === "critical" ? "bg-red-600" : 
                    formData.urgency === "high" ? "bg-orange-600" : "bg-yellow-600"
                  }>
                    {getSelectedUrgency()?.label}
                  </Badge>
                </div>
                <Button
                  onClick={() => setShowSuccessModal(false)}
                  className="bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-700 hover:to-cyan-700 text-white"
                >
                  Entendi
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
