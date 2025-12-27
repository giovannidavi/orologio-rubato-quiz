import Scoreboard, { FinalPodium } from '../shared/Scoreboard';
import { exportResults, resetQuiz } from '../../firebase/database';
import { useState } from 'react';

export default function LiveScoreboard({ teams, showFinal = false }) {
  const [exporting, setExporting] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const data = await exportResults();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `quiz-results-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting results:', error);
      alert('Errore nell\'esportazione');
    } finally {
      setExporting(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('Sei sicuro di voler resettare il quiz? Tutti i dati verranno cancellati.')) {
      return;
    }

    setResetting(true);
    try {
      await resetQuiz();
      window.location.reload();
    } catch (error) {
      console.error('Error resetting quiz:', error);
      alert('Errore nel reset');
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {showFinal ? (
        <FinalPodium teams={teams} />
      ) : (
        <Scoreboard teams={teams} />
      )}

      <div className="flex gap-3 justify-center">
        <button
          onClick={handleExport}
          disabled={exporting}
          className="btn-secondary text-sm px-4 py-2"
        >
          {exporting ? 'Esportazione...' : '📥 Esporta JSON'}
        </button>
        <button
          onClick={handleReset}
          disabled={resetting}
          className="btn-danger text-sm px-4 py-2"
        >
          {resetting ? 'Reset...' : '🔄 Reset Quiz'}
        </button>
      </div>
    </div>
  );
}
