import { useMemo } from 'react';
import { formatTime } from '../../utils/answerValidation';

export default function AnswerMonitor({ answers, teams, questionIndex, showCorrectAnswer, mode = 'quiz' }) {
  const isInterrogatorio = mode === 'interrogatorio';
  const teamIds = ['team1', 'team2', 'team3', 'team4'];

  const answerData = useMemo(() => {
    return teamIds.map(teamId => {
      const team = teams[teamId];
      const answer = answers?.[teamId];

      return {
        teamId,
        teamName: team?.name || teamId,
        hasAnswered: !!answer,
        answer: answer?.answer || null,
        timeElapsed: answer?.timeElapsed || null,
        correct: answer?.correct || false,
        points: answer?.points || 0
      };
    });
  }, [answers, teams]);

  const answeredCount = answerData.filter(a => a.hasAnswered).length;

  return (
    <div className="terminal-card">
      <div className="terminal-header">
        <span className="terminal-dot bg-accent-gold"></span>
        <span className="terminal-dot bg-accent-cyan"></span>
        <span className="terminal-dot bg-success"></span>
        <span className="text-text-secondary text-sm font-display ml-2">
          MONITOR RISPOSTE
        </span>
        <span className="ml-auto text-accent-cyan text-sm font-mono">
          {answeredCount}/4 risposte
        </span>
      </div>
      <div className="terminal-body">
        {questionIndex < 0 ? (
          <p className="text-text-secondary text-center py-4">
            In attesa dell'inizio del quiz...
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {answerData.map((data, index) => (
              <div
                key={data.teamId}
                className={`
                  flex items-center justify-between p-3 rounded-lg border-2
                  transition-all duration-300
                  ${data.hasAnswered
                    ? showCorrectAnswer
                      ? data.correct
                        ? 'bg-success/10 border-success'
                        : 'bg-error/10 border-error'
                      : 'bg-accent-cyan/10 border-accent-cyan'
                    : 'bg-bg-secondary border-border-custom opacity-50'
                  }
                  ${data.hasAnswered ? 'answer-new' : ''}
                `}
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    font-display font-bold
                    ${data.hasAnswered
                      ? showCorrectAnswer
                        ? data.correct
                          ? 'bg-success text-bg-primary'
                          : 'bg-error text-white'
                        : 'bg-accent-cyan text-bg-primary'
                      : 'bg-bg-card text-text-secondary'
                    }
                  `}>
                    {data.hasAnswered
                      ? showCorrectAnswer
                        ? data.correct ? '✓' : '✗'
                        : '•'
                      : index + 1
                    }
                  </div>

                  <div>
                    <div className="font-mono text-text-primary">
                      {data.teamName}
                    </div>
                    {data.hasAnswered && (
                      <div className="text-sm text-text-secondary">
                        Tempo: {formatTime(data.timeElapsed, true)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  {data.hasAnswered ? (
                    <>
                      {showCorrectAnswer ? (
                        <div className={`
                          font-mono text-sm
                          ${data.correct ? 'text-success' : 'text-error'}
                        `}>
                          {isInterrogatorio
                            ? (data.answer === true ? '✓ VERO' : data.answer === false ? '✗ FALSO' : `"${data.answer}"`)
                            : `"${data.answer}"`
                          }
                          <span className="ml-2 font-display">
                            {data.correct ? `+${data.points}` : '+0'}
                          </span>
                        </div>
                      ) : (
                        <div className={`font-mono text-sm ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-cyan'}`}>
                          Risposta ricevuta
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-text-secondary text-sm animate-pulse">
                      In attesa...
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
