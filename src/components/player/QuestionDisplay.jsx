import { questions, TIMER_SECONDS } from '../../data/questions';
import { interrogatorioQuestions, INTERROGATORIO_TIMER } from '../../data/interrogatorioQuestions';
import { TimerCompact } from '../shared/Timer';
import DifficultyStars from '../shared/DifficultyStars';

export default function QuestionDisplay({
  questionIndex,
  startTime,
  isPaused,
  children,
  mode = 'quiz'
}) {
  const isInterrogatorio = mode === 'interrogatorio';
  const questionList = isInterrogatorio ? interrogatorioQuestions : questions;
  const timerDuration = isInterrogatorio ? INTERROGATORIO_TIMER : TIMER_SECONDS;
  const question = questionList[questionIndex];

  if (!question) return null;

  return (
    <div className={`terminal-card max-w-2xl mx-auto ${isInterrogatorio ? 'border-accent-interrogatorio' : ''}`}>
      {/* Header */}
      <div className="terminal-header justify-between">
        <div className="flex items-center gap-2">
          <span className={`terminal-dot ${isInterrogatorio ? 'bg-accent-interrogatorio' : 'bg-accent-gold'}`}></span>
          <span className="terminal-dot bg-accent-cyan"></span>
          <span className="terminal-dot bg-success"></span>
          <span className="text-text-secondary text-sm font-display ml-2">
            DOMANDA {questionIndex + 1} DI {questionList.length}
          </span>
        </div>
        <TimerCompact startTime={startTime} isPaused={isPaused} duration={timerDuration} />
      </div>

      {/* Question Body */}
      <div className="terminal-body flex flex-col gap-6">
        {/* Question Text */}
        <div className="text-center">
          <p className="text-text-primary text-xl md:text-2xl leading-relaxed">
            {question.text}
          </p>
        </div>

        {/* Answer Input (passed as children) */}
        {children}

        {/* Question Info */}
        <div className="flex items-center justify-between text-sm text-text-secondary border-t border-border-custom pt-4">
          {isInterrogatorio ? (
            <>
              <div className="flex items-center gap-2">
                <DifficultyStars level={question.difficulty} />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent-interrogatorio font-display font-bold">1</span>
                <span>PUNTO</span>
              </div>
            </>
          ) : (
            <>
              {question.hint && (
                <div className="flex items-center gap-2">
                  <span className="text-accent-gold">💡</span>
                  <span className="italic">{question.hint}</span>
                </div>
              )}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-accent-gold font-display font-bold">
                  {question.points}
                </span>
                <span>PUNT{question.points > 1 ? 'I' : 'O'}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
