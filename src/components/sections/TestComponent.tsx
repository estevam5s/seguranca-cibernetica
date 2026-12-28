"use client";

import { Shield, CheckCircle, ArrowRight } from "lucide-react";

export function TestComponent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          <span className="text-white">Teste de</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
            Componentes
          </span>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <Shield className="h-12 w-12 text-green-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Ícones Funcionando</h3>
            <p className="text-slate-300">Os ícones Lucide estão carregando corretamente.</p>
          </div>
          
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <CheckCircle className="h-12 w-12 text-blue-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">CSS Aplicado</h3>
            <p className="text-slate-300">Tailwind CSS está funcionando perfeitamente.</p>
          </div>
          
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <ArrowRight className="h-12 w-12 text-cyan-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Interatividade</h3>
            <p className="text-slate-300">Componentes React estão renderizando.</p>
          </div>
        </div>
        
        <div className="text-center">
          <button 
            onClick={() => alert('Componentes funcionando!')}
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Testar Interatividade
          </button>
        </div>
      </div>
    </div>
  );
}
