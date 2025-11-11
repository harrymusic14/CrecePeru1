import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import type { Profile } from './lib/supabase';
import GameScreen from './components/GameScreen';
import { IntroScreen } from './components/IntroScreen';
import { ResultsScreen } from './components/ResultsScreen';
import './styles/index.css';

// ID de usuario anónimo predeterminado
const ANONYMOUS_USER_ID = 'anon-user-123';

type Screen = 'intro' | 'game' | 'results';

export default function GameApp() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [finalScore, setFinalScore] = useState(0);
  const [initialLevelIndex, setInitialLevelIndex] = useState(0);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);

    let { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', ANONYMOUS_USER_ID)
      .maybeSingle();

    if (!profileData) {
      const { data: newProfileData, error: createError } = await supabase
        .from('profiles')
        .insert({
          id: ANONYMOUS_USER_ID,
          username: 'Jugador Anónimo',
          total_score: 0,
          current_level: 1,
        })
        .select()
        .single();

      if (createError) {
        console.error('Error creando perfil anónimo:', createError);
      } else {
        profileData = newProfileData;
      }
    }

    if (profileData) {
      setProfile(profileData);
      setInitialLevelIndex(profileData.current_level ? profileData.current_level - 1 : 0);
    }

    setLoading(false);
  };

  const handleGameStart = () => setScreen('game');

  const handleGameEnd = (score: number) => {
    setFinalScore(score);
    setScreen('results');
    updateProfileScore(score);
  };

  const updateProfileScore = async (points: number) => {
    if (!profile) return;

    const newScore = profile.total_score + points;
    const newLevel = Math.max(1, Math.floor(newScore / 1000) + 1);

    const { error } = await supabase
      .from('profiles')
      .update({
        total_score: newScore,
        current_level: newLevel,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profile.id);

    if (!error) {
      setProfile({
        ...profile,
        total_score: newScore,
        current_level: newLevel,
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  if (screen === 'game') {
    return <GameScreen onGameEnd={handleGameEnd} initialLevelIndex={initialLevelIndex} />;
  }

  if (screen === 'results') {
    return <ResultsScreen score={finalScore} onRestart={() => setScreen('intro')} />;
  }

  return <IntroScreen onStart={handleGameStart} />;
}
