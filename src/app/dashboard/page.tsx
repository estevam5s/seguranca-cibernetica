"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Shield, FileText, Play, Download, CreditCard, CheckCircle, AlertTriangle, Clock, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface TestResult {
  id: string;
  type: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  startTime: Date;
  estimatedTime: number;
  vulnerabilities?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
}

interface PaymentStatus {
  isPaid: boolean;
  plan: string;
  expiresAt: Date;
  creditsRemaining: number;
}

export default function Dashboard() {
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>({
    isPaid: false,
    plan: '',
    expiresAt: new Date(),
    creditsRemaining: 0
  });

  const [tests, setTests] = useState<TestResult[]>([]);
  const [selectedTest, setSelectedTest] = useState<string>('');

  // Simular status de pagamento
  useEffect(() => {
    const checkPayment = () => {
      // Simular usuário que pagou
      setPaymentStatus({
        isPaid: true,
        plan: 'Professional',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
        creditsRemaining: 5
      });
    };
    checkPayment();
  }, []);

  const availableTests = [
    {
      id: 'pentest-web',
      name: 'Pentest Aplicação Web',
      description: 'Teste completo de vulnerabilidades web (OWASP Top 10)',
      price: 'R$ 2.500',
      duration: '2-4 horas',
      credits: 1
    },
    {
      id: 'pentest-network',
      name: 'Pentest de Rede',
      description: 'Análise de vulnerabilidades em infraestrutura de rede',
      price: 'R$ 3.500',
      duration: '4-6 horas',
      credits: 2
    },
    {
      id: 'vulnerability-scan',
      name: 'Scan de Vulnerabilidades',
      description: 'Varredura automatizada de vulnerabilidades conhecidas',
      price: 'R$ 800',
      duration: '30-60 min',
      credits: 1
    }
  ];

  const startTest = async (testId: string) => {
    if (!paymentStatus.isPaid || paymentStatus.creditsRemaining <= 0) {
      alert('Pagamento necessário ou créditos insuficientes!');
      return;
    }

    const newTest: TestResult = {
      id: Date.now().toString(),
      type: testId,
      status: 'running',
      progress: 0,
      startTime: new Date(),
      estimatedTime: testId === 'vulnerability-scan' ? 45 : testId === 'pentest-web' ? 180 : 300
    };

    setTests(prev => [...prev, newTest]);
    
    // Simular progresso do teste
    simulateTestProgress(newTest.id);
    
    // Reduzir créditos
    setPaymentStatus(prev => ({
      ...prev,
      creditsRemaining: prev.creditsRemaining - 1
    }));
  };

  const simulateTestProgress = (testId: string) => {
    const interval = setInterval(() => {
      setTests(prev => prev.map(test => {
        if (test.id === testId) {
          const newProgress = Math.min(test.progress + Math.random() * 15, 100);
          
          if (newProgress >= 100) {
            clearInterval(interval);
            return {
              ...test,
              status: 'completed',
              progress: 100,
              vulnerabilities: Math.floor(Math.random() * 20) + 1,
              riskLevel: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any
            };
          }
          
          return { ...test, progress: newProgress };
        }
        return test;
      }));
    }, 2000);
  };

  const downloadReport = (testId: string) => {
    // Simular download do relatório
    const blob = new Blob([generateReportContent(testId)], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-seguranca-${testId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateReportContent = (testId: string) => {
    const test = tests.find(t => t.id === testId);
    return `
RELATÓRIO DE SEGURANÇA CIBERNÉTICA
===================================

Data: ${new Date().toLocaleString('pt-BR')}
Tipo de Teste: ${test?.type}
Status: ${test?.status}

RESUMO EXECUTIVO:
- Vulnerabilidades encontradas: ${test?.vulnerabilities}
- Nível de risco: ${test?.riskLevel?.toUpperCase()}
- Tempo de execução: ${Math.floor((Date.now() - test!.startTime.getTime()) / 60000)} minutos

VULNERABILIDADES DETECTADAS:
1. Injeção SQL (Crítico)
2. Cross-Site Scripting (Alto)
3. Configuração de segurança inadequada (Médio)
4. Exposição de dados sensíveis (Alto)

RECOMENDAÇÕES:
- Implementar validação de entrada
- Aplicar patches de segurança
- Configurar HTTPS adequadamente
- Implementar autenticação multi-fator

Este relatório foi gerado automaticamente pelo sistema CyberSec Pro.
Para mais informações, entre em contato conosco.
    `;
  };

  const processPayment = () => {
    // Simular processo de pagamento
    alert('Redirecionando para pagamento seguro...');
    // Aqui integraria com Stripe, PagSeguro, etc.
    setTimeout(() => {
      setPaymentStatus({
        isPaid: true,
        plan: 'Professional',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        creditsRemaining: 10
      });
    }, 2000);
  };

  if (!paymentStatus.isPaid) {
    return (
      <div className="min-h-screen bg-gray-900 pt-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-green-400 mb-4">Dashboard de Testes</h1>
            <p className="text-gray-300">Para acessar os testes automatizados, é necessário um plano ativo.</p>
          </div>

          <Card className="bg-gray-800 border-gray-700 p-8 text-center">
            <CreditCard className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-4">Ative seu Plano Professional</h2>
            <p className="text-gray-300 mb-6">
              Tenha acesso a testes automatizados, relatórios detalhados e suporte especializado.
            </p>
            
            <div className="bg-gray-700 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold text-green-400 mb-2">Plano Professional</h3>
              <p className="text-3xl font-bold text-white mb-2">R$ 299/mês</p>
              <ul className="text-gray-300 text-left space-y-1">
                <li>✓ 10 créditos de teste por mês</li>
                <li>✓ Relatórios detalhados em PDF</li>
                <li>✓ Testes automatizados 24/7</li>
                <li>✓ Suporte prioritário</li>
                <li>✓ Dashboard em tempo real</li>
              </ul>
            </div>

            <Button onClick={processPayment} className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
              <CreditCard className="h-5 w-5 mr-2" />
              Ativar Plano Agora
            </Button>
            
            <div className="mt-4">
              <Link 
                href="/payment"
                className="text-green-400 hover:text-green-300 text-sm underline"
              >
                Ver todos os planos disponíveis
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header do Dashboard */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-green-400 mb-2">Dashboard de Segurança</h1>
          <div className="flex items-center gap-4 text-gray-300">
            <span>Plano: <span className="text-green-400 font-semibold">{paymentStatus.plan}</span></span>
            <span>Créditos: <span className="text-green-400 font-semibold">{paymentStatus.creditsRemaining}</span></span>
            <span>Válido até: <span className="text-green-400 font-semibold">{paymentStatus.expiresAt.toLocaleDateString('pt-BR')}</span></span>
          </div>
        </div>

        {/* Grid de Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Testes Disponíveis */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Shield className="h-6 w-6 text-green-400 mr-2" />
              Testes Disponíveis
            </h2>
            
            <div className="space-y-4">
              {availableTests.map((test) => (
                <div key={test.id} className="bg-gray-700 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-white">{test.name}</h3>
                    <span className="text-green-400 font-bold">{test.price}</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">{test.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">
                      <Clock className="h-4 w-4 inline mr-1" />
                      {test.duration} • {test.credits} crédito(s)
                    </span>
                    <Button 
                      onClick={() => startTest(test.id)}
                      className="bg-green-600 hover:bg-green-700 text-white"
                      disabled={paymentStatus.creditsRemaining < test.credits}
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Iniciar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Testes em Andamento/Concluídos */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <FileText className="h-6 w-6 text-green-400 mr-2" />
              Histórico de Testes
            </h2>
            
            {tests.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Nenhum teste executado ainda</p>
            ) : (
              <div className="space-y-4">
                {tests.map((test) => (
                  <div key={test.id} className="bg-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-white font-semibold">{test.type}</h3>
                      <div className="flex items-center gap-2">
                        {test.status === 'running' && <Clock className="h-4 w-4 text-yellow-400" />}
                        {test.status === 'completed' && <CheckCircle className="h-4 w-4 text-green-400" />}
                        {test.status === 'failed' && <AlertTriangle className="h-4 w-4 text-red-400" />}
                        <span className={`text-sm ${
                          test.status === 'running' ? 'text-yellow-400' :
                          test.status === 'completed' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {test.status === 'running' ? 'Em execução' :
                           test.status === 'completed' ? 'Concluído' : 'Falhou'}
                        </span>
                      </div>
                    </div>
                    
                    {test.status === 'running' && (
                      <div className="mb-3">
                        <div className="bg-gray-600 rounded-full h-2">
                          <div 
                            className="bg-green-400 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${test.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">{Math.round(test.progress)}% concluído</p>
                      </div>
                    )}
                    
                    {test.status === 'completed' && (
                      <div className="mb-3">
                        <p className="text-sm text-gray-300">
                          Vulnerabilidades: <span className="text-orange-400 font-semibold">{test.vulnerabilities}</span>
                        </p>
                        <p className="text-sm text-gray-300">
                          Nível de risco: <span className={`font-semibold ${
                            test.riskLevel === 'critical' ? 'text-red-400' :
                            test.riskLevel === 'high' ? 'text-orange-400' :
                            test.riskLevel === 'medium' ? 'text-yellow-400' : 'text-green-400'
                          }`}>{test.riskLevel?.toUpperCase()}</span>
                        </p>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">
                        {test.startTime.toLocaleString('pt-BR')}
                      </span>
                      {test.status === 'completed' && (
                        <div className="flex gap-2">
                          <Link 
                            href={`/report?id=${test.id}`}
                            className="inline-flex items-center px-3 py-1 border border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 rounded text-sm transition-colors"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Ver Relatório
                          </Link>
                          <Button 
                            onClick={() => downloadReport(test.id)}
                            variant="outline"
                            className="border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 text-sm px-3 py-1"
                          >
                            <Download className="h-4 w-4 mr-1" />
                            PDF
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
