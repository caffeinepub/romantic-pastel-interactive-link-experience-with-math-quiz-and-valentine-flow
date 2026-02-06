import { useState } from 'react';
import { quizQuestions } from '@/content/quizQuestions';
import QuizOptionButton from './QuizOptionButton';
import HeartBurst from './HeartBurst';

interface QuizScreenProps {
  onComplete: () => void;
}

export default function QuizScreen({ onComplete }: QuizScreenProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  const question = quizQuestions[currentQuestion];
  const teddyGifs = [
    '/assets/generated/teddy-quiz-1.dim_600x600.gif',
    '/assets/generated/teddy-quiz-2.dim_600x600.gif',
    '/assets/generated/teddy-quiz-3.dim_600x600.gif',
    '/assets/generated/teddy-quiz-4.dim_600x600.gif',
    '/assets/generated/teddy-quiz-5.dim_600x600.gif',
  ];

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setShowFeedback(true);

    if (option === question.correctAnswer) {
      setShowHeartBurst(true);
      setTimeout(() => {
        if (currentQuestion < quizQuestions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setSelectedOption(null);
          setShowFeedback(false);
          setShowHeartBurst(false);
        } else {
          onComplete();
        }
      }, 1500);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-slide-in">
      {showHeartBurst && <HeartBurst />}
      
      <div className="text-center mb-6">
        <span className="inline-block px-6 py-2 bg-romantic-accent rounded-full text-romantic-primary font-bold text-lg shadow-cute">
          {currentQuestion + 1}/5
        </span>
      </div>

      <div className="cute-card p-8 mb-6">
        <div className="flex justify-center mb-6">
          <img
            src={teddyGifs[currentQuestion]}
            alt="Teddy bear couple"
            className="w-48 h-48 object-contain rounded-2xl"
          />
        </div>

        <h2 className="text-3xl font-bold text-romantic-primary mb-8 text-center">
          {question.question}
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {question.options.map((option) => (
            <QuizOptionButton
              key={option.label}
              label={option.label}
              text={option.text}
              isSelected={selectedOption === option.label}
              isCorrect={option.label === question.correctAnswer}
              showFeedback={showFeedback}
              onClick={() => handleOptionClick(option.label)}
              disabled={showFeedback && selectedOption === option.label && option.label === question.correctAnswer}
            />
          ))}
        </div>

        {showFeedback && selectedOption !== question.correctAnswer && (
          <p className="text-center mt-6 text-xl text-romantic-secondary animate-bounce">
            Oopsie! Try again cutie! 🥺💕
          </p>
        )}
      </div>
    </div>
  );
}
