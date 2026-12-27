'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// Interface para props do InteractiveBackground
interface InteractiveBackgroundProps {
  className?: string;
  particleColor?: string;
  lineColor?: string;
  particleCount?: number;
}

// Classe Particle
class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  particleColor: string;

  constructor(width: number, height: number, particleColor: string) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 1;
    this.vy = (Math.random() - 0.5) * 1;
    this.size = Math.random() * 2 + 1;
    this.particleColor = particleColor;
  }

  update(width: number, height: number) {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = this.particleColor;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// Componente InteractiveBackground
export const InteractiveBackground: React.FC<InteractiveBackgroundProps> = ({
  className,
  particleColor = '#10b981',
  lineColor = '#10b981',
  particleCount = 100
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    // Inicializar partículas
    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push(new Particle(canvas.width, canvas.height, particleColor));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Atualizar e desenhar partículas
      particlesRef.current.forEach(particle => {
        particle.update(canvas.width, canvas.height);
        particle.draw(ctx);
      });

      // Desenhar linhas entre partículas próximas
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x;
          const dy = particlesRef.current[i].y - particlesRef.current[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.globalAlpha = 0.1 * (1 - distance / 100);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      // Conectar com o mouse
      particlesRef.current.forEach(particle => {
        const dx = particle.x - mouseRef.current.x;
        const dy = particle.y - mouseRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          ctx.globalAlpha = 0.2 * (1 - distance / 150);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    animate();

    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [particleColor, lineColor, particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className={cn('absolute inset-0 pointer-events-none', className)}
      style={{ zIndex: -1 }}
    />
  );
};

// Interface para props do GlitchText
interface GlitchTextProps {
  children: React.ReactNode;
  className?: string;
}

// Componente GlitchText
export const GlitchText: React.FC<GlitchTextProps> = ({ children, className }) => {
  return (
    <div className={cn('relative inline-block', className)}>
      <span className="relative z-10">{children}</span>
      <span 
        className="absolute top-0 left-0 text-red-500 animate-pulse opacity-70"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          transform: 'translate(-2px, -2px)'
        }}
      >
        {children}
      </span>
      <span 
        className="absolute top-0 left-0 text-cyan-500 animate-pulse opacity-70"
        style={{
          clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          transform: 'translate(2px, 2px)'
        }}
      >
        {children}
      </span>
    </div>
  );
};

// Interface para props do CyberButton
interface CyberButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}

// Componente CyberButton
export const CyberButton: React.FC<CyberButtonProps> = ({
  children,
  onClick,
  className,
  disabled = false,
  variant = 'primary'
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses = 'relative px-6 py-3 font-semibold text-sm uppercase tracking-wider transition-all duration-300 border-2 bg-transparent overflow-hidden group';
  
  const variantClasses = {
    primary: 'border-green-500 text-green-400 hover:text-white',
    secondary: 'border-cyan-500 text-cyan-400 hover:text-white',
    danger: 'border-red-500 text-red-400 hover:text-white'
  };

  const glowColor = {
    primary: 'shadow-green-500/50',
    secondary: 'shadow-cyan-500/50',
    danger: 'shadow-red-500/50'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        baseClasses,
        variantClasses[variant],
        isHovered ? `shadow-lg ${glowColor[variant]}` : '',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="relative z-10">{children}</span>
      <div 
        className={cn(
          'absolute inset-0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left',
          variant === 'primary' ? 'bg-green-500' : variant === 'secondary' ? 'bg-cyan-500' : 'bg-red-500'
        )}
      />
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-colors duration-300" />
    </button>
  );
};

// Interface para props do DataStream
interface DataStreamProps {
  className?: string;
  color?: string;
  speed?: number;
}

// Componente DataStream
export const DataStream: React.FC<DataStreamProps> = ({
  className,
  color = '#10b981',
  speed = 2
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chars = '01ｦｱｱｲｲｳｴｴｵｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾞﾟ01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const columns = Array.from({ length: 20 }, () => ({
      y: Math.random() * -100,
      chars: Array.from({ length: 15 }, () => chars[Math.floor(Math.random() * chars.length)])
    }));

    const animate = () => {
      container.innerHTML = '';
      
      columns.forEach((column, i) => {
        const columnDiv = document.createElement('div');
        columnDiv.className = 'absolute text-xs font-mono opacity-60';
        columnDiv.style.left = `${i * 5}%`;
        columnDiv.style.color = color;
        
        column.chars.forEach((char, j) => {
          const charSpan = document.createElement('span');
          charSpan.textContent = char;
          charSpan.className = 'block leading-tight';
          charSpan.style.opacity = Math.max(0, 1 - j * 0.1).toString();
          columnDiv.appendChild(charSpan);
        });
        
        columnDiv.style.top = `${column.y}px`;
        container.appendChild(columnDiv);
        
        column.y += speed;
        if (column.y > container.offsetHeight + 50) {
          column.y = Math.random() * -100;
          column.chars = Array.from({ length: 15 }, () => chars[Math.floor(Math.random() * chars.length)]);
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [color, speed]);

  return (
    <div
      ref={containerRef}
      className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}
      style={{ zIndex: -1 }}
    />
  );
};
