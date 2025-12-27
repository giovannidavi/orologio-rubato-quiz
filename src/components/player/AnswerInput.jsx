import { useState } from 'react';
import { questions } from '../../data/questions';
import { interrogatorioQuestions } from '../../data/interrogatorioQuestions';

export default function AnswerInput({
  questionIndex,
  onSubmit,
  disabled = false,
  mode = 'quiz'
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [textAnswer, setTextAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isInterrogatorio = mode === 'interrogatorio';
  const questionList = isInterrogatorio ? interrogatorioQuestions : questions;
  const question = questionList[questionIndex];

  if (!question) return null;

  const handleSubmit = async () => {
    if (submitting || disabled) return;

    let answer;
    if (isInterrogatorio) {
      answer = selectedOption; // boolean
    } else if (question.type === 'multiple') {
      answer = selectedOption;
    } else {
      answer = textAnswer.trim();
    }

    if (answer === null || answer === undefined || answer === '') return;

    setSubmitting(true);
    try {
      await onSubmit(answer);
    } catch (error) {
      console.error('Error submitting answer:', error);
      setSubmitting(false);
    }
  };

  const handleBooleanAnswer = async (value) => {
    if (submitting || disabled) return;
    setSelectedOption(value);

    setSubmitting(true);
    try {
      await onSubmit(value);
    } catch (error) {
      console.error('Error submitting answer:', error);
      setSubmitting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Interrogatorio: Vero/Falso buttons
  if (isInterrogatorio) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => handleBooleanAnswer(true)}
            disabled={disabled || submitting}
            className={`
              px-8 py-4 rounded-lg font-display font-bold text-xl
              transition-all duration-300 transform hover:scale-105
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
              ${selectedOption === true
                ? 'bg-success text-bg-primary shadow-glow-success'
                : 'bg-success/20 border-2 border-success text-success hover:bg-success hover:text-bg-primary'
              }
            `}
          >
            ✓ VERO
          </button>
          <button
            onClick={() => handleBooleanAnswer(false)}
            disabled={disabled || submitting}
            className={`
              px-8 py-4 rounded-lg font-display font-bold text-xl
              transition-all duration-300 transform hover:scale-105
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
              ${selectedOption === false
                ? 'bg-error text-white shadow-glow-error'
                : 'bg-error/20 border-2 border-error text-error hover:bg-error hover:text-white'
              }
            `}
          >
            ✗ FALSO
          </button>
        </div>
        {submitting && (
          <p className="text-center text-text-secondary text-sm animate-pulse">
            Invio in corso...
          </p>
        )}
      </div>
    );
  }

  // Quiz normale: scelta multipla
  if (question.type === 'multiple') {
    const isSubmitDisabled = disabled || submitting || !selectedOption;

    return (
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !disabled && setSelectedOption(option)}
              disabled={disabled}
              className={`
                option-button
                ${selectedOption === option ? 'selected' : ''}
              `}
            >
              <span className="text-accent-gold font-display mr-3">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitDisabled}
          className="btn-primary w-full"
        >
          {submitting ? 'Invio...' : 'INVIA RISPOSTA'}
        </button>
      </div>
    );
  }

  // Quiz normale: risposta aperta
  const isSubmitDisabled = disabled || submitting || !textAnswer.trim();

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <input
          type="text"
          value={textAnswer}
          onChange={(e) => setTextAnswer(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Scrivi la tua risposta..."
          disabled={disabled}
          autoFocus
          className="input-field text-lg py-4"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isSubmitDisabled}
        className="btn-primary w-full"
      >
        {submitting ? 'Invio...' : 'INVIA RISPOSTA'}
      </button>
    </div>
  );
}
