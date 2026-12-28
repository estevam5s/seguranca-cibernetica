"use client";

import { useState } from "react";
import { CreditCard, Check, Lock, Shield, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Plan {
  id: string;
  name: string;
  price: number;
  credits: number;
  features: string[];
  popular?: boolean;
}

export default function Payment() {
  const [selectedPlan, setSelectedPlan] = useState<string>('professional');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'pix'>('card');
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    holderName: '',
    email: '',
    cpf: ''
  });

  const plans: Plan[] = [
    {
      id: 'basic',
      name: 'Básico',
      price: 149,
      credits: 3,
      features: [
        '3 testes automatizados por mês',
        'Relatórios em PDF',
        'Suporte por email',
        'Dashboard básico'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 299,
      credits: 10,
      features: [
        '10 testes automatizados por mês',
        'Relatórios detalhados em PDF',
        'Suporte prioritário',
        'Dashboard avançado',
        'Histórico completo',
        'API de integração'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 599,
      credits: 25,
      features: [
        '25 testes automatizados por mês',
        'Relatórios executivos customizados',
        'Suporte 24/7',
        'Dashboard completo',
        'Consultoria mensal incluída',
        'Integração completa',
        'Testes personalizados'
      ]
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatCardNumber = (value: string) => {
    return value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  const formatExpiryDate = (value: string) => {
    return value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
  };

  const handlePayment = async () => {
    // Simular processo de pagamento
    const selectedPlanData = plans.find(p => p.id === selectedPlan);
    
    if (paymentMethod === 'pix') {
      // Simular pagamento PIX
      alert(`PIX gerado para pagamento de R$ ${selectedPlanData?.price},00. Código: 00020126580014BR.GOV.BCB.PIX...`);
    } else {
      // Simular pagamento com cartão
      if (!formData.cardNumber || !formData.expiryDate || !formData.cvv || !formData.holderName) {
        alert('Preencha todos os campos do cartão');
        return;
      }
      
      alert('Processando pagamento...');
      setTimeout(() => {
        alert('Pagamento aprovado! Redirecionando para o dashboard...');
        window.location.href = '/dashboard';
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Escolha seu <span className="text-green-400">Plano</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Acesse nossa plataforma de testes automatizados e relatórios profissionais
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Planos */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-6">Selecione um Plano</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {plans.map((plan) => (
                <Card 
                  key={plan.id}
                  className={`p-6 cursor-pointer transition-all duration-300 ${
                    selectedPlan === plan.id 
                      ? 'bg-green-600/20 border-green-400' 
                      : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                  } ${plan.popular ? 'ring-2 ring-green-400' : ''}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="bg-green-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
                      MAIS POPULAR
                    </div>
                  )}
                  
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-green-400 mb-4">
                    R$ {plan.price}
                    <span className="text-sm text-gray-400 font-normal">/mês</span>
                  </div>
                  
                  <div className="text-sm text-gray-300 mb-4">
                    {plan.credits} créditos de teste
                  </div>
                  
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-gray-300 text-sm">
                        <Check className="h-4 w-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>

            {/* Método de Pagamento */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-4">Método de Pagamento</h3>
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    paymentMethod === 'card' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  Cartão de Crédito
                </button>
                <button
                  onClick={() => setPaymentMethod('pix')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    paymentMethod === 'pix' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  PIX
                </button>
              </div>

              {paymentMethod === 'card' && (
                <Card className="bg-gray-800 border-gray-700 p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-white text-sm font-medium mb-2">
                        Nome no Cartão
                      </label>
                      <input
                        type="text"
                        name="holderName"
                        value={formData.holderName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                        placeholder="Nome como aparece no cartão"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-white text-sm font-medium mb-2">
                        Número do Cartão
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formatCardNumber(formData.cardNumber)}
                        onChange={(e) => handleInputChange({
                          ...e,
                          target: { ...e.target, value: e.target.value.replace(/\s/g, '') }
                        })}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        Validade
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formatExpiryDate(formData.expiryDate)}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                        placeholder="MM/AA"
                        maxLength={5}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </Card>
              )}

              {paymentMethod === 'pix' && (
                <Card className="bg-gray-800 border-gray-700 p-6 text-center">
                  <div className="text-6xl mb-4">📱</div>
                  <h3 className="text-xl font-bold text-white mb-2">Pagamento via PIX</h3>
                  <p className="text-gray-300">
                    Após confirmar, você receberá o código PIX para pagamento instantâneo.
                  </p>
                </Card>
              )}
            </div>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <Card className="bg-gray-800 border-gray-700 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-4">Resumo do Pedido</h3>
              
              {(() => {
                const plan = plans.find(p => p.id === selectedPlan);
                return plan ? (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Plano {plan.name}</span>
                      <span className="text-white font-semibold">R$ {plan.price}</span>
                    </div>
                    
                    <div className="text-sm text-gray-400 mb-4">
                      {plan.credits} créditos de teste
                    </div>
                    
                    <div className="border-t border-gray-600 pt-4 mb-6">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span className="text-white">Total</span>
                        <span className="text-green-400">R$ {plan.price},00</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        Faturamento mensal, cancele a qualquer momento
                      </p>
                    </div>
                    
                    <Button 
                      onClick={handlePayment}
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-3 mb-4"
                    >
                      <Lock className="h-4 w-4 mr-2" />
                      Confirmar Pagamento
                    </Button>
                    
                    <div className="text-center">
                      <Link 
                        href="/dashboard"
                        className="text-green-400 hover:text-green-300 text-sm"
                      >
                        Já tem uma conta? Fazer login
                      </Link>
                    </div>
                  </div>
                ) : null;
              })()}
            </Card>
            
            {/* Garantias */}
            <Card className="bg-gray-800 border-gray-700 p-6 mt-6">
              <h4 className="text-white font-semibold mb-3">🔒 Pagamento Seguro</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>✓ Criptografia SSL 256-bit</li>
                <li>✓ Dados protegidos</li>
                <li>✓ Reembolso em 7 dias</li>
                <li>✓ Suporte 24/7</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
