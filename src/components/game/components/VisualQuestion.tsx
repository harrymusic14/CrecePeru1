import type { Question } from '../lib/supabase';

interface VisualQuestionProps {
  question: Question;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
  showFeedback: boolean;
  isCorrect: boolean | null;
}

export function VisualQuestion({
  question,
  selectedAnswer,
  onSelectAnswer,
  showFeedback,
}: VisualQuestionProps) {
  const getOptionClass = (index: number) => {
    if (!showFeedback) {
      return selectedAnswer === index
        ? 'bg-blue-100 border-blue-500 text-blue-700'
        : 'bg-gray-50 border-gray-200 hover:bg-gray-100';
    }

    if (index === question.correct_answer) {
      return 'bg-green-100 border-green-500 text-green-700';
    } else if (selectedAnswer === index) {
      return 'bg-red-100 border-red-500 text-red-700';
    } else {
      return 'bg-gray-50 border-gray-200 text-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      {question.visual_data && (
        <div className="mb-6 p-4 bg-gray-100 rounded-xl flex justify-center">
          {/* Render visual data based on question type */}
          {question.type === 'pattern' && (
            <div className="grid grid-cols-3 gap-4">
              {question.visual_data.pattern.map((item: string, index: number) => (
                <div key={index} className="w-20 h-20 bg-white rounded-lg shadow flex items-center justify-center">
                  <img src={item} alt={`Pattern item ${index}`} className="w-16 h-16 object-contain" />
                </div>
              ))}
            </div>
          )}
          {/* Add more visual question types here (e.g., sequence, analogy) */}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelectAnswer(index)}
            disabled={showFeedback}
            className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${getOptionClass(index)}`}
          >
            <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
          </button>
        ))}
      </div>
    </div>
  );
}
