import { useEffect, useState } from 'react';

interface PremiumParticle {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  emoji: string;
}

interface BananaConfettiProps {
  isActive: boolean;
  duration?: number;
}

const BananaConfetti = ({ isActive, duration = 4000 }: BananaConfettiProps) => {
  const [particles, setParticles] = useState<PremiumParticle[]>([]);

  useEffect(() => {
    if (!isActive) {
      setParticles([]);
      return;
    }

    // Create premium particle effects
    const particleArray: PremiumParticle[] = [];
    const emojis = ['🍌', '✨', '🎊', '⭐', '💎', '🏆', '💫', '🌟'];
    
    for (let i = 0; i < 30; i++) {
      particleArray.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2, // 3-5 seconds
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      });
    }

    setParticles(particleArray);

    // Clear particles after duration
    const timer = setTimeout(() => {
      setParticles([]);
    }, duration);

    return () => clearTimeout(timer);
  }, [isActive, duration]);

  if (!isActive || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute text-xl particle-float opacity-80"
          style={{
            left: `${particle.x}%`,
            top: '-50px',
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`
          }}
        >
          {particle.emoji}
        </div>
      ))}
    </div>
  );
};

export default BananaConfetti;