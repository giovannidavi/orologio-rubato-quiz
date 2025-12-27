export default function TeamLogin({ teamId, teamName, onConfirm, mode = 'quiz' }) {
  const isInterrogatorio = mode === 'interrogatorio';

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className={`terminal-card max-w-md w-full ${isInterrogatorio ? 'border-accent-interrogatorio' : ''}`}>
        <div className="terminal-header">
          <span className={`terminal-dot ${isInterrogatorio ? 'bg-accent-interrogatorio' : 'bg-accent-gold'}`}></span>
          <span className="terminal-dot bg-accent-cyan"></span>
          <span className="terminal-dot bg-success"></span>
          <span className="text-text-secondary text-sm font-display ml-2">
            IDENTIFICAZIONE
          </span>
        </div>
        <div className="terminal-body text-center">
          <div className="mb-6">
            <h1 className={`font-display text-3xl mb-2 ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
              {isInterrogatorio ? '🔍 INTERROGATORIO LAMPO' : '🕐 DIPARTIMENTO DEL TEMPO'}
            </h1>
            <p className="text-text-secondary">
              {isInterrogatorio ? 'Vero o Falso sui dossier' : 'Quiz: I Ricordi del Tempo'}
            </p>
          </div>

          <div className={`bg-bg-secondary border-2 rounded-lg p-6 mb-6 ${isInterrogatorio ? 'border-accent-interrogatorio' : 'border-accent-gold'}`}>
            <p className="text-text-secondary text-sm mb-2">Sei nella squadra:</p>
            <h2 className={`font-display text-2xl ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
              {teamName || `Squadra ${teamId}`}
            </h2>
          </div>

          <button
            onClick={onConfirm}
            className={isInterrogatorio ? 'btn-interrogatorio w-full' : 'btn-primary w-full'}
          >
            CONFERMA E ENTRA
          </button>

          <p className="text-text-secondary text-xs mt-4">
            Team ID: {teamId}
          </p>
        </div>
      </div>
    </div>
  );
}
