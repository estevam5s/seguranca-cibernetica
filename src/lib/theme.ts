// Configurações de tema e cores para o CyberSec Pro
export const theme = {
  colors: {
    primary: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399', // green-400 (cor principal)
      500: '#10b981',
      600: '#059669', // green-600
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
    },
    dark: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a', // slate-900
      950: '#020617', // slate-950
    },
    cyber: {
      matrix: '#00ff41',
      neon: '#00ffff',
      warning: '#ff6b35',
      danger: '#ff3838',
      success: '#00ff88',
    }
  },
  gradients: {
    primary: 'from-green-600 to-blue-600',
    cyber: 'from-green-400 via-cyan-400 to-blue-500',
    dark: 'from-slate-900 to-slate-950',
    glow: 'from-green-500/20 to-transparent',
  },
  animations: {
    glow: 'animate-pulse',
    matrix: 'animate-bounce',
    cyber: 'animate-ping',
  },
  typography: {
    fontFamily: {
      mono: ['JetBrains Mono', 'Monaco', 'Consolas', 'monospace'],
      sans: ['Inter', 'system-ui', 'sans-serif'],
      display: ['Space Grotesk', 'Inter', 'sans-serif'],
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
      '8xl': '6rem',
      '9xl': '8rem',
    }
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  spacing: {
    section: '6rem', // py-24
    container: '1.5rem', // px-6
    card: '1.5rem', // p-6
  }
};

// Configurações específicas para cybersegurança
export const cybersecConfig = {
  // Níveis de severidade
  severity: {
    baixa: {
      color: 'green',
      bg: 'bg-green-500/20',
      text: 'text-green-400',
      border: 'border-green-500/30',
      icon: '🟢',
    },
    media: {
      color: 'yellow',
      bg: 'bg-yellow-500/20',
      text: 'text-yellow-400',
      border: 'border-yellow-500/30',
      icon: '🟡',
    },
    alta: {
      color: 'orange',
      bg: 'bg-orange-500/20',
      text: 'text-orange-400',
      border: 'border-orange-500/30',
      icon: '🟠',
    },
    critica: {
      color: 'red',
      bg: 'bg-red-500/20',
      text: 'text-red-400',
      border: 'border-red-500/30',
      icon: '🔴',
    },
  },
  
  // Categorias de conteúdo
  categories: {
    vulnerabilidades: {
      color: 'red',
      icon: '🚨',
      description: 'Falhas de segurança e CVEs'
    },
    malware: {
      color: 'purple',
      icon: '🦠',
      description: 'Análise de malware e ameaças'
    },
    compliance: {
      color: 'blue',
      icon: '📋',
      description: 'Normas e regulamentações'
    },
    education: {
      color: 'green',
      icon: '🎓',
      description: 'Treinamento e educação'
    },
    incident: {
      color: 'orange',
      icon: '🚨',
      description: 'Resposta a incidentes'
    },
    threat: {
      color: 'red',
      icon: '⚠️',
      description: 'Inteligência de ameaças'
    }
  },

  // Tipos de ataque
  attackTypes: {
    phishing: { name: 'Phishing', frequency: 76, trend: 'up' },
    ransomware: { name: 'Ransomware', frequency: 89, trend: 'up' },
    malware: { name: 'Malware', frequency: 65, trend: 'stable' },
    ddos: { name: 'DDoS', frequency: 43, trend: 'down' },
    apt: { name: 'APT', frequency: 28, trend: 'up' },
    insider: { name: 'Insider Threat', frequency: 35, trend: 'stable' },
    social: { name: 'Engenharia Social', frequency: 58, trend: 'up' },
    zero_day: { name: 'Zero-day', frequency: 12, trend: 'up' }
  },

  // Regiões para estatísticas
  regions: {
    america_norte: { name: 'América do Norte', incidents: 12540, trend: 'up' },
    america_sul: { name: 'América do Sul', incidents: 8930, trend: 'stable' },
    europa: { name: 'Europa', incidents: 15670, trend: 'down' },
    asia: { name: 'Ásia', incidents: 18450, trend: 'up' },
    oceania: { name: 'Oceania', incidents: 2340, trend: 'stable' },
    africa: { name: 'África', incidents: 5890, trend: 'up' }
  }
};

// Utilitários de tema
export const utils = {
  getSeverityClass: (severity: keyof typeof cybersecConfig.severity) => {
    return cybersecConfig.severity[severity];
  },

  getCategoryClass: (category: keyof typeof cybersecConfig.categories) => {
    return cybersecConfig.categories[category];
  },

  formatNumber: (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  },

  getRandomColor: () => {
    const colors = ['green', 'blue', 'purple', 'orange', 'red', 'yellow'];
    return colors[Math.floor(Math.random() * colors.length)];
  },

  generateId: () => {
    return Math.random().toString(36).substr(2, 9);
  }
};

export default theme;
