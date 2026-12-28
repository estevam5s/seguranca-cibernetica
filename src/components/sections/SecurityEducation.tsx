'use client';

import { GraduationCap, Users, BookOpen, Award, Play, Clock, Star, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Course {
  id: string;
  title: string;
  description: string;
  category: 'Fundamentos' | 'Avançado' | 'Certificação' | 'Especialização';
  level: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Expert';
  duration: string;
  modules: number;
  students: number;
  rating: number;
  price: number;
  skills: string[];
  instructor: string;
  certification: boolean;
  prerequisites: string[];
  image: string;
}

interface LearningPath {
  id: string;
  name: string;
  description: string;
  courses: string[];
  totalDuration: string;
  level: string;
  completionRate: number;
  badge: string;
}

const courses: Course[] = [
  {
    id: 'cyber-fundamentals',
    title: 'Fundamentos de Cibersegurança',
    description: 'Curso completo introdutório cobrindo conceitos essenciais de segurança da informação, tipos de ameaças e medidas de proteção.',
    category: 'Fundamentos',
    level: 'Iniciante',
    duration: '40 horas',
    modules: 8,
    students: 15420,
    rating: 4.8,
    price: 297,
    skills: ['Conceitos básicos', 'Tipos de ameaças', 'Controles de segurança', 'Awareness'],
    instructor: 'Dr. Carlos Silva',
    certification: true,
    prerequisites: [],
    image: '/api/placeholder/400/250'
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking e Pentest',
    description: 'Aprenda técnicas de hacking ético, metodologias de pentest e como identificar vulnerabilidades em sistemas e aplicações.',
    category: 'Avançado',
    level: 'Intermediário',
    duration: '80 horas',
    modules: 12,
    students: 8950,
    rating: 4.9,
    price: 597,
    skills: ['Reconhecimento', 'Exploração', 'Post-exploração', 'Relatórios'],
    instructor: 'Ana Moreira',
    certification: true,
    prerequisites: ['Fundamentos de redes', 'Linux básico'],
    image: '/api/placeholder/400/250'
  },
  {
    id: 'incident-response',
    title: 'Resposta a Incidentes de Segurança',
    description: 'Metodologias e práticas para detecção, análise, contenção e recuperação de incidentes de segurança cibernética.',
    category: 'Especialização',
    level: 'Avançado',
    duration: '60 horas',
    modules: 10,
    students: 5230,
    rating: 4.7,
    price: 497,
    skills: ['NIST Framework', 'Forensics digital', 'Análise de malware', 'Comunicação de crise'],
    instructor: 'Roberto Costa',
    certification: true,
    prerequisites: ['Fundamentos de cibersegurança', 'Redes de computadores'],
    image: '/api/placeholder/400/250'
  },
  {
    id: 'cissp-prep',
    title: 'Preparatório CISSP',
    description: 'Curso preparatório completo para a certificação CISSP (Certified Information Systems Security Professional).',
    category: 'Certificação',
    level: 'Expert',
    duration: '120 horas',
    modules: 16,
    students: 3420,
    rating: 4.8,
    price: 897,
    skills: ['8 domínios CISSP', 'Gerenciamento de riscos', 'Arquitetura segura', 'Operações de segurança'],
    instructor: 'Maria Santos',
    certification: false,
    prerequisites: ['5 anos de experiência', 'Conhecimentos avançados'],
    image: '/api/placeholder/400/250'
  },
  {
    id: 'cloud-security',
    title: 'Segurança em Cloud Computing',
    description: 'Segurança específica para ambientes cloud, incluindo AWS, Azure e Google Cloud Platform.',
    category: 'Especialização',
    level: 'Intermediário',
    duration: '50 horas',
    modules: 9,
    students: 7890,
    rating: 4.6,
    price: 397,
    skills: ['AWS Security', 'Azure Security', 'GCP Security', 'DevSecOps'],
    instructor: 'Pedro Oliveira',
    certification: true,
    prerequisites: ['Fundamentos de cloud', 'Conceitos de segurança'],
    image: '/api/placeholder/400/250'
  },
  {
    id: 'privacy-compliance',
    title: 'Privacidade e Compliance',
    description: 'LGPD, GDPR e outras regulamentações de privacidade, implementação de programas de compliance.',
    category: 'Especialização',
    level: 'Intermediário',
    duration: '45 horas',
    modules: 8,
    students: 4650,
    rating: 4.5,
    price: 347,
    skills: ['LGPD', 'GDPR', 'Privacy by Design', 'DPO'],
    instructor: 'Juliana Lima',
    certification: true,
    prerequisites: ['Conhecimentos jurídicos básicos'],
    image: '/api/placeholder/400/250'
  }
];

const learningPaths: LearningPath[] = [
  {
    id: 'security-analyst',
    name: 'Analista de Segurança',
    description: 'Trilha completa para se tornar um analista de segurança qualificado',
    courses: ['cyber-fundamentals', 'incident-response', 'cloud-security'],
    totalDuration: '135 horas',
    level: 'Iniciante → Avançado',
    completionRate: 89,
    badge: 'Analista Certificado'
  },
  {
    id: 'penetration-tester',
    name: 'Pentester Profissional',
    description: 'Formação completa em testes de penetração e hacking ético',
    courses: ['cyber-fundamentals', 'ethical-hacking'],
    totalDuration: '120 horas',
    level: 'Intermediário → Expert',
    completionRate: 76,
    badge: 'Pentester Certificado'
  },
  {
    id: 'privacy-officer',
    name: 'Data Protection Officer',
    description: 'Especialização em privacidade e proteção de dados',
    courses: ['cyber-fundamentals', 'privacy-compliance'],
    totalDuration: '85 horas',
    level: 'Iniciante → Avançado',
    completionRate: 82,
    badge: 'DPO Certificado'
  }
];

const categories = ['Todos', 'Fundamentos', 'Avançado', 'Certificação', 'Especialização'];
const levels = ['Todos', 'Iniciante', 'Intermediário', 'Avançado', 'Expert'];

export function SecurityEducation() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedLevel, setSelectedLevel] = useState('Todos');
  const [activeTab, setActiveTab] = useState('courses');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses = courses.filter(course => 
    (selectedCategory === 'Todos' || course.category === selectedCategory) &&
    (selectedLevel === 'Todos' || course.level === selectedLevel)
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Fundamentos': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Avançado': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Certificação': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Especialização': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Iniciante': return 'text-green-400';
      case 'Intermediário': return 'text-yellow-400';
      case 'Avançado': return 'text-orange-400';
      case 'Expert': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <section id="security-education" className="py-24 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Educação em <span className="text-green-400">Cibersegurança</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-4xl mx-auto">
            Cursos profissionalizantes, trilhas de aprendizado e certificações para 
            formar os próximos especialistas em segurança cibernética
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('courses')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'courses'
                  ? 'bg-green-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="h-5 w-5 inline mr-2" />
              Cursos
            </button>
            <button
              onClick={() => setActiveTab('paths')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'paths'
                  ? 'bg-green-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp className="h-5 w-5 inline mr-2" />
              Trilhas de Aprendizado
            </button>
          </div>
        </div>

        {activeTab === 'courses' && (
          <>
            {/* Filters */}
            <div className="mb-12">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-4">Categoria</h3>
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        selectedCategory === category
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Nível</h3>
                <div className="flex flex-wrap gap-3">
                  {levels.map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        selectedLevel === level
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <Card 
                  key={course.id} 
                  className="bg-slate-800 border border-slate-700 hover:border-green-500/50 transition-all duration-300 overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedCourse(course)}
                >
                  <div className="h-48 bg-gradient-to-br from-green-600/20 to-blue-600/20 relative">
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge variant="outline" className={getCategoryColor(course.category)}>
                        {course.category}
                      </Badge>
                      {course.certification && (
                        <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                          <Award className="h-3 w-3 mr-1" />
                          Certificado
                        </Badge>
                      )}
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <div className="flex items-center text-yellow-400">
                        <Star className="h-4 w-4 fill-current mr-1" />
                        <span className="text-sm font-medium">{course.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-slate-400 mb-4 text-sm leading-relaxed">
                      {course.description}
                    </p>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Nível:</span>
                        <span className={`font-medium ${getLevelColor(course.level)}`}>
                          {course.level}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Duração:</span>
                        <span className="text-white">{course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Módulos:</span>
                        <span className="text-white">{course.modules}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Alunos:</span>
                        <span className="text-white">{course.students.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-green-400">
                          R$ {course.price}
                        </span>
                        <span className="text-slate-500 text-sm ml-1">à vista</span>
                      </div>
                      <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium">
                        Ver detalhes
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {activeTab === 'paths' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {learningPaths.map((path) => (
              <Card key={path.id} className="p-8 bg-slate-800 border border-slate-700 hover:border-green-500/50 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="p-4 bg-green-500/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{path.name}</h3>
                  <p className="text-slate-400">{path.description}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Duração total:</span>
                    <span className="text-white font-medium">{path.totalDuration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Nível:</span>
                    <span className="text-green-400 font-medium">{path.level}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Conclusão:</span>
                    <span className="text-white font-medium">{path.completionRate}%</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${path.completionRate}%` }}
                    ></div>
                  </div>
                </div>

                <div className="text-center">
                  <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 mb-4">
                    <Award className="h-4 w-4 mr-2" />
                    {path.badge}
                  </Badge>
                  <div>
                    <button className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300">
                      Iniciar Trilha
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">50+</div>
            <div className="text-slate-400">Cursos Disponíveis</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">15K+</div>
            <div className="text-slate-400">Alunos Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">95%</div>
            <div className="text-slate-400">Taxa de Satisfação</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">12</div>
            <div className="text-slate-400">Trilhas de Carreira</div>
          </div>
        </div>

        {/* Course Detail Modal */}
        {selectedCourse && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setSelectedCourse(null)}>
            <Card className="max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{selectedCourse.title}</h3>
                    <p className="text-lg text-slate-300 mb-4">{selectedCourse.description}</p>
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className={getCategoryColor(selectedCourse.category)}>
                        {selectedCourse.category}
                      </Badge>
                      <span className={`text-sm font-medium ${getLevelColor(selectedCourse.level)}`}>
                        {selectedCourse.level}
                      </span>
                      {selectedCourse.certification && (
                        <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                          <Award className="h-3 w-3 mr-1" />
                          Certificado
                        </Badge>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCourse(null)}
                    className="text-slate-400 hover:text-white transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <h5 className="text-xl font-semibold text-white mb-4">O que você vai aprender</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {selectedCourse.skills.map((skill, index) => (
                        <div key={index} className="flex items-center text-slate-300">
                          <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                          {skill}
                        </div>
                      ))}
                    </div>

                    <h5 className="text-xl font-semibold text-white mb-4">Pré-requisitos</h5>
                    {selectedCourse.prerequisites.length > 0 ? (
                      <ul className="space-y-2 mb-6">
                        {selectedCourse.prerequisites.map((prereq, index) => (
                          <li key={index} className="flex items-center text-slate-300">
                            <Clock className="h-4 w-4 text-yellow-400 mr-3" />
                            {prereq}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-400 mb-6">Nenhum pré-requisito necessário</p>
                    )}
                  </div>

                  <div>
                    <Card className="p-6 bg-slate-800 border border-slate-700 mb-6">
                      <div className="text-center mb-4">
                        <div className="text-3xl font-bold text-green-400 mb-1">
                          R$ {selectedCourse.price}
                        </div>
                        <div className="text-slate-400 text-sm">ou 12x sem juros</div>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Duração:</span>
                          <span className="text-white">{selectedCourse.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Módulos:</span>
                          <span className="text-white">{selectedCourse.modules}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Alunos:</span>
                          <span className="text-white">{selectedCourse.students.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Avaliação:</span>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 fill-current text-yellow-400 mr-1" />
                            <span className="text-white">{selectedCourse.rating}</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Instrutor:</span>
                          <span className="text-white">{selectedCourse.instructor}</span>
                        </div>
                      </div>

                      <button className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300 mb-3">
                        Matricular-se
                      </button>
                      
                      <button className="w-full px-6 py-3 border border-green-600 text-green-400 hover:bg-green-600/10 font-semibold rounded-lg transition-all duration-300">
                        Teste Grátis
                      </button>
                    </Card>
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
