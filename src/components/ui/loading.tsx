"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Shield, Activity } from "lucide-react";

interface LoadingProps {
  variant?: "spinner" | "pulse" | "cyber" | "matrix" | "scan" | "progress";
  size?: "sm" | "md" | "lg" | "xl";
  text?: string;
  progress?: number;
  className?: string;
}

export function Loading({ 
  variant = "cyber", 
  size = "md", 
  text,
  progress,
  className 
}: LoadingProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8", 
    lg: "w-12 h-12",
    xl: "w-16 h-16"
  };

  const renderSpinner = () => (
    <div className={cn(
      "animate-spin rounded-full border-2 border-transparent border-t-green-500",
      sizeClasses[size]
    )} />
  );

  const renderPulse = () => (
    <div className={cn(
      "animate-pulse rounded-full bg-green-500",
      sizeClasses[size]
    )} />
  );

  const renderCyber = () => (
    <div className="relative">
      <div className={cn(
        "absolute inset-0 animate-ping rounded-full bg-green-500/30",
        sizeClasses[size]
      )} />
      <div className={cn(
        "relative animate-pulse rounded-full bg-green-500 flex items-center justify-center",
        sizeClasses[size]
      )}>
        <Shield className="w-1/2 h-1/2 text-white" />
      </div>
    </div>
  );

  const renderMatrix = () => (
    <div className="flex space-x-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="w-1 bg-green-500 animate-pulse"
          style={{
            height: `${20 + Math.random() * 20}px`,
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${0.8 + Math.random() * 0.4}s`
          }}
        />
      ))}
    </div>
  );

  const renderScan = () => (
    <div className={cn("relative overflow-hidden rounded-lg bg-slate-800", sizeClasses[size])}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/50 to-transparent animate-scan" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Activity className="w-1/2 h-1/2 text-green-400" />
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-slate-400">Carregando...</span>
        <span className="text-sm text-green-400">{progress || 0}%</span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-green-600 to-cyan-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress || 0}%` }}
        />
      </div>
    </div>
  );

  const renderContent = () => {
    switch (variant) {
      case "spinner": return renderSpinner();
      case "pulse": return renderPulse();
      case "cyber": return renderCyber();
      case "matrix": return renderMatrix();
      case "scan": return renderScan();
      case "progress": return renderProgress();
      default: return renderCyber();
    }
  };

  return (
    <div className={cn("flex flex-col items-center justify-center space-y-3", className)}>
      {renderContent()}
      {text && (
        <p className="text-sm text-slate-400 animate-pulse text-center">
          {text}
        </p>
      )}
    </div>
  );
}

// Loading overlay para páginas inteiras
interface LoadingOverlayProps {
  isLoading: boolean;
  text?: string;
  variant?: LoadingProps["variant"];
}

export function LoadingOverlay({ isLoading, text = "Carregando...", variant = "cyber" }: LoadingOverlayProps) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-slate-900/90 backdrop-blur-md border border-green-500/30 rounded-lg p-8 shadow-2xl">
        <Loading variant={variant} size="lg" text={text} />
      </div>
    </div>
  );
}

// Loading skeleton para cards
export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse space-y-4", className)}>
      <div className="h-4 bg-slate-700 rounded w-3/4"></div>
      <div className="space-y-2">
        <div className="h-3 bg-slate-700 rounded"></div>
        <div className="h-3 bg-slate-700 rounded w-5/6"></div>
      </div>
      <div className="h-8 bg-slate-700 rounded w-1/2"></div>
    </div>
  );
}

// Loading dots
export function LoadingDots({ className }: { className?: string }) {
  return (
    <div className={cn("flex space-x-1", className)}>
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
          style={{
            animationDelay: `${i * 0.1}s`,
            animationDuration: "0.6s"
          }}
        />
      ))}
    </div>
  );
}

// Loading spinner customizado
export function CyberSpinner({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="w-10 h-10 border-2 border-slate-700 rounded-full"></div>
      <div className="absolute top-0 left-0 w-10 h-10 border-2 border-transparent border-t-green-500 rounded-full animate-spin"></div>
      <div className="absolute top-0 left-0 w-10 h-10 border border-transparent border-r-cyan-500 rounded-full animate-spin animation-delay-150"></div>
    </div>
  );
}

// Hook para loading states
export function useLoading(initialState = false) {
  const [isLoading, setIsLoading] = useState(initialState);

  const startLoading = () => setIsLoading(true);
  const stopLoading = () => setIsLoading(false);
  const toggleLoading = () => setIsLoading((prev: boolean) => !prev);

  return {
    isLoading,
    startLoading,
    stopLoading,
    toggleLoading,
    setIsLoading
  };
}
