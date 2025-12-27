import { questions, TIMER_SECONDS } from '../../data/questions';
import { interrogatorioQuestions, INTERROGATORIO_TIMER } from '../../data/interrogatorioQuestions';
import Timer from '../shared/Timer';
import DifficultyStars from '../shared/DifficultyStars';

export default function QuestionControl({
  quizState,
  currentQuestion,
  onShowQuestion,
  onRevealAnswer,
  onNextQuestion,
  onPause,
  onEndQuiz,
  mode = 'quiz'
}) {
  const isInterrogatorio = mode === 'interrogatorio';
  const questionList = isInterrogatorio ? interrogatorioQuestions : questions;
  const timerDuration = isInterrogatorio ? INTERROGATORIO_TIMER : TIMER_SECONDS;

  const questionIndex = quizState?.currentQuestion ?? -1;
  const isQuestionActive = quizState?.status === 'question';
  const isRevealed = quizState?.status === 'reveal';
  const isPaused = quizState?.isPaused;
  const question = questionIndex >= 0 ? questionList[questionIndex] : null;

  const canShowNext = questionIndex < questionList.length - 1;
  const isLastQuestion = questionIndex === questionList.length - 1;

  return (
    <div className={`terminal-card ${isInterrogatorio ? 'border-accent-interrogatorio' : ''}`}>
      <div className="terminal-header">
        <span className={`terminal-dot ${isInterrogatorio ? 'bg-accent-interrogatorio' : 'bg-accent-gold'}`}></span>
        <span className="terminal-dot bg-accent-cyan"></span>
        <span className="terminal-dot bg-success"></span>
        <span className="text-text-secondary text-sm font-display ml-2">
          {isInterrogatorio ? 'CONTROLLO INTERROGATORIO' : 'CONTROLLO DOMANDE'}
        </span>
      </div>
      <div className="terminal-body flex flex-col gap-6">
        {/* Current Question Info */}
        <div className="bg-bg-secondary border border-border-custom rounded-lg p-4">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-text-secondary text-sm">Domanda corrente:</span>
              <h3 className={`font-display text-xl ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
                {questionIndex >= 0
                  ? `${questionIndex + 1} di ${questionList.length}`
                  : (isInterrogatorio ? 'Interrogatorio non iniziato' : 'Quiz non iniziato')
                }
              </h3>
            </div>
            {isQuestionActive && (
              <Timer
                startTime={quizState?.questionStartTime}
                isPaused={isPaused}
                duration={timerDuration}
              />
            )}
          </div>

          {question && (
            <div className="flex flex-col gap-3">
              <p className="text-text-primary text-lg">
                {question.text}
              </p>

              {/* Interrogatorio: Show Vero/Falso options */}
              {isInterrogatorio && (
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className={`
                    px-3 py-2 rounded border text-sm text-center
                    ${isRevealed && question.correctAnswer === true
                      ? 'bg-success/20 border-success text-success'
                      : 'bg-bg-card border-border-custom text-text-secondary'
                    }
                  `}>
                    ✓ VERO
                  </div>
                  <div className={`
                    px-3 py-2 rounded border text-sm text-center
                    ${isRevealed && question.correctAnswer === false
                      ? 'bg-success/20 border-success text-success'
                      : 'bg-bg-card border-border-custom text-text-secondary'
                    }
                  `}>
                    ✗ FALSO
                  </div>
                </div>
              )}

              {/* Quiz: Multiple choice options */}
              {!isInterrogatorio && question.type === 'multiple' && (
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {question.options.map((option, i) => (
                    <div
                      key={i}
                      className={`
                        px-3 py-2 rounded border text-sm
                        ${isRevealed && option === question.correctAnswer
                          ? 'bg-success/20 border-success text-success'
                          : 'bg-bg-card border-border-custom text-text-secondary'
                        }
                      `}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}

              {/* Quiz: Open answer */}
              {!isInterrogatorio && question.type === 'open' && isRevealed && (
                <div className="bg-success/20 border border-success rounded p-3 mt-3">
                  <span className="text-success text-sm">Risposte accettate: </span>
                  <span className="text-success font-mono">
                    {question.correctAnswers.slice(0, 3).join(', ')}
                    {question.correctAnswers.length > 3 && '...'}
                  </span>
                </div>
              )}

              {/* Question info */}
              <div className="flex items-center gap-4 text-sm text-text-secondary">
                {isInterrogatorio ? (
                  <>
                    <span>Tipo: Vero/Falso</span>
                    <span>•</span>
                    <DifficultyStars level={question.difficulty} />
                    <span>•</span>
                    <span className="text-accent-interrogatorio">1 punto</span>
                  </>
                ) : (
                  <>
                    <span>Tipo: {question.type === 'multiple' ? 'Scelta multipla' : 'Risposta aperta'}</span>
                    <span>•</span>
                    <span className="text-accent-gold">{question.points} punt{question.points > 1 ? 'i' : 'o'}</span>
                  </>
                )}
              </div>

              {/* Source for interrogatorio */}
              {isInterrogatorio && question.source && (
                <div className="text-accent-interrogatorio/70 text-sm italic border-l-2 border-accent-interrogatorio pl-3">
                  📁 {question.source}
                </div>
              )}

              {/* Hint for quiz */}
              {!isInterrogatorio && question.hint && (
                <div className="text-text-secondary text-sm italic">
                  Hint: {question.hint}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {questionIndex < 0 ? (
            <button
              onClick={() => onShowQuestion(0)}
              className={`col-span-2 md:col-span-4 ${isInterrogatorio ? 'btn-interrogatorio' : 'btn-success'}`}
            >
              {isInterrogatorio ? 'Inizia Interrogatorio - Domanda 1' : 'Inizia Quiz - Mostra Domanda 1'}
            </button>
          ) : (
            <>
              {isQuestionActive && !isPaused && (
                <button
                  onClick={() => onPause(true)}
                  className="btn-secondary"
                >
                  ⏸ Pausa
                </button>
              )}

              {isPaused && (
                <button
                  onClick={() => onPause(false)}
                  className="btn-success"
                >
                  ▶ Riprendi
                </button>
              )}

              {isQuestionActive && (
                <button
                  onClick={onRevealAnswer}
                  className="btn-primary"
                >
                  Mostra Risposta
                </button>
              )}

              {isRevealed && canShowNext && (
                <button
                  onClick={() => onNextQuestion(questionIndex + 1)}
                  className="btn-success"
                >
                  Prossima Domanda →
                </button>
              )}

              {isRevealed && isLastQuestion && (
                <button
                  onClick={onEndQuiz}
                  className="btn-primary"
                >
                  Termina Quiz 🏆
                </button>
              )}
            </>
          )}
        </div>

        {/* Progress Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm text-text-secondary">
            <span>Progresso</span>
            <span>{Math.max(0, questionIndex + 1)} / {questionList.length}</span>
          </div>
          <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${isInterrogatorio ? 'bg-accent-interrogatorio' : 'bg-accent-gold'}`}
              style={{
                width: `${((questionIndex + 1) / questionList.length) * 100}%`
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
