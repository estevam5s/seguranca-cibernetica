'use client';

import { AlertTriangle, Shield, Clock, FileText, Phone, Users, Target, Activity } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface IncidentType {
  id: string;
  name: string;
  description: string;
  severity: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  responseTime: string;
  steps: string[];
  contacts: string[];
  tools: string[];
  documentation: string[];
  icon: React.ComponentType<{ className?: string }>;
}

interface Playbook {
  id: string;
  title: string;
  category: 'Malware' | 'Phishing' | 'Breach' | 'DDoS' | 'Insider' | 'APT';
  severity: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  estimatedTime: string;
  description: string;
  phases: {
    name: string;
    duration: string;
    activities: string[];
  }[];
  stakeholders: string[];
  tools: string[];
  templates: string[];
}

const incidentTypes: IncidentType[] = [
  {
    id: 'malware-infection',
    name: 'Infecção por Malware',
    description: 'Detecção de software malicioso no ambiente, incluindo vírus, trojans, ransomware e spyware.',
    severity: 'Alta',
    responseTime: '30 minutos',
    steps: [
      'Isolar sistemas infectados',
      'Identificar o tipo de malware',
      'Avaliar extensão da infecção',
      'Remover o malware',
      'Verificar integridade dos dados',
      'Atualizar defesas'
    ],
    contacts: ['SOC', 'TI', 'Jurídico', 'Comunicação'],
    tools: ['Antivírus', 'Sandbox', 'SIEM', 'Forensics'],
    documentation: ['Log de atividades', 'Relatório de análise', 'Plano de recuperação'],
    icon: AlertTriangle
  },
  {
    id: 'data-breach',
    name: 'Vazamento de Dados',
    description: 'Acesso não autorizado, exposição ou roubo de informações sensíveis ou dados pessoais.',
    severity: 'Crítica',
    responseTime: '15 minutos',
    steps: [
      'Confirmar o incidente',
      'Conter o vazamento',
      'Avaliar dados comprometidos',
      'Notificar autoridades (ANPD)',
      'Comunicar aos afetados',
      'Implementar melhorias'
    ],
    contacts: ['DPO', 'Jurídico', 'CEO', 'ANPD', 'Imprensa'],
    tools: ['DLP', 'Monitoramento', 'Criptografia', 'Backup'],
    documentation: ['Relatório ANPD', 'Comunicação', 'Plano de mitigação'],
    icon: Shield
  },
  {
    id: 'phishing-attack',
    name: 'Ataque de Phishing',
    description: 'Tentativa de obter informações confidenciais através de e-mails, sites ou mensagens fraudulentas.',
    severity: 'Média',
    responseTime: '1 hora',
    steps: [
      'Identificar e-mail/site malicioso',
      'Bloquear domínios suspeitos',
      'Alertar usuários',
      'Verificar credenciais comprometidas',
      'Treinar equipe',
      'Atualizar filtros'
    ],
    contacts: ['SOC', 'TI', 'RH', 'Usuários'],
    tools: ['Email Security', 'Web Filter', 'SIEM', 'Awareness'],
    documentation: ['Análise do e-mail', 'Lista de afetados', 'Relatório de treinamento'],
    icon: Target
  },
  {
    id: 'ddos-attack',
    name: 'Ataque DDoS',
    description: 'Tentativa de tornar um serviço indisponível através de sobrecarga de tráfego malicioso.',
    severity: 'Alta',
    responseTime: '20 minutos',
    steps: [
      'Confirmar o ataque DDoS',
      'Ativar proteção DDoS',
      'Analisar tráfego malicioso',
      'Implementar rate limiting',
      'Monitorar performance',
      'Comunicar status'
    ],
    contacts: ['NOC', 'ISP', 'CDN', 'Negócio'],
    tools: ['WAF', 'Load Balancer', 'CDN', 'Monitoring'],
    documentation: ['Logs de tráfego', 'Relatório de impacto', 'Medidas implementadas'],
    icon: Activity
  }
];

const playbooks: Playbook[] = [
  {
    id: 'ransomware-response',
    title: 'Resposta a Ransomware',
    category: 'Malware',
    severity: 'Crítica',
    estimatedTime: '24-72 horas',
    description: 'Procedimentos completos para resposta a ataques de ransomware, desde detecção até recuperação.',
    phases: [
      {
        name: 'Detecção e Contenção',
        duration: '0-2 horas',
        activities: [
          'Identificar sistemas infectados',
          'Isolar redes e sistemas',
          'Parar propagação',
          'Preservar evidências'
        ]
      },
      {
        name: 'Análise e Avaliação',
        duration: '2-8 horas',
        activities: [
          'Identificar variante do ransomware',
          'Avaliar extensão do dano',
          'Verificar backups',
          'Analisar vetor de entrada'
        ]
      },
      {
        name: 'Recuperação',
        duration: '8-48 horas',
        activities: [
          'Restaurar sistemas críticos',
          'Aplicar patches de segurança',
          'Verificar integridade',
          'Retomar operações'
        ]
      },
      {
        name: 'Lições Aprendidas',
        duration: '1-2 semanas',
        activities: [
          'Documentar incidente',
          'Analisar falhas',
          'Implementar melhorias',
          'Treinar equipe'
        ]
      }
    ],
    stakeholders: ['CISO', 'TI', 'Jurídico', 'CEO', 'Seguros'],
    tools: ['Backup', 'Antivírus', 'EDR', 'SIEM', 'Forensics'],
    templates: ['Checklist de contenção', 'Comunicação interna', 'Relatório executivo']
  },
  {
    id: 'apt-investigation',
    title: 'Investigação de APT',
    category: 'APT',
    severity: 'Crítica',
    estimatedTime: '2-4 semanas',
    description: 'Metodologia para investigação de Advanced Persistent Threats (APTs) e ataques direcionados.',
    phases: [
      {
        name: 'Identificação Inicial',
        duration: '1-3 dias',
        activities: [
          'Analisar indicadores de compromisso',
          'Mapear escopo da intrusão',
          'Preservar evidências',
          'Ativar equipe especializada'
        ]
      },
      {
        name: 'Investigação Profunda',
        duration: '1-2 semanas',
        activities: [
          'Análise forense detalhada',
          'Hunting por artefatos',
          'Reconstruir timeline',
          'Identificar persistência'
        ]
      },
      {
        name: 'Erradicação',
        duration: '3-7 dias',
        activities: [
          'Remover backdoors',
          'Alterar credenciais',
          'Corrigir vulnerabilidades',
          'Fortalecer defesas'
        ]
      },
      {
        name: 'Monitoramento',
        duration: 'Contínuo',
        activities: [
          'Monitorar reinfecção',
          'Threat hunting',
          'Atualizar IOCs',
          'Reportar inteligência'
        ]
      }
    ],
    stakeholders: ['Threat Intelligence', 'SOC', 'Forensics', 'Executivos'],
    tools: ['SIEM', 'EDR', 'Memory Analysis', 'Network Forensics', 'YARA'],
    templates: ['IOC Report', 'Threat Assessment', 'Executive Briefing']
  }
];

const severityColors = {
  'Baixa': 'bg-green-500/20 text-green-400 border-green-500/30',
  'Média': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Alta': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'Crítica': 'bg-red-500/20 text-red-400 border-red-500/30'
};

export function IncidentResponse() {
  const [activeTab, setActiveTab] = useState('incidents');
  const [selectedIncident, setSelectedIncident] = useState<IncidentType | null>(null);
  const [selectedPlaybook, setSelectedPlaybook] = useState<Playbook | null>(null);

  return (
    <section id="incident-response" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Resposta a <span className="text-green-400">Incidentes</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-4xl mx-auto">
            Procedimentos padronizados, playbooks detalhados e ferramentas para resposta rápida 
            e eficaz a incidentes de segurança cibernética
          </p>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 mb-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Phone className="h-8 w-8 text-red-400 mr-4" />
              <div>
                <h3 className="text-xl font-bold text-white">EMERGÊNCIA 24/7</h3>
                <p className="text-red-400">Para incidentes críticos em andamento</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white">+55 11 9999-8888</div>
              <div className="text-red-400">incident@cybersec.pro</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('incidents')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'incidents'
                  ? 'bg-green-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="h-5 w-5 inline mr-2" />
              Tipos de Incidentes
            </button>
            <button
              onClick={() => setActiveTab('playbooks')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'playbooks'
                  ? 'bg-green-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="h-5 w-5 inline mr-2" />
              Playbooks
            </button>
          </div>
        </div>

        {activeTab === 'incidents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {incidentTypes.map((incident) => (
              <Card 
                key={incident.id} 
                className="p-6 bg-slate-900 border border-slate-800 hover:border-green-500/50 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedIncident(incident)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-red-500/10 rounded-lg">
                    <incident.icon className="h-6 w-6 text-red-400" />
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="outline" className={severityColors[incident.severity]}>
                      {incident.severity}
                    </Badge>
                    <div className="flex items-center text-sm text-slate-400">
                      <Clock className="h-4 w-4 mr-1" />
                      {incident.responseTime}
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{incident.name}</h3>
                <p className="text-slate-400 mb-4 leading-relaxed">{incident.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-white mb-2">Primeiros Passos:</h4>
                  <ul className="space-y-1">
                    {incident.steps.slice(0, 3).map((step, index) => (
                      <li key={index} className="text-sm text-slate-400 flex items-start">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2 mt-2 flex-shrink-0"></div>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-500">
                    <Users className="h-4 w-4 mr-1" />
                    {incident.contacts.length} contatos
                  </div>
                  <span className="text-green-400 text-sm hover:text-green-300 transition-colors">
                    Ver procedimento completo →
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'playbooks' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {playbooks.map((playbook) => (
              <Card 
                key={playbook.id} 
                className="p-6 bg-slate-900 border border-slate-800 hover:border-green-500/50 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedPlaybook(playbook)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{playbook.title}</h3>
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className={severityColors[playbook.severity]}>
                        {playbook.severity}
                      </Badge>
                      <Badge variant="outline" className="text-slate-400 border-slate-700">
                        {playbook.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-400">Duração estimada</div>
                    <div className="font-semibold text-white">{playbook.estimatedTime}</div>
                  </div>
                </div>

                <p className="text-slate-400 mb-6 leading-relaxed">{playbook.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-white mb-3">Fases do Processo:</h4>
                  <div className="space-y-3">
                    {playbook.phases.map((phase, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 font-semibold text-sm">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium text-white">{phase.name}</div>
                          <div className="text-sm text-slate-400">{phase.duration}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-500">
                    <FileText className="h-4 w-4 mr-1" />
                    {playbook.templates.length} templates
                  </div>
                  <span className="text-green-400 text-sm hover:text-green-300 transition-colors">
                    Ver playbook completo →
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Quick Response Checklist */}
        <div className="mt-16">
          <Card className="p-8 bg-slate-900 border border-slate-800">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Checklist de Resposta Rápida
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-3">1. Primeiros Minutos</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>✓ Confirmar o incidente</li>
                  <li>✓ Ativar equipe de resposta</li>
                  <li>✓ Documentar descobertas</li>
                  <li>✓ Preservar evidências</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-3">2. Contenção</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>✓ Isolar sistemas afetados</li>
                  <li>✓ Parar propagação</li>
                  <li>✓ Proteger dados críticos</li>
                  <li>✓ Comunicar stakeholders</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-3">3. Análise</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>✓ Identificar causa raiz</li>
                  <li>✓ Avaliar extensão do dano</li>
                  <li>✓ Coletar evidências</li>
                  <li>✓ Determinar impacto</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-3">4. Recuperação</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>✓ Remover ameaças</li>
                  <li>✓ Restaurar sistemas</li>
                  <li>✓ Verificar integridade</li>
                  <li>✓ Retomar operações</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Incident Detail Modal */}
        {selectedIncident && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setSelectedIncident(null)}>
            <Card className="max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{selectedIncident.name}</h3>
                    <p className="text-lg text-slate-300 mb-4">{selectedIncident.description}</p>
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className={severityColors[selectedIncident.severity]}>
                        Severidade: {selectedIncident.severity}
                      </Badge>
                      <Badge variant="outline" className="text-slate-400 border-slate-700">
                        Tempo de resposta: {selectedIncident.responseTime}
                      </Badge>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedIncident(null)}
                    className="text-slate-400 hover:text-white transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h5 className="text-xl font-semibold text-white mb-4">Procedimento de Resposta</h5>
                    <div className="space-y-4">
                      {selectedIncident.steps.map((step, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 font-semibold text-sm flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="text-slate-300">{step}</div>
                        </div>
                      ))}
                    </div>

                    <h5 className="text-xl font-semibold text-white mb-4 mt-8">Ferramentas Necessárias</h5>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedIncident.tools.map((tool, index) => (
                        <div key={index} className="p-3 bg-slate-800 rounded-lg text-center text-slate-300">
                          {tool}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xl font-semibold text-white mb-4">Contatos de Emergência</h5>
                    <div className="space-y-3 mb-8">
                      {selectedIncident.contacts.map((contact, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-slate-800 rounded-lg">
                          <Users className="h-5 w-5 text-green-400" />
                          <span className="text-slate-300">{contact}</span>
                        </div>
                      ))}
                    </div>

                    <h5 className="text-xl font-semibold text-white mb-4">Documentação</h5>
                    <div className="space-y-3">
                      {selectedIncident.documentation.map((doc, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-slate-800 rounded-lg">
                          <FileText className="h-5 w-5 text-blue-400" />
                          <span className="text-slate-300">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Playbook Detail Modal */}
        {selectedPlaybook && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setSelectedPlaybook(null)}>
            <Card className="max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{selectedPlaybook.title}</h3>
                    <p className="text-lg text-slate-300 mb-4">{selectedPlaybook.description}</p>
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className={severityColors[selectedPlaybook.severity]}>
                        {selectedPlaybook.severity}
                      </Badge>
                      <Badge variant="outline" className="text-slate-400 border-slate-700">
                        {selectedPlaybook.category}
                      </Badge>
                      <Badge variant="outline" className="text-slate-400 border-slate-700">
                        {selectedPlaybook.estimatedTime}
                      </Badge>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedPlaybook(null)}
                    className="text-slate-400 hover:text-white transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <h5 className="text-xl font-semibold text-white mb-6">Fases Detalhadas</h5>
                    <div className="space-y-6">
                      {selectedPlaybook.phases.map((phase, index) => (
                        <Card key={index} className="p-6 bg-slate-800 border border-slate-700">
                          <div className="flex items-center space-x-3 mb-4">
                            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <h6 className="text-lg font-semibold text-white">{phase.name}</h6>
                              <div className="text-sm text-slate-400">{phase.duration}</div>
                            </div>
                          </div>
                          <ul className="space-y-2">
                            {phase.activities.map((activity, actIndex) => (
                              <li key={actIndex} className="flex items-start text-slate-300">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                                {activity}
                              </li>
                            ))}
                          </ul>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xl font-semibold text-white mb-4">Stakeholders</h5>
                    <div className="space-y-2 mb-6">
                      {selectedPlaybook.stakeholders.map((stakeholder, index) => (
                        <div key={index} className="p-3 bg-slate-800 rounded-lg flex items-center">
                          <Users className="h-4 w-4 text-green-400 mr-3" />
                          <span className="text-slate-300">{stakeholder}</span>
                        </div>
                      ))}
                    </div>

                    <h5 className="text-xl font-semibold text-white mb-4">Ferramentas</h5>
                    <div className="space-y-2 mb-6">
                      {selectedPlaybook.tools.map((tool, index) => (
                        <div key={index} className="p-3 bg-slate-800 rounded-lg text-slate-300 text-center">
                          {tool}
                        </div>
                      ))}
                    </div>

                    <h5 className="text-xl font-semibold text-white mb-4">Templates</h5>
                    <div className="space-y-2">
                      {selectedPlaybook.templates.map((template, index) => (
                        <div key={index} className="p-3 bg-slate-800 rounded-lg flex items-center">
                          <FileText className="h-4 w-4 text-blue-400 mr-3" />
                          <span className="text-slate-300">{template}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
