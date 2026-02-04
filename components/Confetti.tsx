import React, { useEffect, useRef } from 'react';

export const Confetti: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Confetti settings
    const colors = ['#FDFD96', '#FFB7B2', '#FF69B4', '#FFF5E4', '#C1E1C1', '#FFD700'];
    const particleCount = 200;
    
    interface Particle {
      x: number;
      y: number;
      w: number;
      h: number;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
      color: string;
      shape: 'rect' | 'circle' | 'bunny';
    }

    const particles: Particle[] = [];

    // Initialize particles spread out across the screen for immediate chaos
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        w: Math.random() * 15 + 10,
        h: Math.random() * 15 + 10,
        speedX: Math.random() * 4 - 2,
        speedY: Math.random() * 3 + 2,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.6 ? 'bunny' : Math.random() > 0.5 ? 'circle' : 'rect',
      });
    }

    let animationFrameId: number;

    const drawBunny = (ctx: CanvasRenderingContext2D, size: number, color: string) => {
      ctx.fillStyle = color;
      const s = size / 20; 
      
      // Ears
      ctx.beginPath();
      ctx.ellipse(-6 * s, -15 * s, 4 * s, 12 * s, -0.3, 0, Math.PI * 2);
      ctx.ellipse(6 * s, -15 * s, 4 * s, 12 * s, 0.3, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.beginPath();
      ctx.arc(0, 0, 12 * s, 0, Math.PI * 2);
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        // Reset if out of view (bottom)
        if (p.y > canvas.height + 50) {
          p.y = -50; // Start just above top
          p.x = Math.random() * canvas.width;
          p.speedY = Math.random() * 3 + 2; // Randomize speed again
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);

        if (p.shape === 'rect') {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else if (p.shape === 'circle') {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
            ctx.fill();
        } else if (p.shape === 'bunny') {
            drawBunny(ctx, p.w, p.color);
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-50" />;
};