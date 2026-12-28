// Constantes para o site de cibersegurança
export const SITE_CONFIG = {
  name: 'CyberSec Pro',
  description: 'O maior site de segurança cibernética do mundo',
  version: '2.0.0',
  author: 'CyberSec Team',
  url: 'https://cybersecpro.com',
  email: 'contato@cybersecpro.com',
  social: {
    linkedin: 'https://linkedin.com/company/cybersecpro',
    twitter: 'https://twitter.com/cybersecpro',
    youtube: 'https://youtube.com/cybersecpro'
  }
} as const;

export const SECURITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
  EMERGENCY: 'emergency'
} as const;

export const THREAT_TYPES = {
  MALWARE: 'malware',
  PHISHING: 'phishing',
  RANSOMWARE: 'ransomware',
  DDoS: 'ddos',
  DATA_BREACH: 'data_breach',
  INSIDER_THREAT: 'insider_threat',
  ZERO_DAY: 'zero_day',
  SOCIAL_ENGINEERING: 'social_engineering'
} as const;

export const SERVICE_TYPES = {
  AUDIT: 'auditoria',
  PENTEST: 'pentest',
  CONSULTORIA: 'consultoria',
  TREINAMENTO: 'treinamento',
  VULNERABILIDADES: 'vulnerabilidades',
  COMPLIANCE: 'compliance',
  MONITORING: 'monitoring',
  INCIDENT_RESPONSE: 'incident_response'
} as const;

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
  CYBER: 'cyber'
} as const;

export const THEME_MODES = {
  DARK: 'dark',
  LIGHT: 'light',
  CYBER: 'cyber',
  MATRIX: 'matrix'
} as const;

export const ANIMATION_VARIANTS = {
  FADE_IN: 'fadeIn',
  SLIDE_UP: 'slideUp',
  SLIDE_DOWN: 'slideDown',
  SLIDE_LEFT: 'slideLeft',
  SLIDE_RIGHT: 'slideRight',
  ZOOM: 'zoom',
  ROTATE: 'rotate'
} as const;

export const LOADING_VARIANTS = {
  SPINNER: 'spinner',
  PULSE: 'pulse',
  CYBER: 'cyber',
  MATRIX: 'matrix',
  SCAN: 'scan',
  PROGRESS: 'progress'
} as const;

export const CARD_VARIANTS = {
  DEFAULT: 'default',
  CYBER: 'cyber',
  ALERT: 'alert',
  SUCCESS: 'success',
  WARNING: 'warning',
  PREMIUM: 'premium',
  GLASS: 'glass'
} as const;

export const BUTTON_VARIANTS = {
  DEFAULT: 'default',
  DESTRUCTIVE: 'destructive',
  OUTLINE: 'outline',
  SECONDARY: 'secondary',
  GHOST: 'ghost',
  LINK: 'link',
  CYBER: 'cyber',
  EMERGENCY: 'emergency',
  GLOW: 'glow'
} as const;

export const BADGE_VARIANTS = {
  DEFAULT: 'default',
  SECONDARY: 'secondary',
  DESTRUCTIVE: 'destructive',
  OUTLINE: 'outline',
  SUCCESS: 'success',
  WARNING: 'warning',
  INFO: 'info',
  CYBER: 'cyber',
  PREMIUM: 'premium'
} as const;

// Configurações de performance
export const PERFORMANCE_CONFIG = {
  DEBOUNCE_DELAY: 300,
  THROTTLE_DELAY: 100,
  ANIMATION_DURATION: 300,
  TOAST_DURATION: 5000,
  LOADING_TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  CACHE_TIMEOUT: 300000 // 5 minutos
} as const;

// Configurações de validação
export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^\+?[\d\s\-\(\)]{10,}$/,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 100,
  MESSAGE_MIN_LENGTH: 10,
  MESSAGE_MAX_LENGTH: 1000,
  COMPANY_MAX_LENGTH: 200
} as const;

// Configurações de API
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'https://api.cybersecpro.com',
  TIMEOUT: 10000,
  RETRY_DELAY: 1000,
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  SUPPORTED_FILE_TYPES: ['pdf', 'doc', 'docx', 'txt', 'jpg', 'png', 'gif']
} as const;

// Configurações de segurança
export const SECURITY_CONFIG = {
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutos
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutos
  PASSWORD_HISTORY: 5,
  MFA_ENABLED: true,
  ENCRYPTION_ALGORITHM: 'AES-256-GCM'
} as const;

// Configurações de monitoramento
export const MONITORING_CONFIG = {
  METRICS_INTERVAL: 30000, // 30 segundos
  HEARTBEAT_INTERVAL: 60000, // 1 minuto
  LOG_LEVEL: process.env.NODE_ENV === 'production' ? 'warn' : 'debug',
  ANALYTICS_ENABLED: true,
  ERROR_REPORTING_ENABLED: true
} as const;

// URLs de recursos externos
export const EXTERNAL_URLS = {
  DOCUMENTATION: 'https://docs.cybersecpro.com',
  SUPPORT: 'https://support.cybersecpro.com',
  BLOG: 'https://blog.cybersecpro.com',
  STATUS_PAGE: 'https://status.cybersecpro.com',
  COMMUNITY: 'https://community.cybersecpro.com'
} as const;

// Metadados para SEO
export const SEO_CONFIG = {
  DEFAULT_TITLE: 'CyberSec Pro - Segurança Cibernética Profissional',
  DEFAULT_DESCRIPTION: 'O maior site de segurança cibernética do mundo. Oferecemos auditorias, pentests, consultoria e treinamentos em cibersegurança.',
  DEFAULT_KEYWORDS: 'cibersegurança, pentest, auditoria, consultoria, treinamento, vulnerabilidades, compliance, cybersecurity',
  DEFAULT_IMAGE: '/images/og-image.jpg',
  TWITTER_HANDLE: '@cybersecpro'
} as const;

export type SecurityLevel = typeof SECURITY_LEVELS[keyof typeof SECURITY_LEVELS];
export type ThreatType = typeof THREAT_TYPES[keyof typeof THREAT_TYPES];
export type ServiceType = typeof SERVICE_TYPES[keyof typeof SERVICE_TYPES];
export type NotificationType = typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES];
export type ThemeMode = typeof THEME_MODES[keyof typeof THEME_MODES];
export type AnimationVariant = typeof ANIMATION_VARIANTS[keyof typeof ANIMATION_VARIANTS];
export type LoadingVariant = typeof LOADING_VARIANTS[keyof typeof LOADING_VARIANTS];
export type CardVariant = typeof CARD_VARIANTS[keyof typeof CARD_VARIANTS];
export type ButtonVariant = typeof BUTTON_VARIANTS[keyof typeof BUTTON_VARIANTS];
export type BadgeVariant = typeof BADGE_VARIANTS[keyof typeof BADGE_VARIANTS];
