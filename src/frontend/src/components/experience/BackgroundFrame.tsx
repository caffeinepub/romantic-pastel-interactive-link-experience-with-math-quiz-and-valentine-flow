import { ReactNode } from 'react';
import HeartsBackground from './HeartsBackground';
import ConfettiOverlay from './ConfettiOverlay';

interface BackgroundFrameProps {
  children: ReactNode;
  showConfetti?: boolean;
}

export default function BackgroundFrame({ children, showConfetti = false }: BackgroundFrameProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/pastel-bg.dim_1440x2560.png)' }}
      />
      <HeartsBackground />
      {showConfetti && <ConfettiOverlay />}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
