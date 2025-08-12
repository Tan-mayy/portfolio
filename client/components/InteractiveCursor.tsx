import { useEffect, useState, useRef } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  speed: number;
  delay: number;
}

export default function InteractiveCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const animationFrameRef = useRef<number>();

  const colors = [
    '#3b82f6', // blue-500
    '#8b5cf6', // purple-500
    '#06b6d4', // cyan-500
    '#10b981', // emerald-500
    '#f59e0b', // amber-500
    '#ef4444', // red-500
    '#ec4899', // pink-500
    '#6366f1', // indigo-500
  ];

  useEffect(() => {
    // Initialize particles
    const initialParticles: Particle[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      size: Math.random() * 8 + 4,
      color: colors[i % colors.length],
      speed: 0.02 + Math.random() * 0.08,
      delay: i * 50,
    }));
    setParticles(initialParticles);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, [role="button"], .card-hover, .skills-badge');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const animate = () => {
      setParticles(prevParticles =>
        prevParticles.map((particle, index) => {
          const time = Date.now() * 0.001;
          const offset = index * 35; // Create trailing effect

          // Bug-like movement: add some randomness and organic motion
          const wobbleX = Math.sin(time + index) * 5;
          const wobbleY = Math.cos(time + index * 0.7) * 3;

          const targetX = mousePosition.x - offset * Math.cos((index * Math.PI) / 8) + wobbleX;
          const targetY = mousePosition.y - offset * Math.sin((index * Math.PI) / 8) + wobbleY;

          // Add some acceleration/deceleration for more organic movement
          const distance = Math.sqrt(
            Math.pow(targetX - particle.x, 2) + Math.pow(targetY - particle.y, 2)
          );
          const dynamicSpeed = particle.speed * (1 + distance * 0.001);

          return {
            ...particle,
            x: particle.x + (targetX - particle.x) * Math.min(dynamicSpeed, 0.3),
            y: particle.y + (targetY - particle.y) * Math.min(dynamicSpeed, 0.3),
            targetX,
            targetY,
          };
        })
      );

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mousePosition]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Main cursor follower - Bug-like */}
      <div
        className="absolute transition-transform duration-75 ease-out"
        style={{
          left: mousePosition.x - 15,
          top: mousePosition.y - 15,
          transform: 'scale(1)',
        }}
      >
        {/* Main body */}
        <div
          className="w-8 h-8 rounded-full transition-all duration-200"
          style={{
            background: isHovering
              ? 'radial-gradient(circle, rgba(239, 68, 68, 0.9) 0%, rgba(251, 146, 60, 0.7) 50%, rgba(245, 158, 11, 0.3) 100%)'
              : 'radial-gradient(circle, rgba(139, 92, 246, 0.9) 0%, rgba(59, 130, 246, 0.7) 50%, rgba(6, 182, 212, 0.3) 100%)',
            boxShadow: isHovering
              ? '0 0 35px rgba(239, 68, 68, 0.9), inset 0 0 15px rgba(255, 255, 255, 0.4)'
              : '0 0 25px rgba(139, 92, 246, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.3)',
            animation: isHovering ? 'pulse 1s ease-in-out infinite' : 'pulse 2s ease-in-out infinite',
            transform: isHovering ? 'scale(1.2)' : 'scale(1)',
          }}
        />
        {/* Sparkle effects */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: 8 + Math.cos(i * Math.PI * 0.5) * 12,
              top: 8 + Math.sin(i * Math.PI * 0.5) * 12,
              opacity: 0.8,
              animation: `pulse ${1 + i * 0.3}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* Trailing particles */}
      {particles.map((particle, index) => (
        <div
          key={particle.id}
          className="absolute rounded-full transition-all duration-75 ease-out"
          style={{
            left: particle.x - particle.size / 2,
            top: particle.y - particle.size / 2,
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, ${particle.color}80 0%, ${particle.color}40 50%, transparent 100%)`,
            transform: `scale(${1 - index * 0.05})`,
            opacity: 1 - index * 0.08,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}60`,
            animation: `pulse ${2 + index * 0.2}s infinite ease-in-out`,
            animationDelay: `${particle.delay}ms`,
          }}
        />
      ))}

      {/* Ambient background particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`ambient-${i}`}
            className="absolute rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              backgroundColor: colors[i % colors.length],
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient overlay for extra visual appeal */}
      <div 
        className="absolute w-96 h-96 rounded-full opacity-30 transition-all duration-300 ease-out blur-3xl"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, rgba(59, 130, 246, 0.2) 40%, transparent 70%)',
          transform: 'scale(0.8)',
        }}
      />
    </div>
  );
}
