import { Trophy, Share2 } from 'lucide-react';

interface ResultsScreenProps {
  score: number;
  onRestart: () => void;
}

export function ResultsScreen({ score, onRestart }: ResultsScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
        <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center bg-yellow-100 animate-bounce">
          <Trophy className="w-12 h-12 text-yellow-600" />
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-2">¡Desafío Completado!</h2>
        <p className="text-gray-600 mb-4">
          Has completado todos los niveles. ¡Felicidades por tu desempeño!
        </p>

        <div className="bg-gray-50 rounded-xl p-4 mb-8">
          <p className="text-sm text-gray-600">Puntuación Total</p>
          <p className="text-4xl font-bold text-blue-600 mt-1">{score}</p>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Tu Recompensa</h3>
          <p className="text-sm text-gray-600">
            Como recompensa por completar el desafío, has desbloqueado un curso gratuito de "Análisis Profesional".
          </p>
          <a
            href="#"
            className="text-blue-600 font-medium hover:underline mt-2 inline-block"
          >
            Acceder al curso
          </a>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onRestart}
            className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors"
          >
            Jugar de nuevo
          </button>
          <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
            <Share2 className="w-5 h-5" />
            Compartir
          </button>
        </div>
      </div>
    </div>
  );
}
