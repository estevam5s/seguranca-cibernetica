"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedBackgroundProps {
  variant?: "matrix" | "cyber" | "particles" | "grid";
  intensity?: "low" | "medium" | "high";
  className?: string;
}

export function AnimatedBackground({ 
  variant = "cyber", 
  intensity = "medium",
  className 
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    let animationId: number;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }> = [];

    // Configurações baseadas na variante e intensidade
    const config = {
      matrix: {
        particleCount: intensity === "high" ? 150 : intensity === "medium" ? 100 : 50,
        colors: ["#00ff41", "#00cc33", "#008f11"],
        speed: 0.5,
      },
      cyber: {
        particleCount: intensity === "high" ? 200 : intensity === "medium" ? 120 : 80,
        colors: ["#00ffff", "#00ff88", "#88ffaa"],
        speed: 0.3,
      },
      particles: {
        particleCount: intensity === "high" ? 300 : intensity === "medium" ? 200 : 150,
        colors: ["#ffffff", "#aaaaaa", "#666666"],
        speed: 0.2,
      },
      grid: {
        particleCount: 0,
        colors: ["#00ff88"],
        speed: 0,
      }
    };

    const currentConfig = config[variant];

    // Inicializar partículas
    for (let i = 0; i < currentConfig.particleCount; i++) {
      particles.push({
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        vx: (Math.random() - 0.5) * currentConfig.speed,
        vy: (Math.random() - 0.5) * currentConfig.speed,
        size: Math.random() * 3 + 1,
        alpha: Math.random() * 0.5 + 0.1,
        color: currentConfig.colors[Math.floor(Math.random() * currentConfig.colors.length)]
      });
    }

    const drawGrid = () => {
      const gridSize = 50;
      ctx.strokeStyle = "rgba(0, 255, 136, 0.1)";
      ctx.lineWidth = 1;

      // Linhas verticais
      for (let x = 0; x <= dimensions.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, dimensions.height);
        ctx.stroke();
      }

      // Linhas horizontais
      for (let y = 0; y <= dimensions.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(dimensions.width, y);
        ctx.stroke();
      }
    };

    const drawMatrix = () => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()";
      ctx.font = "12px monospace";
      
      for (let i = 0; i < 20; i++) {
        const x = Math.random() * dimensions.width;
        const y = Math.random() * dimensions.height;
        const char = chars[Math.floor(Math.random() * chars.length)];
        
        ctx.fillStyle = `rgba(0, 255, 65, ${Math.random() * 0.3})`;
        ctx.fillText(char, x, y);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      if (variant === "grid") {
        drawGrid();
      } else if (variant === "matrix") {
        drawMatrix();
      }

      // Desenhar e animar partículas
      particles.forEach((particle) => {
        // Atualizar posição
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around screen
        if (particle.x < 0) particle.x = dimensions.width;
        if (particle.x > dimensions.width) particle.x = 0;
        if (particle.y < 0) particle.y = dimensions.height;
        if (particle.y > dimensions.height) particle.y = 0;

        // Desenhar partícula
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color + Math.floor(particle.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Efeito de conexão entre partículas próximas
        particles.forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${0.1 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [variant, intensity, dimensions]);

  return (
    <canvas
      ref={canvasRef}
      className={cn(
        "fixed inset-0 pointer-events-none z-0",
        className
      )}
      style={{ 
        background: variant === "matrix" 
          ? "radial-gradient(circle at center, rgba(0,20,0,0.8) 0%, rgba(0,0,0,0.9) 100%)"
          : "transparent"
      }}
    />
  );
}

// Componente para partículas flutuantes específicas
export function FloatingParticles({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-green-400 rounded-full opacity-20 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );
}

// Componente para efeito de digitação
interface TypingEffectProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

export function TypingEffect({ 
  text, 
  speed = 50, 
  className,
  onComplete 
}: TypingEffectProps) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, onComplete]);

  return (
    <span className={cn("font-mono", className)}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

// Componente para efeito de glitch
interface GlitchTextProps {
  text: string;
  className?: string;
  intensity?: "low" | "medium" | "high";
}

export function GlitchText({ text, className, intensity = "medium" }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const glitchInterval = {
      low: 5000,
      medium: 3000,
      high: 1000
    }[intensity];

    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, glitchInterval);

    return () => clearInterval(interval);
  }, [intensity]);

  return (
    <span 
      className={cn(
        "relative inline-block",
        isGlitching && "animate-pulse",
        className
      )}
      style={{
        textShadow: isGlitching 
          ? "0.05em 0 0 #00ffff, -0.05em -0.025em 0 #ff00ff, 0.025em 0.05em 0 #ffff00"
          : "none",
        transform: isGlitching ? "translate3d(2px, 0, 0)" : "none"
      }}
    >
      {text}
    </span>
  );
}

// Componente para ondas de energia
export function EnergyWaves({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <div className="absolute inset-0 bg-gradient-radial from-green-500/10 via-transparent to-transparent animate-ping" />
      <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent animate-ping animation-delay-1000" />
      <div className="absolute inset-0 bg-gradient-radial from-blue-500/10 via-transparent to-transparent animate-ping animation-delay-2000" />
    </div>
  );
}
