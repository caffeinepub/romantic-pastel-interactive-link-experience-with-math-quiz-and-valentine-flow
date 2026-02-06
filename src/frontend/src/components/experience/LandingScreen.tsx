import { Button } from '@/components/ui/button';
import SparkleText from './SparkleText';

interface LandingScreenProps {
  onStart: () => void;
}

export default function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <div className="w-full max-w-2xl mx-auto text-center animate-fade-in">
      <div className="mb-8 flex justify-center">
        <img
          src="/assets/generated/teddy-landing.dim_600x600.gif"
          alt="Romantic teddy bear couple"
          className="w-64 h-64 object-contain rounded-3xl shadow-cute"
        />
      </div>
      
      <SparkleText className="text-4xl md:text-5xl font-bold mb-12 text-romantic-primary">
        HIEEEEE MY BABYYY HEHE 💖🥰
      </SparkleText>
      
      <Button
        onClick={onStart}
        className="cute-button text-2xl px-12 py-8 rounded-full shadow-cute-lg hover:scale-105 transition-transform duration-300"
      >
        Let's Go 💕→
      </Button>
    </div>
  );
}
