interface QuizOptionButtonProps {
  label: string;
  text: string;
  isSelected: boolean;
  isCorrect: boolean;
  showFeedback: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export default function QuizOptionButton({
  label,
  text,
  isSelected,
  isCorrect,
  showFeedback,
  onClick,
  disabled = false,
}: QuizOptionButtonProps) {
  const getButtonClass = () => {
    let baseClass = 'cute-option-button w-full p-4 rounded-2xl text-left transition-all duration-300 flex items-center gap-4 text-lg font-semibold';
    
    if (showFeedback && isSelected) {
      if (isCorrect) {
        return `${baseClass} bg-romantic-success text-white scale-105 shadow-cute-lg`;
      } else {
        return `${baseClass} bg-romantic-error text-white animate-shake`;
      }
    }
    
    if (isSelected) {
      return `${baseClass} bg-romantic-accent scale-105`;
    }
    
    return `${baseClass} bg-white hover:bg-romantic-accent hover:scale-102 shadow-cute`;
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={getButtonClass()}
    >
      <span className="flex-shrink-0 w-10 h-10 rounded-full bg-romantic-primary text-white flex items-center justify-center font-bold">
        {label}
      </span>
      <span className="flex-1">{text}</span>
    </button>
  );
}
