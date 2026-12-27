import Link from "next/link";
import { Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-green-500/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold cyber-text">CyberSec Pro</span>
            </Link>
            <p className="text-gray-400">
              O maior portal de cibersegurança do mundo. Protegendo empresas e profissionais 
              com análises especializadas, conteúdo atualizado e soluções inovadoras.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Serviços */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Serviços</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/pentest" className="text-gray-400 hover:text-green-400 transition-colors">
                  Análise de Pentest
                </Link>
              </li>
              <li>
                <Link href="/relatorios" className="text-gray-400 hover:text-green-400 transition-colors">
                  Relatórios de Segurança
                </Link>
              </li>
              <li>
                <Link href="/consultoria" className="text-gray-400 hover:text-green-400 transition-colors">
                  Consultoria Especializada
                </Link>
              </li>
              <li>
                <Link href="/auditoria" className="text-gray-400 hover:text-green-400 transition-colors">
                  Auditoria de Segurança
                </Link>
              </li>
              <li>
                <Link href="/treinamento" className="text-gray-400 hover:text-green-400 transition-colors">
                  Treinamentos
                </Link>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Recursos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-green-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/isos" className="text-gray-400 hover:text-green-400 transition-colors">
                  Normas ISO
                </Link>
              </li>
              <li>
                <Link href="/guias" className="text-gray-400 hover:text-green-400 transition-colors">
                  Guias de Segurança
                </Link>
              </li>
              <li>
                <Link href="/ferramentas" className="text-gray-400 hover:text-green-400 transition-colors">
                  Ferramentas
                </Link>
              </li>
              <li>
                <Link href="/webinars" className="text-gray-400 hover:text-green-400 transition-colors">
                  Webinars
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-green-400" />
                <span>contato@cybersecpro.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-green-400" />
                <span>+55 (11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-green-400" />
                <span>São Paulo, SP - Brasil</span>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="pt-4">
              <h4 className="text-white font-medium mb-2">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  className="flex-1 px-3 py-2 bg-slate-800 border border-green-500/20 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400"
                />
                <button className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-r-lg transition-colors">
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Linha divisória e Copyright */}
        <div className="border-t border-green-500/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 CyberSec Pro. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacidade" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Política de Privacidade
              </Link>
              <Link href="/termos" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Termos de Uso
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Política de Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
