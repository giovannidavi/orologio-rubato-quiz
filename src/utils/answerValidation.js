/**
 * Normalize an answer for comparison
 * - Converts to lowercase
 * - Removes punctuation
 * - Normalizes whitespace
 * - Removes accents
 */
export function normalizeAnswer(answer) {
  if (!answer || typeof answer !== 'string') return '';

  return answer
    .toLowerCase()
    .trim()
    // Rimuovi punteggiatura
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"°]/g, "")
    // Normalizza spazi multipli
    .replace(/\s+/g, " ")
    // Rimuovi accenti
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Check if user answer matches the correct answer(s)
 */
export function checkAnswer(userAnswer, question) {
  const normalized = normalizeAnswer(userAnswer);

  if (!normalized) return false;

  if (question.type === "multiple") {
    return normalizeAnswer(question.correctAnswer) === normalized;
  }

  // Per risposte aperte, controlla nel pool di risposte accettate
  return question.correctAnswers.some(correct =>
    normalizeAnswer(correct) === normalized
  );
}

/**
 * Calculate score for an answer
 */
export function calculateScore(question, answer, timeElapsed) {
  const isCorrect = checkAnswer(answer, question);

  if (!isCorrect) {
    return {
      points: 0,
      correct: false,
      timeElapsed
    };
  }

  return {
    points: question.points,
    correct: true,
    timeElapsed
  };
}

/**
 * Sort teams by score (descending) and time (ascending as tiebreaker)
 */
export function sortTeams(teams) {
  return Object.entries(teams)
    .map(([id, data]) => ({ id, ...data }))
    .sort((a, b) => {
      // Prima per punteggio (decrescente)
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      // Poi per tempo totale (crescente) - chi ha risposto più velocemente vince
      return a.totalTime - b.totalTime;
    });
}

/**
 * Format time in mm:ss or ss.ms format
 */
export function formatTime(seconds, showDecimals = false) {
  if (typeof seconds !== 'number' || isNaN(seconds)) return '00:00';

  if (showDecimals) {
    return seconds.toFixed(1) + 's';
  }

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format total time as "Xm Ys"
 */
export function formatTotalTime(seconds) {
  if (typeof seconds !== 'number' || isNaN(seconds)) return '0s';

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
}

/**
 * Get position suffix (1° = 1st, 2° = 2nd, etc)
 */
export function getPositionSuffix(position) {
  return `${position}°`;
}

/**
 * Get questions link based on position
 */
export function getQuestionsForPosition(position) {
  const questionsMap = {
    1: 4,
    2: 3,
    3: 2,
    4: 1
  };
  return questionsMap[position] || 1;
}
