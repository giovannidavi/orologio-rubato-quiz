import { questions } from '../../data/questions';
import { interrogatorioQuestions } from '../../data/interrogatorioQuestions';
import { formatTime } from '../../utils/answerValidation';

export default function ResultScreen({
  questionIndex,
  answer,
  showResult = false,
  isCorrect = false,
  points = 0,
  timeElapsed = 0,
  mode = 'quiz'
}) {
  const isInterrogatorio = mode === 'interrogatorio';
  const questionList = isInterrogatorio ? interrogatorioQuestions : questions;
  const question = questionList[questionIndex];

  // Format answer for display
  const formatAnswer = (ans) => {
    if (isInterrogatorio) {
      if (ans === true) return '✓ VERO';
      if (ans === false) return '✗ FALSO';
      return '(nessuna risposta)';
    }
    return ans || '(nessuna risposta)';
  };

  if (!showResult) {
    // Waiting for reveal
    return (
      <div className={`terminal-card max-w-lg mx-auto text-center ${isInterrogatorio ? 'border-accent-interrogatorio' : ''}`}>
        <div className="terminal-header justify-center">
          <span className={`font-display ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-cyan'}`}>RISPOSTA INVIATA</span>
        </div>
        <div className="terminal-body flex flex-col gap-4">
          <div className="text-5xl mb-4">✓</div>
          <p className="text-text-primary text-lg">
            La tua risposta: <span className={`font-bold ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>{formatAnswer(answer)}</span>
          </p>
          <p className="text-text-secondary">
            Tempo: {formatTime(timeElapsed, true)}
          </p>
          <div className="pt-4 border-t border-border-custom">
            <div className="spinner mx-auto mb-3"></div>
            <p className="text-text-secondary text-sm animate-pulse">
              In attesa che il Game Master mostri la risposta corretta...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show result
  return (
    <div className={`
      terminal-card max-w-lg mx-auto text-center
      ${isCorrect
        ? 'border-success shadow-glow-success'
        : 'border-error shadow-glow-error'
      }
    `}>
      <div className={`
        terminal-header justify-center
        ${isCorrect ? 'bg-success/20' : 'bg-error/20'}
      `}>
        <span className={`font-display ${isCorrect ? 'text-success' : 'text-error'}`}>
          {isCorrect ? 'RISPOSTA CORRETTA!' : 'RISPOSTA SBAGLIATA'}
        </span>
      </div>
      <div className="terminal-body flex flex-col gap-4">
        <div className="text-6xl mb-4">
          {isCorrect ? '🎉' : '😔'}
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-text-secondary text-sm">La tua risposta:</p>
          <p className={`
            text-lg font-mono
            ${isCorrect ? 'text-success' : 'text-error'}
          `}>
            {formatAnswer(answer)}
          </p>
        </div>

        {!isCorrect && question && (
          <div className="flex flex-col gap-2 pt-2 border-t border-border-custom">
            <p className="text-text-secondary text-sm">Risposta corretta:</p>
            <p className="text-success text-lg font-mono">
              {isInterrogatorio
                ? (question.correctAnswer === true ? '✓ VERO' : '✗ FALSO')
                : (question.type === 'multiple'
                    ? question.correctAnswer
                    : question.correctAnswers[0]
                  )
              }
            </p>
          </div>
        )}

        {/* Source for interrogatorio */}
        {isInterrogatorio && question?.source && (
          <div className="text-accent-interrogatorio/70 text-sm italic border-l-2 border-accent-interrogatorio pl-3 text-left">
            📁 {question.source}
          </div>
        )}

        <div className={`
          text-4xl font-display font-bold mt-4
          ${isCorrect ? 'text-success' : 'text-text-secondary'}
        `}>
          +{points}
          <span className="text-lg ml-2">{points === 1 ? 'PUNTO' : 'PUNTI'}</span>
        </div>

        <p className="text-text-secondary text-sm">
          Tempo impiegato: {formatTime(timeElapsed, true)}
        </p>
      </div>
    </div>
  );
}
