import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import type { Question } from '../lib/supabase';
import { VisualQuestion } from './VisualQuestion';

interface QuestionScreenProps {
  question: Question;
  onAnswer: (isCorrect: boolean, timeTaken: number) => void;
  timeLimit: number;
  showFeedback: boolean;
  feedbackMessage: string;
  streak: number;
}

export function QuestionScreen({
  question,
  onAnswer,
  timeLimit,
  showFeedback,
  feedbackMessage,
  streak,
}: QuestionScreenProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [timerActive, setTimerActive] = useState(true);

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setTimeRemaining(timeLimit);
    setTimerActive(true);
  }, [question.id, timeLimit]);

  // Timer logic
  useEffect(() => {
    if (!timerActive) return;

    const timer = setInterval(() => {
      setTimeRemaining((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setTimerActive(false);
          // Auto-submit incorrect answer when time runs out
          handleSubmit(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive, timeLimit]);

  const handleSubmit = (timeExpired = false) => {
    if (selectedAnswer === null && !timeExpired) return;

    setTimerActive(false);
    const correct = timeExpired ? false : selectedAnswer === question.correct_answer;
    setIsCorrect(correct);

    const timeTaken = timeLimit - timeRemaining;
    onAnswer(correct, timeTaken);
  };

  const progressPercentage = (timeRemaining / timeLimit) * 100;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="w-5 h-5" />
          <span className="font-medium">{timeRemaining}s</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <span className="font-medium">Racha: {streak}</span>
        </div>
      </div>

      <div className="w-full h-2 bg-gray-200 rounded-full mb-8">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${progressPercentage}%`,
            backgroundColor: progressPercentage > 50 ? '#10b981' : progressPercentage > 20 ? '#f59e0b' : '#ef4444',
          }}
        />
      </div>

      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        {question.question_text}
      </h3>

      <VisualQuestion
        question={question}
        selectedAnswer={selectedAnswer}
        onSelectAnswer={setSelectedAnswer}
        showFeedback={showFeedback}
        isCorrect={isCorrect}
      />

      {!showFeedback && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => handleSubmit()}
            disabled={selectedAnswer === null}
            className={`px-8 py-4 rounded-xl font-bold text-white text-lg transition-all duration-300 ${
              selectedAnswer === null
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl hover:scale-105'
            }`}
          >
            Confirmar Respuesta
          </button>
        </div>
      )}

      {showFeedback && (
        <div className="flex justify-center mt-8">
          <div
            className={`flex items-center gap-3 px-6 py-4 rounded-xl text-white font-bold text-lg ${
              isCorrect ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle className="w-6 h-6" />
                {feedbackMessage}
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6" />
                {feedbackMessage}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

