"use client";

import Link from "next/link";
import { useState } from "react";
import { Shield, Menu, X, Phone, Search } from "lucide-react";

export function HeaderSimple() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-green-400" />
            <span className="text-xl font-bold text-white">
              CyberSec<span className="text-green-400">Pro</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#inicio" className="text-slate-300 hover:text-white transition-colors">
              Início
            </Link>
            <Link href="#servicos" className="text-slate-300 hover:text-white transition-colors">
              Serviços
            </Link>
            <Link href="/quote" className="text-slate-300 hover:text-white transition-colors">
              Orçamento
            </Link>
            <Link href="/news" className="text-slate-300 hover:text-white transition-colors">
              Notícias
            </Link>
            <Link href="/normas" className="text-slate-300 hover:text-white transition-colors">
              Normas
            </Link>
            <Link href="/consulta-conformidade" className="text-slate-300 hover:text-white transition-colors">
              Conformidade
            </Link>
            <Link href="/recursos" className="text-slate-300 hover:text-white transition-colors">
              Recursos
            </Link>
            <Link href="#sobre" className="text-slate-300 hover:text-white transition-colors">
              Sobre
            </Link>
            <Link href="#contato" className="text-slate-300 hover:text-white transition-colors">
              Contato
            </Link>
            <Link href="/dashboard" className="text-green-400 hover:text-green-300 font-semibold transition-colors">
              Dashboard
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/quote"
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
            >
              <Search className="h-4 w-4" />
              <span className="font-medium">Orçamento</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
            >
              <Shield className="h-4 w-4" />
              <span className="font-medium">Testes</span>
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
              <Link 
                href="#inicio" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>
              <Link 
                href="#servicos" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Serviços
              </Link>
              <Link 
                href="/quote" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Orçamento
              </Link>
              <Link 
                href="/news" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Notícias
              </Link>
              <Link 
                href="/normas" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Normas
              </Link>
              <Link 
                href="/consulta-conformidade" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Conformidade
              </Link>
              <Link 
                href="/recursos" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Recursos
              </Link>
              <Link 
                href="#sobre" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
              <Link 
                href="#contato" 
                className="block text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </Link>
              <Link 
                href="/dashboard" 
                className="block text-green-400 hover:text-green-300 font-semibold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors w-fit"
                onClick={() => setIsMenuOpen(false)}
              >
                <Shield className="h-4 w-4" />
                <span className="text-sm font-medium">Iniciar Testes</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
