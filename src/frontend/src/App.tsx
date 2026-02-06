import { useState } from 'react';
import LandingScreen from './components/experience/LandingScreen';
import QuizScreen from './components/experience/QuizScreen';
import ExcitementScreen from './components/experience/ExcitementScreen';
import ProposalScreen from './components/experience/ProposalScreen';
import CelebrationScreen from './components/experience/CelebrationScreen';
import BackgroundFrame from './components/experience/BackgroundFrame';

type Step = 'landing' | 'quiz' | 'excitement' | 'proposal' | 'celebration';

function App() {
  const [step, setStep] = useState<Step>('landing');
  const [showConfetti, setShowConfetti] = useState(false);

  const handleStart = () => {
    setStep('quiz');
  };

  const handleQuizComplete = () => {
    setStep('excitement');
  };

  const handleExcitementComplete = () => {
    setStep('proposal');
  };

  const handleProposalAccept = () => {
    setShowConfetti(true);
    setStep('celebration');
  };

  return (
    <BackgroundFrame showConfetti={showConfetti}>
      <div className="min-h-screen flex items-center justify-center p-4">
        {step === 'landing' && <LandingScreen onStart={handleStart} />}
        {step === 'quiz' && <QuizScreen onComplete={handleQuizComplete} />}
        {step === 'excitement' && <ExcitementScreen onComplete={handleExcitementComplete} />}
        {step === 'proposal' && <ProposalScreen onAccept={handleProposalAccept} />}
        {step === 'celebration' && <CelebrationScreen />}
      </div>
    </BackgroundFrame>
  );
}

export default App;
