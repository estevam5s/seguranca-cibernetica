'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { useScrollAnimation, useParallax, useHover } from '@/hooks/useScrollAnimation';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'zoom' | 'rotate';
  delay?: number;
  duration?: number;
}

export function AnimatedSection({ 
  children, 
  className, 
  animation = 'fadeIn',
  delay = 0,
  duration = 0.6
}: AnimatedSectionProps) {
  const { elementRef, isVisible } = useScrollAnimation();

  const animationClasses = {
    fadeIn: 'opacity-0 translate-y-0',
    slideUp: 'opacity-0 translate-y-8',
    slideDown: 'opacity-0 -translate-y-8',
    slideLeft: 'opacity-0 translate-x-8',
    slideRight: 'opacity-0 -translate-x-8',
    zoom: 'opacity-0 scale-95',
    rotate: 'opacity-0 rotate-3 scale-95'
  };

  const visibleClasses = {
    fadeIn: 'opacity-100 translate-y-0',
    slideUp: 'opacity-100 translate-y-0',
    slideDown: 'opacity-100 translate-y-0',
    slideLeft: 'opacity-100 translate-x-0',
    slideRight: 'opacity-100 translate-x-0',
    zoom: 'opacity-100 scale-100',
    rotate: 'opacity-100 rotate-0 scale-100'
  };

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={cn(
        'transition-all ease-out',
        isVisible ? visibleClasses[animation] : animationClasses[animation],
        className
      )}
      style={{
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}s`
      }}
    >
      {children}
    </div>
  );
}

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxSection({ children, speed = 0.5, className }: ParallaxSectionProps) {
  const { elementRef, offset } = useParallax(speed);

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={cn('relative', className)}
      style={{
        transform: `translateY(${offset}px)`
      }}
    >
      {children}
    </div>
  );
}

interface HoverEffectProps {
  children: React.ReactNode;
  effect?: 'scale' | 'lift' | 'glow' | 'rotate' | 'tilt';
  className?: string;
}

export function HoverEffect({ children, effect = 'scale', className }: HoverEffectProps) {
  const { elementRef, isHovered } = useHover();

  const effectClasses = {
    scale: isHovered ? 'scale-105' : 'scale-100',
    lift: isHovered ? '-translate-y-2 shadow-xl' : 'translate-y-0 shadow-md',
    glow: isHovered ? 'shadow-2xl shadow-green-500/50' : 'shadow-md',
    rotate: isHovered ? 'rotate-3' : 'rotate-0',
    tilt: isHovered ? 'rotate-1 scale-105' : 'rotate-0 scale-100'
  };

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={cn(
        'transition-all duration-300 ease-out cursor-pointer',
        effectClasses[effect],
        className
      )}
    >
      {children}
    </div>
  );
}

interface FloatingElementProps {
  children: React.ReactNode;
  amplitude?: number;
  speed?: number;
  className?: string;
}

export function FloatingElement({ 
  children, 
  amplitude = 10, 
  speed = 3,
  className 
}: FloatingElementProps) {
  return (
    <div
      className={cn('relative', className)}
      style={{
        animation: `float ${speed}s ease-in-out infinite`,
        '--float-amplitude': `${amplitude}px`
      } as React.CSSProperties}
    >
      {children}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(calc(-1 * var(--float-amplitude)));
          }
        }
      `}</style>
    </div>
  );
}

interface PulseElementProps {
  children: React.ReactNode;
  color?: string;
  intensity?: number;
  speed?: number;
  className?: string;
}

export function PulseElement({ 
  children, 
  color = 'rgb(34, 197, 94)',
  intensity = 0.5,
  speed = 2,
  className 
}: PulseElementProps) {
  return (
    <div
      className={cn('relative', className)}
      style={{
        animation: `pulse-glow ${speed}s ease-in-out infinite`,
        '--pulse-color': color,
        '--pulse-intensity': intensity
      } as React.CSSProperties}
    >
      {children}
      <style jsx>{`
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 5px var(--pulse-color);
          }
          50% {
            box-shadow: 0 0 20px var(--pulse-color), 0 0 30px var(--pulse-color);
          }
        }
      `}</style>
    </div>
  );
}

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}

export function RevealText({ text, className, delay = 0, speed = 0.05 }: RevealTextProps) {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <span
      ref={elementRef as React.RefObject<HTMLSpanElement>}
      className={cn('inline-block', className)}
    >
      {text.split('').map((char, index) => (
        <span
          key={index}
          className={cn(
            'inline-block transition-all duration-500 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
          style={{
            transitionDelay: `${delay + (index * speed)}s`
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showValue?: boolean;
  animate?: boolean;
  color?: string;
}

export function AnimatedProgressBar({ 
  value, 
  max = 100, 
  className, 
  showValue = true,
  animate = true,
  color = 'bg-green-500'
}: ProgressBarProps) {
  const { elementRef, isVisible } = useScrollAnimation();
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div ref={elementRef as React.RefObject<HTMLDivElement>} className={cn('w-full', className)}>
      <div className="flex justify-between items-center mb-2">
        {showValue && (
          <span className="text-sm font-medium text-gray-300">
            {value}/{max}
          </span>
        )}
        {showValue && (
          <span className="text-sm font-medium text-gray-300">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
        <div
          className={cn(
            'h-full transition-all duration-1000 ease-out rounded-full',
            color,
            animate && isVisible ? 'animate-progress' : ''
          )}
          style={{
            width: isVisible ? `${percentage}%` : '0%'
          }}
        />
      </div>
    </div>
  );
}
