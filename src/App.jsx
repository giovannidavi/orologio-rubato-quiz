import { useMemo } from 'react';
import AdminPanel from './components/admin/AdminPanel';
import PlayerView from './components/player/PlayerView';

function App() {
  // Parse query parameters
  const params = useMemo(() => {
    const searchParams = new URLSearchParams(window.location.search);
    return {
      admin: searchParams.get('admin') === 'true',
      team: parseInt(searchParams.get('team'), 10) || null,
      mode: searchParams.get('mode') || 'quiz' // 'quiz' o 'interrogatorio'
    };
  }, []);

  const isInterrogatorio = params.mode === 'interrogatorio';

  // Admin view
  if (params.admin) {
    return <AdminPanel mode={params.mode} />;
  }

  // Player view
  if (params.team && params.team >= 1 && params.team <= 4) {
    return <PlayerView teamNumber={params.team} mode={params.mode} />;
  }

  // Landing page - show instructions
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="terminal-card max-w-lg w-full">
        <div className="terminal-header">
          <span className="terminal-dot bg-accent-gold"></span>
          <span className="terminal-dot bg-accent-cyan"></span>
          <span className="terminal-dot bg-success"></span>
          <span className="text-text-secondary text-sm font-display ml-2">
            SISTEMA QUIZ
          </span>
        </div>
        <div className="terminal-body text-center flex flex-col gap-6">
          <div>
            <h1 className="font-display text-3xl text-accent-gold mb-2">
              🕐 DIPARTIMENTO DEL TEMPO
            </h1>
            <p className="text-text-secondary">
              Quiz: I Ricordi del Tempo
            </p>
          </div>

          {/* Modalità Quiz */}
          <div className="bg-bg-secondary border border-border-custom rounded-lg p-4 text-left">
            <h3 className="text-accent-gold font-display text-sm mb-3">
              🎯 QUIZ 2025
            </h3>
            <p className="text-text-secondary text-sm mb-3">
              10 domande di cultura generale e logica
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a href="?admin=true" className="btn-primary text-center block text-sm">
                Admin Quiz
              </a>
              <a href="?team=1" className="btn-secondary text-center block text-sm">
                Test Squadra
              </a>
            </div>
          </div>

          {/* Modalità Interrogatorio */}
          <div className="bg-bg-secondary border border-accent-interrogatorio rounded-lg p-4 text-left">
            <h3 className="text-accent-interrogatorio font-display text-sm mb-3">
              🔍 INTERROGATORIO LAMPO
            </h3>
            <p className="text-text-secondary text-sm mb-3">
              10 domande Vero/Falso sui dossier dei sospettati
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a href="?admin=true&mode=interrogatorio" className="btn-interrogatorio text-center block text-sm">
                Admin Interr.
              </a>
              <a href="?team=1&mode=interrogatorio" className="btn-secondary text-center block text-sm">
                Test Squadra
              </a>
            </div>
          </div>

          <p className="text-text-secondary text-xs">
            Versione 1.1.0 • Capodanno 2025
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
