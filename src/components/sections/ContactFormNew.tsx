'use client';

import React from 'react';
import { ContactForm as AdvancedContactForm } from '@/components/ui/advanced-forms';
import { useNotify } from '@/components/ui/notification-system';

interface CustomFormData {
  [key: string]: string | boolean;
}

export default function ContactForm() {
  const notify = useNotify();

  const handleSubmit = async (data: CustomFormData) => {
    try {
      // Simular envio
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      notify.success('Mensagem enviada com sucesso!', {
        title: 'Sucesso',
        duration: 5000
      });
      
      console.log('Dados do formulário:', data);
    } catch {
      notify.error('Erro ao enviar mensagem. Tente novamente.', {
        title: 'Erro',
        duration: 5000
      });
    }
  };

  return (
    <section className="py-16 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Entre em Contato
            </h2>
            <p className="text-xl text-gray-300">
              Pronto para elevar a segurança da sua empresa? 
              Fale conosco e descubra como podemos ajudar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Informações de contato */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-green-400 mb-6">
                Fale Conosco
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 text-green-400 mt-1">
                    📧
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">E-mail</h4>
                    <p className="text-gray-300">contato@cybersecpro.com</p>
                    <p className="text-gray-300">suporte@cybersecpro.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 text-green-400 mt-1">
                    📞
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Telefone</h4>
                    <p className="text-gray-300">+55 (11) 99999-9999</p>
                    <p className="text-gray-300">+55 (11) 3333-3333</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 text-green-400 mt-1">
                    📍
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Endereço</h4>
                    <p className="text-gray-300">
                      Av. Paulista, 1000 - Sala 1001<br />
                      São Paulo, SP - CEP 01310-100
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 text-green-400 mt-1">
                    🕒
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Horário</h4>
                    <p className="text-gray-300">
                      Segunda a Sexta: 9h às 18h<br />
                      Suporte 24/7 para emergências
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h4 className="font-semibold text-white mb-4">Siga-nos</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-green-400 hover:text-green-300 transition-colors">
                    LinkedIn
                  </a>
                  <a href="#" className="text-green-400 hover:text-green-300 transition-colors">
                    Twitter
                  </a>
                  <a href="#" className="text-green-400 hover:text-green-300 transition-colors">
                    YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* Formulário */}
            <div>
              <AdvancedContactForm 
                onSubmit={handleSubmit}
                className="border-green-500/20 bg-gray-800/50"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
