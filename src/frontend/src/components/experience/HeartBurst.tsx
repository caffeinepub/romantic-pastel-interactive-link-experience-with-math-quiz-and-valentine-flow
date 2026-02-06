import { useEffect, useState } from 'react';

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export default function HeartBurst() {
  const [hearts, setHearts] = useState<BurstHeart[]>([]);

  useEffect(() => {
    const newHearts: BurstHeart[] = [];
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const distance = 100 + Math.random() * 100;
      newHearts.push({
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5,
      });
    }
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-burst-out"
          style={{
            transform: `translate(${heart.x}px, ${heart.y}px) rotate(${heart.rotation}deg) scale(${heart.scale})`,
          }}
        >
          <div
            className="w-8 h-8 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: 'url(/assets/generated/hearts-pack.dim_512x512.png)' }}
          />
        </div>
      ))}
    </div>
  );
}
