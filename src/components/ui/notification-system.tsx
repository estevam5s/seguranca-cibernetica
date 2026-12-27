'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export type NotificationPosition = 
  | 'top-left' 
  | 'top-right' 
  | 'bottom-left' 
  | 'bottom-right' 
  | 'top-center' 
  | 'bottom-center';

export interface NotificationConfig {
  title?: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info' | 'cyber';
  duration?: number;
  position?: NotificationPosition;
  persistent?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface NotificationItemProps extends NotificationConfig {
  id: string;
  onRemove: (id: string) => void;
}

export interface NotificationContextType {
  notifications: NotificationItemProps[];
  addNotification: (config: NotificationConfig) => string;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = React.createContext<NotificationContextType | undefined>(undefined);

export function useNotifications() {
  const context = React.useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

function NotificationItem({ 
  id, 
  title, 
  message, 
  type = 'info', 
  persistent = false,
  action,
  onRemove 
}: NotificationItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Entrada animada
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => onRemove(id), 300);
  };

  const typeStyles = {
    success: 'bg-green-900/90 border-green-500 text-green-100',
    error: 'bg-red-900/90 border-red-500 text-red-100',
    warning: 'bg-yellow-900/90 border-yellow-500 text-yellow-100',
    info: 'bg-blue-900/90 border-blue-500 text-blue-100',
    cyber: 'bg-gray-900/90 border-green-500 text-green-100 shadow-lg shadow-green-500/20'
  };

  const iconMap = {
    success: '✓',
    error: '✗',
    warning: '⚠',
    info: 'ℹ',
    cyber: '⚡'
  };

  return (
    <div
      className={cn(
        'pointer-events-auto w-full max-w-sm rounded-lg border backdrop-blur-sm',
        'transition-all duration-300 ease-out transform',
        typeStyles[type],
        isVisible && !isLeaving 
          ? 'translate-x-0 opacity-100 scale-100' 
          : 'translate-x-full opacity-0 scale-95'
      )}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <span className="text-lg">{iconMap[type]}</span>
          </div>
          <div className="ml-3 w-0 flex-1">
            {title && (
              <p className="text-sm font-medium">
                {title}
              </p>
            )}
            <p className={cn(
              'text-sm',
              title ? 'mt-1 text-opacity-90' : ''
            )}>
              {message}
            </p>
            {action && (
              <div className="mt-3">
                <button
                  onClick={action.onClick}
                  className={cn(
                    'text-sm font-medium underline hover:no-underline',
                    'transition-colors duration-200'
                  )}
                >
                  {action.label}
                </button>
              </div>
            )}
          </div>
          {!persistent && (
            <div className="ml-4 flex-shrink-0 flex">
              <button
                onClick={handleClose}
                className={cn(
                  'rounded-md inline-flex hover:opacity-70',
                  'transition-opacity duration-200'
                )}
              >
                <span className="sr-only">Fechar</span>
                <span className="text-lg">×</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface NotificationContainerProps {
  position: NotificationPosition;
  notifications: NotificationItemProps[];
}

function NotificationContainer({ position, notifications }: NotificationContainerProps) {
  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'top-center': 'top-4 left-1/2 transform -translate-x-1/2',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-center': 'bottom-4 left-1/2 transform -translate-x-1/2'
  };

  if (notifications.length === 0) return null;

  return (
    <div
      className={cn(
        'fixed z-50 pointer-events-none',
        positionClasses[position]
      )}
    >
      <div className="space-y-3">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            {...notification}
          />
        ))}
      </div>
    </div>
  );
}

interface NotificationProviderProps {
  children: React.ReactNode;
  defaultPosition?: NotificationPosition;
  maxNotifications?: number;
}

export function NotificationProvider({ 
  children, 
  defaultPosition = 'top-right',
  maxNotifications = 5
}: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<NotificationItemProps[]>([]);

  const addNotification = (config: NotificationConfig): string => {
    const id = Math.random().toString(36).substr(2, 9);
    const notification: NotificationItemProps = {
      ...config,
      id,
      position: config.position || defaultPosition,
      onRemove: removeNotification
    };

    setNotifications(prev => {
      const newNotifications = [notification, ...prev];
      return newNotifications.slice(0, maxNotifications);
    });

    // Auto remove se não for persistente
    if (!config.persistent) {
      const duration = config.duration || 5000;
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }

    return id;
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Agrupa notificações por posição
  const notificationsByPosition = notifications.reduce((acc, notification) => {
    const position = notification.position || defaultPosition;
    if (!acc[position]) {
      acc[position] = [];
    }
    acc[position].push(notification);
    return acc;
  }, {} as Record<NotificationPosition, NotificationItemProps[]>);

  const contextValue: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    clearAll
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
      {Object.entries(notificationsByPosition).map(([position, positionNotifications]) => (
        <NotificationContainer
          key={position}
          position={position as NotificationPosition}
          notifications={positionNotifications}
        />
      ))}
    </NotificationContext.Provider>
  );
}

// Hook para facilitar o uso
export function useNotify() {
  const { addNotification } = useNotifications();

  return {
    success: (message: string, options?: Partial<NotificationConfig>) =>
      addNotification({ ...options, message, type: 'success' }),
    
    error: (message: string, options?: Partial<NotificationConfig>) =>
      addNotification({ ...options, message, type: 'error' }),
    
    warning: (message: string, options?: Partial<NotificationConfig>) =>
      addNotification({ ...options, message, type: 'warning' }),
    
    info: (message: string, options?: Partial<NotificationConfig>) =>
      addNotification({ ...options, message, type: 'info' }),
    
    cyber: (message: string, options?: Partial<NotificationConfig>) =>
      addNotification({ ...options, message, type: 'cyber' }),
    
    custom: (config: NotificationConfig) => addNotification(config)
  };
}
