import { useEffect, useState, useRef } from 'react';

export default function SpaceBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [stars, setStars] = useState([]);
  const [fallingStars, setFallingStars] = useState([]);
  const animationFrameRef = useRef();
  const canvasRef = useRef();

  // Generate static background stars
  useEffect(() => {
    const generateStars = () => {
      const starArray = [];
      for (let i = 0; i < 150; i++) {
        starArray.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.01
        });
      }
      setStars(starArray);
    };

    generateStars();
    window.addEventListener('resize', generateStars);
    return () => window.removeEventListener('resize', generateStars);
  }, []);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Create new falling stars on mouse movement
      if (Math.random() > 0.7) {
        const newStar = {
          id: Date.now() + Math.random(),
          startX: e.clientX + (Math.random() - 0.5) * 100,
          startY: e.clientY + (Math.random() - 0.5) * 100,
          x: e.clientX + (Math.random() - 0.5) * 100,
          y: e.clientY + (Math.random() - 0.5) * 100,
          targetX: e.clientX + (Math.random() - 0.5) * 300,
          targetY: e.clientY + Math.random() * 400 + 200,
          size: Math.random() * 3 + 1,
          speed: Math.random() * 3 + 2,
          life: 100,
          maxLife: 100,
          trail: []
        };
        
        setFallingStars(prev => [...prev.slice(-20), newStar]);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animate falling stars
  useEffect(() => {
    const animate = () => {
      setFallingStars(prev => 
        prev.map(star => {
          const dx = star.targetX - star.x;
          const dy = star.targetY - star.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance > 1) {
            const moveX = (dx / distance) * star.speed;
            const moveY = (dy / distance) * star.speed;
            
            const newX = star.x + moveX;
            const newY = star.y + moveY;
            
            // Add to trail
            const newTrail = [...star.trail, { x: star.x, y: star.y }].slice(-8);
            
            return {
              ...star,
              x: newX,
              y: newY,
              life: star.life - 1,
              trail: newTrail
            };
          }
          
          return {
            ...star,
            life: star.life - 2
          };
        }).filter(star => star.life > 0)
      );

      // Animate twinkling background stars
      setStars(prev => 
        prev.map(star => ({
          ...star,
          opacity: Math.sin(Date.now() * star.twinkleSpeed) * 0.3 + 0.5
        }))
      );

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Space background with gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(30, 58, 138, 0.4) 0%, transparent 50%),
            linear-gradient(to bottom, #0c0a1e 0%, #1e1b3c 30%, #2d1b4e 60%, #1a0b2e 100%)
          `
        }}
      />

      {/* Nebula effect */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            radial-gradient(ellipse at ${mousePosition.x}px ${mousePosition.y}px, 
              rgba(59, 130, 246, 0.3) 0%, 
              rgba(147, 51, 234, 0.2) 25%, 
              transparent 50%
            )
          `,
          transition: 'all 0.3s ease-out'
        }}
      />

      {/* Static twinkling stars */}
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.8)`,
            transition: 'opacity 0.1s ease-out'
          }}
        />
      ))}

      {/* Falling/moving stars */}
      {fallingStars.map(star => (
        <div key={star.id}>
          {/* Main falling star */}
          <div
            className="absolute rounded-full"
            style={{
              left: star.x - star.size / 2,
              top: star.y - star.size / 2,
              width: star.size,
              height: star.size,
              background: `
                radial-gradient(circle, 
                  rgba(255, 255, 255, ${star.life / star.maxLife}) 0%, 
                  rgba(59, 130, 246, ${star.life / star.maxLife * 0.8}) 30%, 
                  rgba(147, 51, 234, ${star.life / star.maxLife * 0.6}) 60%, 
                  transparent 100%
                )
              `,
              boxShadow: `
                0 0 ${star.size * 4}px rgba(255, 255, 255, ${star.life / star.maxLife * 0.8}),
                0 0 ${star.size * 8}px rgba(59, 130, 246, ${star.life / star.maxLife * 0.4})
              `,
              transform: `scale(${star.life / star.maxLife})`
            }}
          />
          
          {/* Star trail */}
          {star.trail.map((trailPoint, index) => (
            <div
              key={`${star.id}-trail-${index}`}
              className="absolute rounded-full bg-white"
              style={{
                left: trailPoint.x - star.size / 4,
                top: trailPoint.y - star.size / 4,
                width: star.size / 2,
                height: star.size / 2,
                opacity: (index / star.trail.length) * (star.life / star.maxLife) * 0.6,
                boxShadow: `0 0 ${star.size}px rgba(255, 255, 255, 0.3)`
              }}
            />
          ))}
        </div>
      ))}

      {/* Shooting star effect for cursor area */}
      <div
        className="absolute w-32 h-32 rounded-full opacity-10 transition-all duration-500 ease-out"
        style={{
          left: mousePosition.x - 64,
          top: mousePosition.y - 64,
          background: `
            radial-gradient(circle, 
              rgba(255, 255, 255, 0.8) 0%, 
              rgba(59, 130, 246, 0.6) 30%, 
              rgba(147, 51, 234, 0.4) 60%, 
              transparent 100%
            )
          `,
          boxShadow: `
            0 0 100px rgba(59, 130, 246, 0.3),
            0 0 200px rgba(147, 51, 234, 0.2)
          `
        }}
      />

      {/* Cosmic dust particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={`dust-${i}`}
          className="absolute rounded-full opacity-30 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 1 + 0.5,
            height: Math.random() * 1 + 0.5,
            backgroundColor: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#9333ea' : '#ffffff',
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${15 + Math.random() * 20}s`,
          }}
        />
      ))}
    </div>
  );
}
