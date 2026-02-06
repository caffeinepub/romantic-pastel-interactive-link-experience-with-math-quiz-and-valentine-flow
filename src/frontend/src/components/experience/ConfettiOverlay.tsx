import { useEffect, useState } from 'react';

interface Confetti {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
}

export default function ConfettiOverlay() {
  const [confetti, setConfetti] = useState<Confetti[]>([]);

  useEffect(() => {
    const newConfetti: Confetti[] = [];
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2,
        rotation: Math.random() * 360,
      });
    }
    setConfetti(newConfetti);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti-fall"
          style={{
            left: `${piece.left}%`,
            top: '-20px',
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            transform: `rotate(${piece.rotation}deg)`,
          }}
        >
          <div
            className="w-3 h-3 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: 'url(/assets/generated/confetti-pack.dim_512x512.png)' }}
          />
        </div>
      ))}
    </div>
  );
}
