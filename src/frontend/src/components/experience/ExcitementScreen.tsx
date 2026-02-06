import { useState } from 'react';

interface ExcitementScreenProps {
  onComplete: () => void;
}

export default function ExcitementScreen({ onComplete }: ExcitementScreenProps) {
  const [showTeasing, setShowTeasing] = useState(false);

  const options = ['0%', '50%', '100%', '1000%', '♾️%'];

  const handleOptionClick = (option: string) => {
    if (option === '♾️%') {
      onComplete();
    } else {
      setShowTeasing(true);
      setTimeout(() => setShowTeasing(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center animate-fade-in">
      <div className="mb-8 flex justify-center">
        <img
          src="/assets/generated/teddy-excitement.dim_700x700.gif"
          alt="Teddy bear couple hugging"
          className="w-72 h-72 object-contain rounded-3xl shadow-cute"
        />
      </div>

      <h2 className="text-4xl md:text-5xl font-bold text-romantic-primary mb-12">
        What's your excitement level? 😆
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            className="cute-button text-2xl py-6 rounded-3xl shadow-cute hover:scale-105 transition-transform duration-300"
          >
            {option}
          </button>
        ))}
      </div>

      {showTeasing && (
        <p className="text-3xl font-bold text-romantic-secondary animate-bounce">
          Hehe nope 😜 Try again!
        </p>
      )}
    </div>
  );
}
