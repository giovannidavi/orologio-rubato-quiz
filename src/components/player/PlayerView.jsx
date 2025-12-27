import { useState, useEffect, useCallback } from 'react';
import TeamLogin from './TeamLogin';
import WaitingScreen from './WaitingScreen';
import QuestionDisplay from './QuestionDisplay';
import AnswerInput from './AnswerInput';
import ResultScreen from './ResultScreen';
import { ScoreboardCompact } from '../shared/Scoreboard';
import { FinalPodium } from '../shared/Scoreboard';
import { questions, TIMER_SECONDS } from '../../data/questions';
import { interrogatorioQuestions, INTERROGATORIO_TIMER, INTERROGATORIO_POINTS } from '../../data/interrogatorioQuestions';
import { checkAnswer, calculateScore } from '../../utils/answerValidation';
import {
  subscribeToQuiz,
  subscribeToTeams,
  submitAnswer,
  getTeamAnswer,
  QUIZ_STATUS
} from '../../firebase/database';

export default function PlayerView({ teamNumber, mode = 'quiz' }) {
  const isInterrogatorio = mode === 'interrogatorio';
  const questionList = isInterrogatorio ? interrogatorioQuestions : questions;
  const timerDuration = isInterrogatorio ? INTERROGATORIO_TIMER : TIMER_SECONDS;

  const teamId = `team${teamNumber}`;
  const [confirmed, setConfirmed] = useState(false);
  const [quizState, setQuizState] = useState(null);
  const [teams, setTeams] = useState({});
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);

  const team = teams[teamId];
  const teamName = team?.name || `Squadra ${teamNumber}`;

  // Subscribe to Firebase data
  useEffect(() => {
    const unsubQuiz = subscribeToQuiz(setQuizState, mode);
    const unsubTeams = subscribeToTeams(setTeams, mode);

    return () => {
      unsubQuiz();
      unsubTeams();
    };
  }, [mode]);

  // Check if already answered when question changes
  useEffect(() => {
    if (quizState?.currentQuestion >= 0) {
      setTimeExpired(false); // Reset time expired for new question
      getTeamAnswer(quizState.currentQuestion, teamId, mode).then(answer => {
        if (answer) {
          setCurrentAnswer(answer);
          setHasAnswered(true);
        } else {
          setCurrentAnswer(null);
          setHasAnswered(false);
        }
      });
    }
  }, [quizState?.currentQuestion, teamId, mode]);

  // Timer check - auto submit when time expires
  useEffect(() => {
    if (!quizState?.questionStartTime || hasAnswered || timeExpired) return;
    if (quizState.status !== QUIZ_STATUS.QUESTION) return;

    const checkTimer = setInterval(() => {
      const elapsed = (Date.now() - quizState.questionStartTime) / 1000;
      if (elapsed >= timerDuration) {
        setTimeExpired(true);
        clearInterval(checkTimer);
      }
    }, 500);

    return () => clearInterval(checkTimer);
  }, [quizState?.questionStartTime, quizState?.status, hasAnswered, timeExpired, timerDuration]);

  // Vibrate on new question
  useEffect(() => {
    if (quizState?.status === QUIZ_STATUS.QUESTION && !hasAnswered) {
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
      }
    }
  }, [quizState?.currentQuestion, hasAnswered]);

  const handleSubmitAnswer = useCallback(async (answer) => {
    if (hasAnswered || quizState?.currentQuestion < 0) return;

    const questionIndex = quizState.currentQuestion;
    const question = questionList[questionIndex];
    const timeElapsed = (Date.now() - quizState.questionStartTime) / 1000;

    let result;
    if (isInterrogatorio) {
      // For interrogatorio, simple true/false check
      const isCorrect = answer === question.correctAnswer;
      result = {
        correct: isCorrect,
        points: isCorrect ? INTERROGATORIO_POINTS : 0
      };
    } else {
      result = calculateScore(question, answer, timeElapsed);
    }

    await submitAnswer(
      questionIndex,
      teamId,
      answer,
      timeElapsed,
      result.correct,
      result.points,
      mode
    );

    setCurrentAnswer({
      answer,
      timeElapsed,
      correct: result.correct,
      points: result.points
    });
    setHasAnswered(true);
  }, [hasAnswered, quizState, teamId, questionList, isInterrogatorio, mode]);

  // Auto-submit when time expires
  useEffect(() => {
    if (timeExpired && !hasAnswered && quizState?.currentQuestion >= 0) {
      // For interrogatorio, submit null (neither true nor false), for quiz submit text
      handleSubmitAnswer(isInterrogatorio ? null : '(tempo scaduto)');
    }
  }, [timeExpired, hasAnswered, quizState?.currentQuestion, handleSubmitAnswer, isInterrogatorio]);

  // Login confirmation
  if (!confirmed) {
    return (
      <TeamLogin
        teamId={teamId}
        teamName={teamName}
        onConfirm={() => setConfirmed(true)}
        mode={mode}
      />
    );
  }

  // Render based on quiz state
  const renderContent = () => {
    if (!quizState) {
      return <WaitingScreen teamName={teamName} message="Connessione in corso..." mode={mode} />;
    }

    switch (quizState.status) {
      case QUIZ_STATUS.WAITING:
      case QUIZ_STATUS.ACTIVE:
        return <WaitingScreen teamName={teamName} mode={mode} />;

      case QUIZ_STATUS.PAUSED:
        return (
          <WaitingScreen
            teamName={teamName}
            message={isInterrogatorio ? "Interrogatorio in pausa..." : "Quiz in pausa... Attendi che riprenda."}
            mode={mode}
          />
        );

      case QUIZ_STATUS.QUESTION:
        if (hasAnswered) {
          return (
            <ResultScreen
              questionIndex={quizState.currentQuestion}
              answer={currentAnswer?.answer}
              showResult={false}
              timeElapsed={currentAnswer?.timeElapsed}
              mode={mode}
            />
          );
        }
        if (timeExpired) {
          return (
            <div className={`terminal-card max-w-lg mx-auto text-center ${isInterrogatorio ? 'border-accent-interrogatorio' : ''}`}>
              <div className="terminal-header justify-center">
                <span className="text-error font-display">TEMPO SCADUTO</span>
              </div>
              <div className="terminal-body flex flex-col gap-4">
                <div className="text-5xl mb-4">⏱️</div>
                <p className="text-text-secondary text-lg">
                  Il tempo per rispondere è terminato!
                </p>
                <div className="spinner mx-auto"></div>
              </div>
            </div>
          );
        }
        return (
          <QuestionDisplay
            questionIndex={quizState.currentQuestion}
            startTime={quizState.questionStartTime}
            isPaused={quizState.isPaused}
            mode={mode}
          >
            <AnswerInput
              questionIndex={quizState.currentQuestion}
              onSubmit={handleSubmitAnswer}
              disabled={hasAnswered || timeExpired}
              mode={mode}
            />
          </QuestionDisplay>
        );

      case QUIZ_STATUS.REVEAL:
        return (
          <ResultScreen
            questionIndex={quizState.currentQuestion}
            answer={currentAnswer?.answer}
            showResult={true}
            isCorrect={currentAnswer?.correct || false}
            points={currentAnswer?.points || 0}
            timeElapsed={currentAnswer?.timeElapsed || 0}
            mode={mode}
          />
        );

      case QUIZ_STATUS.FINISHED:
        return (
          <div className="flex flex-col gap-6">
            <div className="text-center">
              <h2 className={`font-display text-3xl mb-2 ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
                {isInterrogatorio ? '🔍 INTERROGATORIO TERMINATO 🔍' : '🏆 QUIZ TERMINATO 🏆'}
              </h2>
              <p className="text-text-secondary">
                Grazie per aver partecipato!
              </p>
            </div>
            <FinalPodium teams={teams} />
          </div>
        );

      default:
        return <WaitingScreen teamName={teamName} mode={mode} />;
    }
  };

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`font-display text-lg ${isInterrogatorio ? 'text-accent-interrogatorio' : 'text-accent-gold'}`}>
              {teamName}
            </h1>
            <p className="text-text-secondary text-xs">
              {isInterrogatorio ? 'Interrogatorio Lampo' : 'Dipartimento del Tempo'}
            </p>
          </div>
          {team && (
            <ScoreboardCompact teams={teams} currentTeam={teamId} />
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
}
