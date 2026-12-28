"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { Shield, AlertTriangle, TrendingUp, Award } from "lucide-react";

const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300",
  {
    variants: {
      variant: {
        default: "border-slate-700 bg-slate-900/80 backdrop-blur-sm",
        cyber: "border-green-500/30 bg-slate-900/90 backdrop-blur-sm shadow-[0_0_20px_rgba(34,197,94,0.1)] hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]",
        alert: "border-red-500/30 bg-red-950/20 backdrop-blur-sm shadow-[0_0_20px_rgba(239,68,68,0.1)] hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]",
        success: "border-green-500/30 bg-green-950/20 backdrop-blur-sm shadow-[0_0_20px_rgba(34,197,94,0.1)]",
        warning: "border-yellow-500/30 bg-yellow-950/20 backdrop-blur-sm shadow-[0_0_20px_rgba(234,179,8,0.1)]",
        premium: "border-purple-500/30 bg-purple-950/20 backdrop-blur-sm shadow-[0_0_20px_rgba(147,51,234,0.1)] relative overflow-hidden",
        glass: "border-white/10 bg-white/5 backdrop-blur-md shadow-xl",
      },
      size: {
        sm: "p-4",
        default: "p-6",
        lg: "p-8",
        xl: "p-10",
      },
      hover: {
        none: "",
        lift: "hover:-translate-y-2 hover:shadow-2xl",
        glow: "hover:shadow-[0_0_40px_rgba(34,197,94,0.3)]",
        scale: "hover:scale-105",
      },
      interactive: {
        true: "cursor-pointer transition-transform",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      hover: "none",
      interactive: false,
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  badge?: string;
  premium?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, size, hover, interactive, icon, title, description, badge, premium, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, size, hover, interactive }), className)}
        {...props}
      >
        {/* Premium overlay effect */}
        {premium && (
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-pink-600/10 pointer-events-none" />
        )}
        
        {/* Premium corner badge */}
        {premium && (
          <div className="absolute top-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-b-[40px] border-b-purple-600">
            <Award className="absolute -top-7 -right-7 w-4 h-4 text-white" />
          </div>
        )}
        
        {/* Badge */}
        {badge && (
          <div className="absolute top-4 right-4 px-2 py-1 bg-green-600 text-white text-xs rounded-full font-medium">
            {badge}
          </div>
        )}
        
        {/* Header with icon and title */}
        {(icon || title) && (
          <div className="flex items-start gap-4 mb-4">
            {icon && (
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-green-600/20 flex items-center justify-center text-green-400">
                {icon}
              </div>
            )}
            {title && (
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white mb-1 line-clamp-2">
                  {title}
                </h3>
                {description && (
                  <p className="text-slate-400 text-sm line-clamp-3">
                    {description}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
        
        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    );
  }
);

Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 pb-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, children, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-2xl font-semibold leading-none tracking-tight text-white", className)}
    {...props}
  >
    {children}
  </h3>
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-slate-400", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center pt-6", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// Specialized card components
export const StatCard = React.forwardRef<
  HTMLDivElement,
  {
    title: string;
    value: string | number;
    change?: string;
    icon?: React.ReactNode;
    trend?: "up" | "down" | "neutral";
    className?: string;
    onClick?: () => void;
  }
>(({ title, value, change, icon, trend = "neutral", className, onClick, ...props }, ref) => {
  const trendColor = {
    up: "text-green-400",
    down: "text-red-400",
    neutral: "text-slate-400",
  }[trend];

  return (
    <Card
      ref={ref}
      variant="cyber"
      hover="lift"
      className={cn("relative overflow-hidden", className)}
      onClick={onClick}
      {...props}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {change && (
            <p className={cn("text-sm flex items-center gap-1 mt-1", trendColor)}>
              {trend === "up" && <TrendingUp className="w-4 h-4" />}
              {trend === "down" && <TrendingUp className="w-4 h-4 rotate-180" />}
              {change}
            </p>
          )}
        </div>
        {icon && (
          <div className="text-green-400 opacity-80">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
});

export const SecurityCard = React.forwardRef<
  HTMLDivElement,
  {
    title: string;
    status: "secure" | "warning" | "critical";
    description?: string;
    lastCheck?: string;
    className?: string;
  }
>(({ title, status, description, lastCheck, className, ...props }, ref) => {
  const statusConfig = {
    secure: {
      variant: "success" as const,
      icon: <Shield className="w-5 h-5" />,
      color: "text-green-400",
      bg: "bg-green-600/20",
    },
    warning: {
      variant: "warning" as const,
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "text-yellow-400",
      bg: "bg-yellow-600/20",
    },
    critical: {
      variant: "alert" as const,
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "text-red-400",
      bg: "bg-red-600/20",
    },
  }[status];

  return (
    <Card
      ref={ref}
      variant={statusConfig.variant}
      hover="lift"
      className={className}
      {...props}
    >
      <div className="flex items-start gap-3">
        <div className={cn("p-2 rounded-lg", statusConfig.bg, statusConfig.color)}>
          {statusConfig.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-white mb-1">{title}</h4>
          {description && (
            <p className="text-sm text-slate-400 mb-2">{description}</p>
          )}
          {lastCheck && (
            <p className="text-xs text-slate-500">Última verificação: {lastCheck}</p>
          )}
        </div>
      </div>
    </Card>
  );
});

export const FeatureCard = React.forwardRef<
  HTMLDivElement,
  {
    title: string;
    description: string;
    icon?: React.ReactNode;
    features?: string[];
    premium?: boolean;
    className?: string;
  }
>(({ title, description, icon, features, premium, className, ...props }, ref) => (
  <Card
    ref={ref}
    variant={premium ? "premium" : "cyber"}
    hover="lift"
    premium={premium}
    className={className}
    {...props}
  >
    <div className="text-center">
      {icon && (
        <div className="mx-auto w-12 h-12 rounded-lg bg-green-600/20 flex items-center justify-center text-green-400 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 mb-4">{description}</p>
      {features && features.length > 0 && (
        <ul className="space-y-2 text-sm text-slate-300">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </div>
  </Card>
));

StatCard.displayName = "StatCard";
SecurityCard.displayName = "SecurityCard";
FeatureCard.displayName = "FeatureCard";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  cardVariants,
};
