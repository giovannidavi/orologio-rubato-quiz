export default function WaitingScreen({ teamName, message, mode = 'quiz' }) {
  const isInterrogatorio = mode === 'interrogatorio';
  const defaultMessage = isInterrogatorio
    ? "In attesa che l'interrogatorio inizi..."
    : "In attesa che il quiz inizi...";

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="mb-8">
        <div className="spinner mx-auto mb-4"></div>
        <h2 className={`font-display text-2xl mb-2 ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
          {teamName}
        </h2>
        <p className="text-text-secondary text-lg">
          {message || defaultMessage}
        </p>
      </div>

      <div className={`terminal-card max-w-md w-full ${isInterrogatorio ? 'border-accent-interrogatorio' : ''}`}>
        <div className="terminal-header">
          <span className={`terminal-dot ${isInterrogatorio ? 'bg-accent-interrogatorio' : 'bg-accent-gold'}`}></span>
          <span className="terminal-dot bg-accent-cyan"></span>
          <span className="terminal-dot bg-success"></span>
          <span className="text-text-secondary text-sm font-display ml-2">
            ISTRUZIONI
          </span>
        </div>
        <div className="terminal-body text-left flex flex-col gap-3 text-text-secondary text-sm">
          {isInterrogatorio ? (
            <>
              <p>
                <span className="text-accent-interrogatorio">1.</span> Avrete <span className="text-accent-cyan">15 secondi</span> per rispondere ad ogni domanda
              </p>
              <p>
                <span className="text-accent-interrogatorio">2.</span> Le domande sono tutte <span className="text-accent-cyan">Vero o Falso</span>
              </p>
              <p>
                <span className="text-accent-interrogatorio">3.</span> Ogni risposta corretta vale <span className="text-accent-cyan">1 punto</span>
              </p>
              <p>
                <span className="text-accent-interrogatorio">4.</span> Le domande riguardano i dossier dei sospettati!
              </p>
            </>
          ) : (
            <>
              <p>
                <span className="text-accent-gold">1.</span> Avrete <span className="text-accent-cyan">45 secondi</span> per rispondere ad ogni domanda
              </p>
              <p>
                <span className="text-accent-gold">2.</span> Le domande possono essere a <span className="text-accent-cyan">scelta multipla</span> o <span className="text-accent-cyan">risposta aperta</span>
              </p>
              <p>
                <span className="text-accent-gold">3.</span> Chi risponde correttamente più velocemente è in vantaggio in caso di parità
              </p>
              <p>
                <span className="text-accent-gold">4.</span> Tenete il telefono in mano e preparatevi!
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
