'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'radio';
  placeholder?: string;
  required?: boolean;
  options?: string[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    custom?: (value: string) => string | null;
  };
}

interface CustomFormData {
  [key: string]: string | boolean;
}

interface FormErrors {
  [key: string]: string;
}

interface AdvancedFormProps {
  fields: FormField[];
  onSubmit: (data: CustomFormData) => void;
  submitLabel?: string;
  loading?: boolean;
  className?: string;
  theme?: 'cyber' | 'professional' | 'dark';
}

export function AdvancedForm({ 
  fields, 
  onSubmit, 
  submitLabel = 'Enviar',
  loading = false,
  className,
  theme = 'cyber'
}: AdvancedFormProps) {
  const [formData, setFormData] = useState<CustomFormData>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (field: FormField, value: string | boolean): string | null => {
    if (field.required && (!value || value === '')) {
      return `${field.label} é obrigatório`;
    }

    if (typeof value === 'string' && value) {
      if (field.validation?.minLength && value.length < field.validation.minLength) {
        return `${field.label} deve ter pelo menos ${field.validation.minLength} caracteres`;
      }

      if (field.validation?.maxLength && value.length > field.validation.maxLength) {
        return `${field.label} deve ter no máximo ${field.validation.maxLength} caracteres`;
      }

      if (field.validation?.pattern && !field.validation.pattern.test(value)) {
        return `${field.label} não está em um formato válido`;
      }

      if (field.validation?.custom) {
        return field.validation.custom(value);
      }
    }

    return null;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    fields.forEach(field => {
      const value = formData[field.name];
      const error = validateField(field, value);
      if (error) {
        newErrors[field.name] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (name: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validação em tempo real se o campo já foi tocado
    if (touched[name]) {
      const field = fields.find(f => f.name === name);
      if (field) {
        const error = validateField(field, value);
        setErrors(prev => ({ ...prev, [name]: error || '' }));
      }
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const field = fields.find(f => f.name === name);
    if (field) {
      const value = formData[name];
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [name]: error || '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Marcar todos os campos como tocados
    const allTouched = fields.reduce((acc, field) => {
      acc[field.name] = true;
      return acc;
    }, {} as Record<string, boolean>);
    setTouched(allTouched);

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const themeStyles = {
    cyber: {
      container: 'bg-gray-900/50 border-green-500/30 backdrop-blur-sm',
      input: 'bg-gray-800/50 border-green-500/30 text-green-100 focus:border-green-400 focus:ring-green-400/20',
      label: 'text-green-300',
      button: 'bg-green-600 hover:bg-green-500 border-green-400 text-white',
      error: 'text-red-400'
    },
    professional: {
      container: 'bg-white border-gray-200 shadow-lg',
      input: 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500/20',
      label: 'text-gray-700',
      button: 'bg-blue-600 hover:bg-blue-700 border-blue-600 text-white',
      error: 'text-red-600'
    },
    dark: {
      container: 'bg-gray-800 border-gray-600',
      input: 'bg-gray-700 border-gray-600 text-gray-100 focus:border-blue-400 focus:ring-blue-400/20',
      label: 'text-gray-300',
      button: 'bg-blue-600 hover:bg-blue-500 border-blue-500 text-white',
      error: 'text-red-400'
    }
  };

  const currentTheme = themeStyles[theme];

  const renderField = (field: FormField) => {
    const value = formData[field.name] || '';
    const error = errors[field.name];
    const hasError = error && touched[field.name];

    const baseInputClasses = cn(
      'w-full px-3 py-2 border rounded-md transition-all duration-200',
      'focus:outline-none focus:ring-2',
      currentTheme.input,
      hasError && 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
    );

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            key={field.name}
            name={field.name}
            placeholder={field.placeholder}
            value={value as string}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            onBlur={() => handleBlur(field.name)}
            className={cn(baseInputClasses, 'min-h-[100px] resize-vertical')}
            rows={4}
          />
        );

      case 'select':
        return (
          <select
            key={field.name}
            name={field.name}
            value={value as string}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            onBlur={() => handleBlur(field.name)}
            className={baseInputClasses}
          >
            <option value="">Selecione uma opção</option>
            {field.options?.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <label key={field.name} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              name={field.name}
              checked={value as boolean}
              onChange={(e) => handleInputChange(field.name, e.target.checked)}
              className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
            />
            <span className={currentTheme.label}>{field.label}</span>
          </label>
        );

      case 'radio':
        return (
          <div key={field.name} className="space-y-2">
            {field.options?.map(option => (
              <label key={option} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name={field.name}
                  value={option}
                  checked={value === option}
                  onChange={(e) => handleInputChange(field.name, e.target.value)}
                  className="w-4 h-4 text-green-600 focus:ring-green-500"
                />
                <span className={currentTheme.label}>{option}</span>
              </label>
            ))}
          </div>
        );

      default:
        return (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            placeholder={field.placeholder}
            value={value as string}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            onBlur={() => handleBlur(field.name)}
            className={baseInputClasses}
          />
        );
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className={cn(
        'p-6 border rounded-lg',
        currentTheme.container,
        className
      )}
    >
      <div className="space-y-6">
        {fields.map(field => (
          <div key={field.name} className="space-y-2">
            {field.type !== 'checkbox' && (
              <label 
                htmlFor={field.name}
                className={cn(
                  'block text-sm font-medium',
                  currentTheme.label
                )}
              >
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
            )}
            
            {renderField(field)}
            
            {errors[field.name] && touched[field.name] && (
              <p className={cn('text-sm', currentTheme.error)}>
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={loading}
          className={cn(
            'w-full px-4 py-2 border font-semibold rounded-md',
            'transition-all duration-200 focus:outline-none focus:ring-2',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            currentTheme.button
          )}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              <span>Enviando...</span>
            </div>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
}

// Formulário de contato pré-configurado
export function ContactForm({ onSubmit, className }: { 
  onSubmit: (data: CustomFormData) => void;
  className?: string;
}) {
  const contactFields: FormField[] = [
    {
      name: 'name',
      label: 'Nome',
      type: 'text',
      placeholder: 'Seu nome completo',
      required: true,
      validation: {
        minLength: 2,
        maxLength: 100
      }
    },
    {
      name: 'email',
      label: 'E-mail',
      type: 'email',
      placeholder: 'seu@email.com',
      required: true,
      validation: {
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      }
    },
    {
      name: 'company',
      label: 'Empresa',
      type: 'text',
      placeholder: 'Nome da sua empresa'
    },
    {
      name: 'service',
      label: 'Serviço de Interesse',
      type: 'select',
      required: true,
      options: [
        'Auditoria de Segurança',
        'Penetration Test',
        'Consultoria em Cibersegurança',
        'Treinamento',
        'Análise de Vulnerabilidades',
        'Compliance e Certificações',
        'Outro'
      ]
    },
    {
      name: 'message',
      label: 'Mensagem',
      type: 'textarea',
      placeholder: 'Descreva suas necessidades ou dúvidas...',
      required: true,
      validation: {
        minLength: 10,
        maxLength: 1000
      }
    },
    {
      name: 'newsletter',
      label: 'Desejo receber newsletters sobre cibersegurança',
      type: 'checkbox'
    }
  ];

  return (
    <AdvancedForm
      fields={contactFields}
      onSubmit={onSubmit}
      submitLabel="Enviar Mensagem"
      theme="cyber"
      className={className}
    />
  );
}
