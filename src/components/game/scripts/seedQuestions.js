import { useState, useEffect, useCallback } from 'react';
import { QuestionScreen } from './QuestionScreen';
import { GameHeader } from './GameHeader';
import { Loader2 } from 'lucide-react';
import { STATIC_QUESTIONS } from '../constants/questionsData'; 

// ---------------- Tipos ----------------
export type Question = {
  id: number;
  question: string;
  options: string[];
  correctOption: number;
  level: number;
  points?: number;
};

export type User = {
  nombre: string;
  email?: string | null;
  carrera?: string | null;
};

type GameScreenProps = {
  onGameEnd: (score: number) => void;
  user?: User;
};

type StreakBonus = {
  points: number;
  message: string;
};

// ---------------- Constantes ----------------
const LEVELS = ['Básico', 'Intermedio', 'Avanzado'];
const QUESTIONS_PER_LEVEL = 10;
const QUESTION_TIME_LIMIT = 20;
const SPEED_BONUS_THRESHOLD = QUESTION_TIME_LIMIT / 2;
const BASE_POINTS = 100;
const SPEED_BONUS_POINTS = 50;

const STREAK_BONUSES: Record<string, StreakBonus> = {
  '3': { points: 150, message: '¡Racha Rápida!' },
  '5': { points: 300, message: '¡Racha Profesional!' },
  '10': { points: 500, message: '¡Mega Bonus!' },
};

// ---------------- Componente ----------------
export function GameScreen({ onGameEnd, user }: GameScreenProps) {
  const [currentLevelIndex, setCurrentLevelIndex] = useState<number>(0);
  const [levelQuestions, setLevelQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  const currentLevelName = LEVELS[currentLevelIndex];

  const loadQuestionsForLevel = useCallback((levelIndex: number) => {
    setLoading(true);
    const questionsForLevel = STATIC_QUESTIONS
      .filter(q => q.level === levelIndex + 1)
      .sort(() => Math.random() - 0.5);
    setLevelQuestions(questionsForLevel);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadQuestionsForLevel(currentLevelIndex);
  }, [currentLevelIndex, loadQuestionsForLevel]);

  const handleAnswer = (isCorrect: boolean, timeTaken: number) => {
    setShowFeedback(true);
    let pointsEarned = 0;
    let bonusMessage = '';

    if (isCorrect) {
      pointsEarned = BASE_POINTS + (levelQuestions[currentQuestionIndex]?.points || BASE_POINTS);

      if (timeTaken < SPEED_BONUS_THRESHOLD) {
        pointsEarned += SPEED_BONUS_POINTS;
        bonusMessage = '¡Bono Rápido!';
      }

      const newStreak = streak + 1;
      setStreak(newStreak);

      const streakBonus = STREAK_BONUSES[newStreak.toString()];
      if (streakBonus) {
        pointsEarned += streakBonus.points;
        bonusMessage = streakBonus.message;
      }

      setScore(prev => prev + pointsEarned);
      setFeedbackMessage(`+${pointsEarned} puntos. ${bonusMessage}`);
    } else {
      setStreak(0);
      setFeedbackMessage('Respuesta incorrecta. Racha reiniciada.');
    }

    setTimeout(() => {
      setShowFeedback(false);
      if (currentQuestionIndex < levelQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        if (currentLevelIndex < LEVELS.length - 1) {
          setCurrentLevelIndex(prev => prev + 1);
          setCurrentQuestionIndex(0);
        } else {
          onGameEnd(score);
        }
      }
    }, 2000);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="w-16 h-16 animate-spin" />
    </div>
  );

  if (levelQuestions.length === 0) return (
    <div className="min-h-screen flex items-center justify-center">
      <p>No hay preguntas cargadas para este nivel.</p>
      <button onClick={() => onGameEnd(score)}>Terminar Juego</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <GameHeader profile={{ 
        total_score: score, 
        current_level: currentLevelIndex + 1, 
        username: user?.nombre || 'Jugador Anónimo', 
        id: 'anon-user-123', 
        created_at: '', 
        updated_at: '' 
      }} />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-100">
          <QuestionScreen
            question={levelQuestions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            timeLimit={QUESTION_TIME_LIMIT}
            showFeedback={showFeedback}
            feedbackMessage={feedbackMessage}
            streak={streak}
          />
        </div>
      </div>
    </div>
  );
}
