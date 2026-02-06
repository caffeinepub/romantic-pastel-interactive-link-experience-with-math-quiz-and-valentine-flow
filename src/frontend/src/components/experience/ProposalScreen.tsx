import { useState } from 'react';
import { Button } from '@/components/ui/button';
import HeartBurst from './HeartBurst';

interface ProposalScreenProps {
  onAccept: () => void;
}

export default function ProposalScreen({ onAccept }: ProposalScreenProps) {
  const [noClickCount, setNoClickCount] = useState(0);
  const [showPrompt, setShowPrompt] = useState(false);
  const [showBurst, setShowBurst] = useState(true);

  const handleNoClick = () => {
    setNoClickCount(noClickCount + 1);
    setShowPrompt(true);
    setTimeout(() => setShowPrompt(false), 2000);
  };

  const yesScale = 1 + noClickCount * 0.3;
  const noScale = Math.max(0.3, 1 - noClickCount * 0.15);

  return (
    <div className="w-full max-w-3xl mx-auto text-center animate-fade-in">
      {showBurst && <HeartBurst />}
      
      <h1 className="text-5xl md:text-7xl font-bold text-romantic-primary mb-12 animate-glow leading-tight">
        WILL YOU BE MY VALENTINE MY D²?
      </h1>

      {showPrompt && (
        <p className="text-3xl font-bold text-romantic-secondary mb-8 animate-bounce">
          Are you sureee? 🥺
        </p>
      )}

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
        <Button
          onClick={onAccept}
          className="cute-button text-3xl px-12 py-8 rounded-full shadow-cute-lg transition-all duration-500"
          style={{
            transform: `scale(${yesScale})`,
          }}
        >
          Yes 💖
        </Button>

        <Button
          onClick={handleNoClick}
          className="cute-button-secondary text-2xl px-8 py-6 rounded-full shadow-cute transition-all duration-500"
          style={{
            transform: `scale(${noScale})`,
            opacity: noScale,
          }}
        >
          No 😈
        </Button>
      </div>
    </div>
  );
}
