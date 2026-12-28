"use client";

import Link from "next/link";
import { useState } from "react";
import { Shield, Menu, X, ChevronDown, Search, BookOpen, AlertTriangle, FileText, Users, Phone } from "lucide-react";
import { GlobalSearch } from "@/components/ui/global-search";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const services = [
    { name: 'Análise de Pentest', href: '/pentest-request', icon: Shield },
    { name: 'Relatórios de Segurança', href: '/report', icon: FileText },
    { name: 'Consultoria em Compliance', href: '/consulta-conformidade', icon: FileText },
    { name: 'Resposta a Incidentes', href: '/dashboard', icon: AlertTriangle },
    { name: 'Treinamento Corporativo', href: '/recursos', icon: Users }
  ];

  const resources = [
    { name: 'Base de Conhecimento', href: '/recursos', icon: BookOpen },
    { name: 'Normas e Regulamentações', href: '/normas', icon: AlertTriangle },
    { name: 'Centro de Compliance', href: '/consulta-conformidade', icon: FileText },
    { name: 'Notícias de Segurança', href: '/news', icon: Users },
    { name: 'Orçamento e Cotação', href: '/quote', icon: Shield }
  ];

  return (
    <>
      <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-green-500/20 z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                CyberSec Pro
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-white hover:text-green-400 transition-colors font-medium">
                Início
              </Link>
              
              {/* Services Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center text-white hover:text-green-400 transition-colors font-medium"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  Serviços
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                
                {isServicesOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-80 bg-slate-800/95 backdrop-blur-sm border border-green-500/20 rounded-lg shadow-xl"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Nossos Serviços</h3>
                      <div className="space-y-3">
                        {services.map((service) => (
                          <Link
                            key={service.name}
                            href={service.href}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 transition-colors group"
                          >
                            <service.icon className="h-5 w-5 text-green-400" />
                            <span className="text-white group-hover:text-green-400 transition-colors">
                              {service.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Resources Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center text-white hover:text-green-400 transition-colors font-medium"
                  onMouseEnter={() => setIsResourcesOpen(true)}
                  onMouseLeave={() => setIsResourcesOpen(false)}
                >
                  Recursos
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                
                {isResourcesOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-80 bg-slate-800/95 backdrop-blur-sm border border-green-500/20 rounded-lg shadow-xl"
                    onMouseEnter={() => setIsResourcesOpen(true)}
                    onMouseLeave={() => setIsResourcesOpen(false)}
                  >
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Centro de Recursos</h3>
                      <div className="space-y-3">
                        {resources.map((resource) => (
                          <Link
                            key={resource.name}
                            href={resource.href}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 transition-colors group"
                          >
                            <resource.icon className="h-5 w-5 text-green-400" />
                            <span className="text-white group-hover:text-green-400 transition-colors">
                              {resource.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/dashboard" className="text-white hover:text-green-400 transition-colors font-medium">
                Dashboard
              </Link>
              
              <Link href="/normas" className="text-white hover:text-green-400 transition-colors font-medium">
                Normas
              </Link>
              
              <Link href="/blog" className="text-white hover:text-green-400 transition-colors font-medium">
                Blog
              </Link>
              
              <Link href="/contato" className="text-white hover:text-green-400 transition-colors font-medium">
                Contato
              </Link>
            </div>

            {/* Search and CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-slate-400 hover:text-white transition-colors"
                title="Buscar"
              >
                <Search className="h-5 w-5" />
              </button>
              
              <Link
                href="#contact"
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                <Phone className="h-4 w-4" />
                <span>Emergência 24/7</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-slate-700">
              <div className="space-y-4 pt-4">
                <Link href="/" className="block text-white hover:text-green-400 transition-colors">
                  Início
                </Link>
                <div>
                  <div className="text-green-400 font-semibold mb-2">Serviços</div>
                  <div className="pl-4 space-y-2">
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="block text-white hover:text-green-400 transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-green-400 font-semibold mb-2">Recursos</div>
                  <div className="pl-4 space-y-2">
                    {resources.map((resource) => (
                      <Link
                        key={resource.name}
                        href={resource.href}
                        className="block text-white hover:text-green-400 transition-colors"
                      >
                        {resource.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link href="/dashboard" className="block text-white hover:text-green-400 transition-colors">
                  Dashboard
                </Link>
                <Link href="/normas" className="block text-white hover:text-green-400 transition-colors">
                  Normas
                </Link>
                <Link href="/blog" className="block text-white hover:text-green-400 transition-colors">
                  Blog
                </Link>
                <Link href="/contato" className="block text-white hover:text-green-400 transition-colors">
                  Contato
                </Link>
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="flex items-center space-x-2 text-white hover:text-green-400 transition-colors"
                >
                  <Search className="h-4 w-4" />
                  <span>Buscar</span>
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Global Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-start justify-center z-[60] pt-20">
          <div className="w-full max-w-4xl mx-4">
            <div className="bg-slate-900 border border-green-500/20 rounded-lg p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Busca Global</h3>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <GlobalSearch />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

