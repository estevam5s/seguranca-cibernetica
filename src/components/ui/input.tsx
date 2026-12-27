"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Eye, EyeOff, Search, AlertCircle, CheckCircle, Lock, Mail, User, Phone } from "lucide-react";

const inputVariants = cva(
  "flex w-full rounded-lg border bg-background px-3 py-2 text-sm transition-all duration-200 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-slate-700 bg-slate-900/80 text-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20",
        cyber: "border-green-500/30 bg-slate-900/90 text-white focus:border-green-400 focus:ring-2 focus:ring-green-400/30 focus:shadow-[0_0_10px_rgba(34,197,94,0.3)]",
        error: "border-red-500/50 bg-red-950/20 text-white focus:border-red-400 focus:ring-2 focus:ring-red-400/30",
        success: "border-green-500/50 bg-green-950/20 text-white focus:border-green-400 focus:ring-2 focus:ring-green-400/30",
        glass: "border-white/10 bg-white/5 backdrop-blur-md text-white focus:border-white/30 focus:ring-2 focus:ring-white/10",
      },
      size: {
        sm: "h-8 px-2 text-xs",
        default: "h-10 px-3",
        lg: "h-12 px-4 text-base",
        xl: "h-14 px-6 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
  success?: string;
  helperText?: string;
  label?: string;
  showPasswordToggle?: boolean;
  loading?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      size,
      type,
      leftIcon,
      rightIcon,
      error,
      success,
      helperText,
      label,
      showPasswordToggle = false,
      loading = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [isFocused, setIsFocused] = React.useState(false);
    
    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;
    
    // Determine variant based on state
    const effectiveVariant = error ? "error" : success ? "success" : variant;
    
    const inputId = React.useId();

    return (
      <div className="space-y-2">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-slate-300 block"
          >
            {label}
          </label>
        )}
        
        {/* Input container */}
        <div className="relative">
          {/* Left icon */}
          {leftIcon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
              {leftIcon}
            </div>
          )}
          
          {/* Input field */}
          <input
            id={inputId}
            type={inputType}
            className={cn(
              inputVariants({ variant: effectiveVariant, size }),
              leftIcon && "pl-10",
              (rightIcon || showPasswordToggle || error || success) && "pr-10",
              loading && "cursor-wait",
              className
            )}
            ref={ref}
            disabled={disabled || loading}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
          
          {/* Right side icons */}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            {/* Loading spinner */}
            {loading && (
              <div className="w-4 h-4 border-2 border-slate-400 border-t-green-500 rounded-full animate-spin" />
            )}
            
            {/* Success icon */}
            {!loading && success && (
              <CheckCircle className="w-4 h-4 text-green-400" />
            )}
            
            {/* Error icon */}
            {!loading && error && (
              <AlertCircle className="w-4 h-4 text-red-400" />
            )}
            
            {/* Password toggle */}
            {!loading && !error && !success && showPasswordToggle && isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-white transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            )}
            
            {/* Custom right icon */}
            {!loading && !error && !success && !showPasswordToggle && rightIcon && (
              <div className="text-slate-400">
                {rightIcon}
              </div>
            )}
          </div>
          
          {/* Focus glow effect */}
          {isFocused && (variant === "cyber" || variant === "default") && (
            <div className="absolute inset-0 rounded-lg border border-green-400/50 pointer-events-none animate-pulse" />
          )}
        </div>
        
        {/* Helper text, error, or success message */}
        {(error || success || helperText) && (
          <div className="flex items-start gap-1">
            {error && (
              <>
                <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-400">{error}</p>
              </>
            )}
            {!error && success && (
              <>
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-green-400">{success}</p>
              </>
            )}
            {!error && !success && helperText && (
              <p className="text-sm text-slate-400">{helperText}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

// Specialized input components
export const SearchInput = React.forwardRef<HTMLInputElement, Omit<InputProps, "leftIcon" | "type">>(
  (props, ref) => (
    <Input
      ref={ref}
      type="search"
      leftIcon={<Search className="w-4 h-4" />}
      placeholder="Pesquisar..."
      {...props}
    />
  )
);

export const EmailInput = React.forwardRef<HTMLInputElement, Omit<InputProps, "leftIcon" | "type">>(
  (props, ref) => (
    <Input
      ref={ref}
      type="email"
      leftIcon={<Mail className="w-4 h-4" />}
      placeholder="seu@email.com"
      {...props}
    />
  )
);

export const PasswordInput = React.forwardRef<HTMLInputElement, Omit<InputProps, "leftIcon" | "type" | "showPasswordToggle">>(
  (props, ref) => (
    <Input
      ref={ref}
      type="password"
      leftIcon={<Lock className="w-4 h-4" />}
      showPasswordToggle
      placeholder="••••••••"
      {...props}
    />
  )
);

export const UserInput = React.forwardRef<HTMLInputElement, Omit<InputProps, "leftIcon" | "type">>(
  (props, ref) => (
    <Input
      ref={ref}
      type="text"
      leftIcon={<User className="w-4 h-4" />}
      placeholder="Nome de usuário"
      {...props}
    />
  )
);

export const PhoneInput = React.forwardRef<HTMLInputElement, Omit<InputProps, "leftIcon" | "type">>(
  (props, ref) => (
    <Input
      ref={ref}
      type="tel"
      leftIcon={<Phone className="w-4 h-4" />}
      placeholder="(11) 99999-9999"
      {...props}
    />
  )
);

// Textarea component
export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size">,
    VariantProps<typeof inputVariants> {
  error?: string;
  success?: string;
  helperText?: string;
  label?: string;
  loading?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      variant,
      error,
      success,
      helperText,
      label,
      loading = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const effectiveVariant = error ? "error" : success ? "success" : variant;
    const textareaId = React.useId();

    return (
      <div className="space-y-2">
        {/* Label */}
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-slate-300 block"
          >
            {label}
          </label>
        )}
        
        {/* Textarea container */}
        <div className="relative">
          <textarea
            id={textareaId}
            className={cn(
              inputVariants({ variant: effectiveVariant }),
              "min-h-[80px] resize-vertical",
              loading && "cursor-wait",
              className
            )}
            ref={ref}
            disabled={disabled || loading}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
          
          {/* Focus glow effect */}
          {isFocused && (variant === "cyber" || variant === "default") && (
            <div className="absolute inset-0 rounded-lg border border-green-400/50 pointer-events-none animate-pulse" />
          )}
          
          {/* Loading overlay */}
          {loading && (
            <div className="absolute inset-0 bg-slate-900/50 rounded-lg flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-slate-400 border-t-green-500 rounded-full animate-spin" />
            </div>
          )}
        </div>
        
        {/* Helper text, error, or success message */}
        {(error || success || helperText) && (
          <div className="flex items-start gap-1">
            {error && (
              <>
                <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-400">{error}</p>
              </>
            )}
            {!error && success && (
              <>
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-green-400">{success}</p>
              </>
            )}
            {!error && !success && helperText && (
              <p className="text-sm text-slate-400">{helperText}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

SearchInput.displayName = "SearchInput";
EmailInput.displayName = "EmailInput";
PasswordInput.displayName = "PasswordInput";
UserInput.displayName = "UserInput";
PhoneInput.displayName = "PhoneInput";

export { Input, inputVariants };
