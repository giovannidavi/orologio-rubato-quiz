import { useState, useEffect } from 'react';
import TeamSetup from './TeamSetup';
import QuestionControl from './QuestionControl';
import AnswerMonitor from './AnswerMonitor';
import LiveScoreboard from './LiveScoreboard';
import { ADMIN_PASSWORD } from '../../data/questions';
import {
  subscribeToQuiz,
  subscribeToTeams,
  subscribeToAnswers,
  showQuestion,
  revealAnswer,
  togglePause,
  endQuiz,
  initializeQuiz,
  QUIZ_STATUS
} from '../../firebase/database';

export default function AdminPanel({ mode = 'quiz' }) {
  const isInterrogatorio = mode === 'interrogatorio';
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  const [step, setStep] = useState('setup'); // setup | control
  const [quizState, setQuizState] = useState(null);
  const [teams, setTeams] = useState({});
  const [answers, setAnswers] = useState({});

  // Subscribe to Firebase data
  useEffect(() => {
    if (!isAuthenticated) return;

    const unsubQuiz = subscribeToQuiz(setQuizState, mode);
    const unsubTeams = subscribeToTeams(setTeams, mode);

    return () => {
      unsubQuiz();
      unsubTeams();
    };
  }, [isAuthenticated, mode]);

  // Subscribe to answers for current question
  useEffect(() => {
    if (!isAuthenticated || !quizState || quizState.currentQuestion < 0) return;

    const unsubAnswers = subscribeToAnswers(
      quizState.currentQuestion,
      setAnswers,
      mode
    );

    return () => unsubAnswers();
  }, [isAuthenticated, quizState?.currentQuestion, mode]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleSetupComplete = async () => {
    await initializeQuiz(mode);
    setStep('control');
  };

  const handleShowQuestion = async (index) => {
    setAnswers({});
    await showQuestion(index, mode);
  };

  const handleRevealAnswer = async () => {
    await revealAnswer(mode);
  };

  const handlePause = async (isPaused) => {
    await togglePause(isPaused, mode);
  };

  const handleEndQuiz = async () => {
    await endQuiz(mode);
  };

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="terminal-card max-w-md w-full">
          <div className="terminal-header">
            <span className="terminal-dot bg-accent-gold"></span>
            <span className="terminal-dot bg-accent-cyan"></span>
            <span className="terminal-dot bg-success"></span>
            <span className="text-text-secondary text-sm font-display ml-2">
              ACCESSO ADMIN
            </span>
          </div>
          <div className="terminal-body">
            <div className="text-center mb-6">
              <h1 className={`font-display text-2xl mb-2 ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
                {isInterrogatorio ? '🔍 INTERROGATORIO LAMPO' : '🕐 DIPARTIMENTO DEL TEMPO'}
              </h1>
              <p className="text-text-secondary text-sm">
                {isInterrogatorio ? 'Pannello di Controllo Interrogatorio' : 'Pannello di Controllo Quiz'}
              </p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div>
                <label className="text-text-secondary text-sm block mb-2">
                  Password Admin
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Inserisci la password..."
                  className={`input-field ${passwordError ? 'border-error' : ''}`}
                  autoFocus
                />
                {passwordError && (
                  <p className="text-error text-sm mt-2">Password errata</p>
                )}
              </div>

              <button type="submit" className="btn-primary w-full">
                Accedi
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const isQuizFinished = quizState?.status === QUIZ_STATUS.FINISHED;

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`font-display text-2xl ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
              {isInterrogatorio ? '🔍 INTERROGATORIO LAMPO' : '🕐 PANNELLO ADMIN'}
            </h1>
            <p className="text-text-secondary text-sm">
              {isInterrogatorio ? 'Dipartimento del Tempo - Interrogatorio' : 'Dipartimento del Tempo - Quiz Master'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`
              px-3 py-1 rounded-full text-xs font-display
              ${quizState?.status === QUIZ_STATUS.WAITING
                ? 'bg-text-secondary/20 text-text-secondary'
                : quizState?.status === QUIZ_STATUS.FINISHED
                ? 'bg-accent-gold/20 text-accent-gold'
                : 'bg-success/20 text-success'
              }
            `}>
              {quizState?.status?.toUpperCase() || 'LOADING'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {step === 'setup' && !quizState?.currentQuestion && quizState?.currentQuestion !== 0 ? (
          <TeamSetup onComplete={handleSetupComplete} mode={mode} />
        ) : isQuizFinished ? (
          <div className="flex flex-col gap-6">
            <div className="text-center">
              <h2 className="font-display text-3xl text-accent-gold mb-2">
                🏆 QUIZ TERMINATO 🏆
              </h2>
              <p className="text-text-secondary">
                Ecco la classifica finale!
              </p>
            </div>
            <LiveScoreboard teams={teams} showFinal={true} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left column - Question Control */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <QuestionControl
                quizState={quizState}
                onShowQuestion={handleShowQuestion}
                onRevealAnswer={handleRevealAnswer}
                onNextQuestion={handleShowQuestion}
                onPause={handlePause}
                onEndQuiz={handleEndQuiz}
                mode={mode}
              />
              <AnswerMonitor
                answers={answers}
                teams={teams}
                questionIndex={quizState?.currentQuestion ?? -1}
                showCorrectAnswer={quizState?.showCorrectAnswer}
                mode={mode}
              />
            </div>

            {/* Right column - Scoreboard */}
            <div>
              <LiveScoreboard teams={teams} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
