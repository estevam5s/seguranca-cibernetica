"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { X, Shield, AlertTriangle, CheckCircle, Clock, Zap, Star, Trophy, Crown } from "lucide-react";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-slate-800 text-slate-300 hover:bg-slate-700",
        secondary: "border-transparent bg-slate-700 text-slate-200 hover:bg-slate-600",
        destructive: "border-transparent bg-red-900/80 text-red-300 hover:bg-red-900",
        outline: "border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-slate-300",
        success: "border-transparent bg-green-900/80 text-green-300 hover:bg-green-900",
        warning: "border-transparent bg-yellow-900/80 text-yellow-300 hover:bg-yellow-900",
        info: "border-transparent bg-blue-900/80 text-blue-300 hover:bg-blue-900",
        cyber: "border-green-500/30 bg-green-900/20 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]",
        premium: "border-purple-500/30 bg-gradient-to-r from-purple-900/30 to-pink-900/30 text-purple-300 shadow-[0_0_10px_rgba(147,51,234,0.2)]",
        glow: "border-cyan-500/30 bg-cyan-900/20 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)] hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]",
        gold: "border-yellow-500/30 bg-gradient-to-r from-yellow-900/30 to-orange-900/30 text-yellow-300 shadow-[0_0_10px_rgba(234,179,8,0.2)]",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        default: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
        xl: "px-4 py-1.5 text-base",
      },
      animation: {
        none: "",
        pulse: "animate-pulse",
        bounce: "animate-bounce",
        ping: "animate-ping",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      animation: "none",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
  removable?: boolean;
  onRemove?: () => void;
  dot?: boolean;
  count?: number;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, animation, icon, removable, onRemove, dot, count, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant, size, animation }), className)}
        {...props}
      >
        {/* Dot indicator */}
        {dot && (
          <div className="w-2 h-2 rounded-full bg-current mr-1.5 animate-pulse" />
        )}
        
        {/* Icon */}
        {icon && !dot && (
          <span className="mr-1 flex items-center">
            {icon}
          </span>
        )}
        
        {/* Content */}
        <span className="flex items-center gap-1">
          {children}
          {count !== undefined && count > 0 && (
            <span className="ml-1 bg-current text-xs rounded-full px-1 py-0.5 text-slate-900 font-bold min-w-[16px] text-center">
              {count > 99 ? "99+" : count}
            </span>
          )}
        </span>
        
        {/* Remove button */}
        {removable && (
          <button
            type="button"
            onClick={onRemove}
            className="ml-1 flex items-center justify-center w-4 h-4 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
    );
  }
);

Badge.displayName = "Badge";

// Specialized badge components
export const StatusBadge = React.forwardRef<
  HTMLDivElement,
  {
    status: "online" | "offline" | "busy" | "away" | "maintenance";
    showText?: boolean;
    className?: string;
  }
>(({ status, showText = true, className, ...props }, ref) => {
  const statusConfig = {
    online: {
      variant: "success" as const,
      icon: <div className="w-2 h-2 rounded-full bg-green-400" />,
      text: "Online",
      animation: "pulse" as const,
    },
    offline: {
      variant: "default" as const,
      icon: <div className="w-2 h-2 rounded-full bg-slate-400" />,
      text: "Offline",
      animation: "none" as const,
    },
    busy: {
      variant: "destructive" as const,
      icon: <div className="w-2 h-2 rounded-full bg-red-400" />,
      text: "Ocupado",
      animation: "none" as const,
    },
    away: {
      variant: "warning" as const,
      icon: <div className="w-2 h-2 rounded-full bg-yellow-400" />,
      text: "Ausente",
      animation: "none" as const,
    },
    maintenance: {
      variant: "info" as const,
      icon: <div className="w-2 h-2 rounded-full bg-blue-400" />,
      text: "Manutenção",
      animation: "pulse" as const,
    },
  }[status];

  return (
    <Badge
      ref={ref}
      variant={statusConfig.variant}
      animation={statusConfig.animation}
      icon={statusConfig.icon}
      className={className}
      {...props}
    >
      {showText && statusConfig.text}
    </Badge>
  );
});

export const SecurityBadge = React.forwardRef<
  HTMLDivElement,
  {
    level: "low" | "medium" | "high" | "critical";
    showIcon?: boolean;
    className?: string;
  }
>(({ level, showIcon = true, className, ...props }, ref) => {
  const levelConfig = {
    low: {
      variant: "success" as const,
      icon: <Shield className="w-3 h-3" />,
      text: "Baixo",
    },
    medium: {
      variant: "warning" as const,
      icon: <AlertTriangle className="w-3 h-3" />,
      text: "Médio",
    },
    high: {
      variant: "destructive" as const,
      icon: <AlertTriangle className="w-3 h-3" />,
      text: "Alto",
    },
    critical: {
      variant: "destructive" as const,
      icon: <AlertTriangle className="w-3 h-3" />,
      text: "Crítico",
      animation: "pulse" as const,
    },
  }[level];

  return (
    <Badge
      ref={ref}
      variant={levelConfig.variant}
      animation={levelConfig.animation}
      icon={showIcon ? levelConfig.icon : undefined}
      className={className}
      {...props}
    >
      {levelConfig.text}
    </Badge>
  );
});

export const ProgressBadge = React.forwardRef<
  HTMLDivElement,
  {
    status: "pending" | "processing" | "completed" | "failed";
    showIcon?: boolean;
    className?: string;
  }
>(({ status, showIcon = true, className, ...props }, ref) => {
  const statusConfig = {
    pending: {
      variant: "outline" as const,
      icon: <Clock className="w-3 h-3" />,
      text: "Pendente",
    },
    processing: {
      variant: "info" as const,
      icon: <Zap className="w-3 h-3" />,
      text: "Processando",
      animation: "pulse" as const,
    },
    completed: {
      variant: "success" as const,
      icon: <CheckCircle className="w-3 h-3" />,
      text: "Concluído",
    },
    failed: {
      variant: "destructive" as const,
      icon: <AlertTriangle className="w-3 h-3" />,
      text: "Falhou",
    },
  }[status];

  return (
    <Badge
      ref={ref}
      variant={statusConfig.variant}
      animation={statusConfig.animation}
      icon={showIcon ? statusConfig.icon : undefined}
      className={className}
      {...props}
    >
      {statusConfig.text}
    </Badge>
  );
});

export const PremiumBadge = React.forwardRef<
  HTMLDivElement,
  {
    tier: "standard" | "premium" | "enterprise" | "ultimate";
    showIcon?: boolean;
    className?: string;
  }
>(({ tier, showIcon = true, className, ...props }, ref) => {
  const tierConfig = {
    standard: {
      variant: "default" as const,
      icon: <Star className="w-3 h-3" />,
      text: "Standard",
    },
    premium: {
      variant: "premium" as const,
      icon: <Trophy className="w-3 h-3" />,
      text: "Premium",
    },
    enterprise: {
      variant: "cyber" as const,
      icon: <Shield className="w-3 h-3" />,
      text: "Enterprise",
    },
    ultimate: {
      variant: "gold" as const,
      icon: <Crown className="w-3 h-3" />,
      text: "Ultimate",
    },
  }[tier];

  return (
    <Badge
      ref={ref}
      variant={tierConfig.variant}
      icon={showIcon ? tierConfig.icon : undefined}
      className={className}
      {...props}
    >
      {tierConfig.text}
    </Badge>
  );
});

export const NotificationBadge = React.forwardRef<
  HTMLDivElement,
  {
    count: number;
    max?: number;
    showZero?: boolean;
    className?: string;
  }
>(({ count, max = 99, showZero = false, className, ...props }, ref) => {
  if (count === 0 && !showZero) return null;

  return (
    <Badge
      ref={ref}
      variant="destructive"
      size="sm"
      className={cn("absolute -top-1 -right-1 h-5 min-w-[20px] px-1", className)}
      {...props}
    >
      {count > max ? `${max}+` : count}
    </Badge>
  );
});

StatusBadge.displayName = "StatusBadge";
SecurityBadge.displayName = "SecurityBadge";
ProgressBadge.displayName = "ProgressBadge";
PremiumBadge.displayName = "PremiumBadge";
NotificationBadge.displayName = "NotificationBadge";

export { Badge, badgeVariants };
