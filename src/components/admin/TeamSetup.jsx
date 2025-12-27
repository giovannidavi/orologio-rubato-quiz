import { useState } from 'react';
import QRCode from 'react-qr-code';
import { initializeTeams, copyTeamsToInterrogatorio } from '../../firebase/database';

export default function TeamSetup({ onComplete, mode = 'quiz' }) {
  const isInterrogatorio = mode === 'interrogatorio';
  const [teamNames, setTeamNames] = useState(['', '', '', '']);
  const [showQRCodes, setShowQRCodes] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleNameChange = (index, value) => {
    const newNames = [...teamNames];
    newNames[index] = value;
    setTeamNames(newNames);
  };

  const handleSaveTeams = async () => {
    setSaving(true);
    try {
      if (isInterrogatorio) {
        // For interrogatorio, copy teams from quiz mode
        await copyTeamsToInterrogatorio();
      } else {
        await initializeTeams(teamNames, mode);
      }
      setShowQRCodes(true);
    } catch (error) {
      console.error('Error saving teams:', error);
      alert('Errore nel salvare le squadre');
    } finally {
      setSaving(false);
    }
  };

  const getTeamUrl = (teamNumber) => {
    const baseUrl = window.location.origin + window.location.pathname;
    if (isInterrogatorio) {
      return `${baseUrl}?team=${teamNumber}&mode=interrogatorio`;
    }
    return `${baseUrl}?team=${teamNumber}`;
  };

  const handleStartQuiz = () => {
    onComplete?.();
  };

  return (
    <div className={`terminal-card max-w-4xl mx-auto ${isInterrogatorio ? 'border-accent-interrogatorio' : ''}`}>
      <div className="terminal-header">
        <span className={`terminal-dot ${isInterrogatorio ? 'bg-accent-interrogatorio' : 'bg-accent-gold'}`}></span>
        <span className="terminal-dot bg-accent-cyan"></span>
        <span className="terminal-dot bg-success"></span>
        <span className="text-text-secondary text-sm font-display ml-2">
          {isInterrogatorio ? 'SETUP INTERROGATORIO' : 'SETUP SQUADRE'}
        </span>
      </div>
      <div className="terminal-body">
        {!showQRCodes ? (
          <div className="flex flex-col gap-6">
            {isInterrogatorio ? (
              <>
                <p className="text-text-secondary mb-4">
                  Le squadre verranno copiate dalla modalità Quiz principale.
                  Genera i nuovi QR Code per l'Interrogatorio Lampo:
                </p>
                <div className="flex justify-center pt-4">
                  <button
                    onClick={handleSaveTeams}
                    disabled={saving}
                    className="btn-interrogatorio"
                  >
                    {saving ? 'Caricamento...' : 'Genera QR Code Interrogatorio'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-text-secondary mb-4">
                  Inserisci i nomi delle 4 squadre partecipanti:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {teamNames.map((name, index) => (
                    <div key={index} className="flex flex-col gap-2">
                      <label className="text-accent-gold font-display text-sm">
                        SQUADRA {index + 1}
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => handleNameChange(index, e.target.value)}
                        placeholder={`Nome Squadra ${index + 1}`}
                        className="input-field"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleSaveTeams}
                    disabled={saving}
                    className="btn-primary"
                  >
                    {saving ? 'Salvataggio...' : 'Salva e Genera QR Code'}
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <p className="text-text-secondary mb-4">
              {isInterrogatorio
                ? 'Fai scannerizzare questi QR code alle squadre per l\'Interrogatorio Lampo:'
                : 'Fai scannerizzare questi QR code alle squadre per farle accedere al quiz:'
              }
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`bg-bg-secondary border rounded-lg p-4 text-center ${isInterrogatorio ? 'border-accent-interrogatorio' : 'border-border-custom'}`}
                >
                  <h3 className={`font-display text-sm mb-3 ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
                    {teamNames[index] || `Squadra ${index + 1}`}
                  </h3>
                  <div className="bg-white p-2 rounded inline-block">
                    <QRCode
                      value={getTeamUrl(index + 1)}
                      size={120}
                      level="M"
                    />
                  </div>
                  <p className="text-text-secondary text-xs mt-2 break-all">
                    ?team={index + 1}{isInterrogatorio ? '&mode=interrogatorio' : ''}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              {!isInterrogatorio && (
                <button
                  onClick={() => setShowQRCodes(false)}
                  className="btn-secondary"
                >
                  Modifica Nomi
                </button>
              )}
              <button
                onClick={handleStartQuiz}
                className={isInterrogatorio ? 'btn-interrogatorio ml-auto' : 'btn-success'}
              >
                {isInterrogatorio ? 'Procedi all\'Interrogatorio' : 'Procedi al Quiz'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
