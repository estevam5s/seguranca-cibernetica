"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Shield, AlertTriangle, CheckCircle, Download, Eye, Calendar, Clock, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Vulnerability {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  impact: string;
  recommendation: string;
  cvss: number;
}

function ReportContent() {
  const searchParams = useSearchParams();
  const testId = searchParams.get('id') || 'test-001';
  
  // Dados simulados do relatório
  const reportData = {
    testType: 'Pentest Aplicação Web',
    domain: 'exemplo.com.br',
    startDate: '15/01/2024 14:30',
    endDate: '15/01/2024 17:45',
    duration: '3h 15min',
    totalVulnerabilities: 12,
    criticalVulns: 2,
    highVulns: 4,
    mediumVulns: 5,
    lowVulns: 1,
    riskScore: 7.8,
    complianceScore: 65
  };

  const vulnerabilities: Vulnerability[] = [
    {
      id: 'vuln-001',
      title: 'SQL Injection no formulário de login',
      severity: 'critical',
      description: 'Foi identificada uma vulnerabilidade de injeção SQL no parâmetro "username" do formulário de login.',
      impact: 'Um atacante pode extrair dados sensíveis do banco de dados, incluindo senhas e informações pessoais.',
      recommendation: 'Implementar prepared statements e validação adequada de entrada.',
      cvss: 9.8
    },
    {
      id: 'vuln-002',
      title: 'Cross-Site Scripting (XSS) Refletido',
      severity: 'high',
      description: 'Parâmetro de busca não sanitiza adequadamente a entrada do usuário.',
      impact: 'Possibilidade de execução de scripts maliciosos no navegador das vítimas.',
      recommendation: 'Implementar sanitização de dados de entrada e Content Security Policy (CSP).',
      cvss: 7.4
    },
    {
      id: 'vuln-003',
      title: 'Exposição de informações sensíveis',
      severity: 'high',
      description: 'Headers HTTP revelam informações sobre a versão do servidor.',
      impact: 'Facilita reconnaissance para ataques direcionados.',
      recommendation: 'Configurar headers de segurança e ocultar informações do servidor.',
      cvss: 6.9
    },
    {
      id: 'vuln-004',
      title: 'Configuração HTTPS inadequada',
      severity: 'medium',
      description: 'Certificado SSL/TLS não está configurado corretamente.',
      impact: 'Possibilidade de ataques man-in-the-middle.',
      recommendation: 'Configurar HTTPS adequadamente com certificados válidos.',
      cvss: 5.3
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-400/10';
      case 'high': return 'text-orange-400 bg-orange-400/10';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'low': return 'text-green-400 bg-green-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getRiskLevel = (score: number) => {
    if (score >= 8) return { level: 'Crítico', color: 'text-red-400' };
    if (score >= 6) return { level: 'Alto', color: 'text-orange-400' };
    if (score >= 4) return { level: 'Médio', color: 'text-yellow-400' };
    return { level: 'Baixo', color: 'text-green-400' };
  };

  const downloadPDF = () => {
    // Simular download do PDF
    alert('Gerando relatório em PDF... Download iniciado.');
  };

  const risk = getRiskLevel(reportData.riskScore);

  return (
    <div className="min-h-screen bg-gray-900 pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header do Relatório */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Relatório de Segurança
              </h1>
              <p className="text-gray-300">
                ID do Teste: <span className="text-green-400 font-mono">{testId}</span>
              </p>
            </div>
            <div className="flex gap-3 mt-4 lg:mt-0">
              <Button 
                onClick={downloadPDF}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300">
                <Eye className="h-4 w-4 mr-2" />
                Visualizar Online
              </Button>
            </div>
          </div>

          {/* Informações Gerais */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-800 border-gray-700 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Tipo de Teste</p>
                  <p className="text-white font-semibold">{reportData.testType}</p>
                </div>
                <Shield className="h-8 w-8 text-green-400" />
              </div>
            </Card>
            
            <Card className="bg-gray-800 border-gray-700 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Domínio</p>
                  <p className="text-white font-semibold">{reportData.domain}</p>
                </div>
                <Target className="h-8 w-8 text-blue-400" />
              </div>
            </Card>
            
            <Card className="bg-gray-800 border-gray-700 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Duração</p>
                  <p className="text-white font-semibold">{reportData.duration}</p>
                </div>
                <Clock className="h-8 w-8 text-purple-400" />
              </div>
            </Card>
            
            <Card className="bg-gray-800 border-gray-700 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Data</p>
                  <p className="text-white font-semibold">{reportData.startDate.split(' ')[0]}</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-400" />
              </div>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Resumo Executivo */}
          <div className="lg:col-span-2 space-y-6">
            {/* Score de Risco */}
            <Card className="bg-gray-800 border-gray-700 p-6">
              <h2 className="text-xl font-bold text-white mb-4">Resumo Executivo</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2 text-white">
                    {reportData.riskScore}
                    <span className="text-lg text-gray-400">/10</span>
                  </div>
                  <p className={`text-lg font-semibold ${risk.color}`}>
                    Risco {risk.level}
                  </p>
                  <p className="text-gray-400 text-sm">Score CVSS Médio</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2 text-white">
                    {reportData.complianceScore}
                    <span className="text-lg text-gray-400">%</span>
                  </div>
                  <p className="text-lg font-semibold text-yellow-400">
                    Conformidade
                  </p>
                  <p className="text-gray-400 text-sm">Aderência às boas práticas</p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400 mb-1">
                    {reportData.criticalVulns}
                  </div>
                  <p className="text-red-400 text-sm font-medium">Críticas</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-1">
                    {reportData.highVulns}
                  </div>
                  <p className="text-orange-400 text-sm font-medium">Altas</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">
                    {reportData.mediumVulns}
                  </div>
                  <p className="text-yellow-400 text-sm font-medium">Médias</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">
                    {reportData.lowVulns}
                  </div>
                  <p className="text-green-400 text-sm font-medium">Baixas</p>
                </div>
              </div>
            </Card>

            {/* Lista de Vulnerabilidades */}
            <Card className="bg-gray-800 border-gray-700 p-6">
              <h2 className="text-xl font-bold text-white mb-6">Vulnerabilidades Encontradas</h2>
              
              <div className="space-y-4">
                {vulnerabilities.map((vuln, index) => (
                  <Card key={vuln.id} className="bg-gray-700 border-gray-600 p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(vuln.severity)}`}>
                            {vuln.severity.toUpperCase()}
                          </span>
                          <span className="text-gray-400 text-sm">CVSS: {vuln.cvss}</span>
                        </div>
                        <h3 className="text-white font-semibold text-lg">{vuln.title}</h3>
                      </div>
                      <AlertTriangle className={`h-6 w-6 ${
                        vuln.severity === 'critical' ? 'text-red-400' :
                        vuln.severity === 'high' ? 'text-orange-400' :
                        vuln.severity === 'medium' ? 'text-yellow-400' : 'text-green-400'
                      }`} />
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div>
                        <h4 className="text-gray-300 font-medium mb-1">Descrição:</h4>
                        <p className="text-gray-400">{vuln.description}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-gray-300 font-medium mb-1">Impacto:</h4>
                        <p className="text-gray-400">{vuln.impact}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-gray-300 font-medium mb-1">Recomendação:</h4>
                        <p className="text-green-300">{vuln.recommendation}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar com Informações Adicionais */}
          <div className="space-y-6">
            {/* Metodologia */}
            <Card className="bg-gray-800 border-gray-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Metodologia</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  OWASP Top 10
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  NIST Framework
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  SANS Top 25
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  Testes Manuais
                </li>
              </ul>
            </Card>

            {/* Próximos Passos */}
            <Card className="bg-gray-800 border-gray-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Próximos Passos</h3>
              <ol className="space-y-2 text-sm text-gray-300">
                <li className="flex">
                  <span className="text-red-400 font-bold mr-2">1.</span>
                  Corrigir vulnerabilidades críticas
                </li>
                <li className="flex">
                  <span className="text-orange-400 font-bold mr-2">2.</span>
                  Implementar controles de segurança
                </li>
                <li className="flex">
                  <span className="text-yellow-400 font-bold mr-2">3.</span>
                  Realizar novo teste em 30 dias
                </li>
                <li className="flex">
                  <span className="text-green-400 font-bold mr-2">4.</span>
                  Monitoramento contínuo
                </li>
              </ol>
            </Card>

            {/* Contato */}
            <Card className="bg-gray-800 border-gray-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Suporte</h3>
              <p className="text-gray-300 text-sm mb-4">
                Precisa de esclarecimentos sobre este relatório?
              </p>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Falar com Especialista
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Report() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-white">Carregando relatório...</div>
    </div>}>
      <ReportContent />
    </Suspense>
  );
}
