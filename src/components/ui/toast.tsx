"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { X, CheckCircle, AlertCircle, AlertTriangle, Info, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "warning" | "info" | "cyber";

interface Toast {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
  clearAll: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const addToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).substring(2);
    const newToast = { ...toast, id };
    
    setToasts(prev => [...prev, newToast]);

    // Auto remove after duration (default 5 seconds)
    const duration = toast.duration ?? 5000;
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  const clearAll = useCallback(() => {
    setToasts([]);
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, clearAll }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

function ToastContainer() {
  const { toasts } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm w-full">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useToast();

  const getToastStyles = (type: ToastType) => {
    switch (type) {
      case "success":
        return {
          bg: "bg-green-950/90 border-green-500/30",
          icon: <CheckCircle className="w-5 h-5 text-green-400" />,
          accent: "border-l-green-500"
        };
      case "error":
        return {
          bg: "bg-red-950/90 border-red-500/30",
          icon: <AlertCircle className="w-5 h-5 text-red-400" />,
          accent: "border-l-red-500"
        };
      case "warning":
        return {
          bg: "bg-yellow-950/90 border-yellow-500/30",
          icon: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
          accent: "border-l-yellow-500"
        };
      case "info":
        return {
          bg: "bg-blue-950/90 border-blue-500/30",
          icon: <Info className="w-5 h-5 text-blue-400" />,
          accent: "border-l-blue-500"
        };
      case "cyber":
        return {
          bg: "bg-slate-950/90 border-green-500/30 shadow-[0_0_20px_rgba(34,197,94,0.3)]",
          icon: <Zap className="w-5 h-5 text-green-400" />,
          accent: "border-l-green-500"
        };
      default:
        return {
          bg: "bg-slate-950/90 border-slate-700",
          icon: <Info className="w-5 h-5 text-slate-400" />,
          accent: "border-l-slate-500"
        };
    }
  };

  const styles = getToastStyles(toast.type);

  return (
    <div
      className={cn(
        "relative flex items-start gap-3 p-4 rounded-lg border backdrop-blur-md border-l-4 transform transition-all duration-300 animate-slide-in-right",
        styles.bg,
        styles.accent
      )}
    >
      {/* Icon */}
      <div className="flex-shrink-0 mt-0.5">
        {styles.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-white mb-1">
          {toast.title}
        </h4>
        {toast.description && (
          <p className="text-xs text-slate-400 leading-relaxed">
            {toast.description}
          </p>
        )}
        {toast.action && (
          <button
            onClick={toast.action.onClick}
            className="mt-2 text-xs font-medium text-green-400 hover:text-green-300 transition-colors"
          >
            {toast.action.label}
          </button>
        )}
      </div>

      {/* Close button */}
      <button
        onClick={() => removeToast(toast.id)}
        className="flex-shrink-0 text-slate-400 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Progress bar for timed toasts */}
      {toast.duration && toast.duration > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-700 rounded-b-lg overflow-hidden">
          <div 
            className="h-full bg-current animate-progress"
            style={{ 
              animationDuration: `${toast.duration}ms`,
              color: toast.type === "success" ? "#10b981" : 
                     toast.type === "error" ? "#ef4444" :
                     toast.type === "warning" ? "#f59e0b" :
                     toast.type === "cyber" ? "#10b981" : "#6b7280"
            }}
          />
        </div>
      )}
    </div>
  );
}

// Hook para facilitar o uso
export function useToastHelpers() {
  const { addToast } = useToast();

  const success = useCallback((title: string, description?: string) => {
    addToast({ type: "success", title, description });
  }, [addToast]);

  const error = useCallback((title: string, description?: string) => {
    addToast({ type: "error", title, description });
  }, [addToast]);

  const warning = useCallback((title: string, description?: string) => {
    addToast({ type: "warning", title, description });
  }, [addToast]);

  const info = useCallback((title: string, description?: string) => {
    addToast({ type: "info", title, description });
  }, [addToast]);

  const cyber = useCallback((title: string, description?: string) => {
    addToast({ type: "cyber", title, description });
  }, [addToast]);

  return {
    success,
    error,
    warning,
    info,
    cyber
  };
}
