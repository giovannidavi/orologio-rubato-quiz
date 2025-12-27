import { database } from './config';
import {
  ref,
  set,
  get,
  update,
  onValue,
  off,
  serverTimestamp,
  push
} from 'firebase/database';

// Quiz status management
export const QUIZ_STATUS = {
  WAITING: 'waiting',
  ACTIVE: 'active',
  QUESTION: 'question',
  REVEAL: 'reveal',
  FINISHED: 'finished',
  PAUSED: 'paused'
};

// Helper to get the correct path based on mode
function getBasePath(mode) {
  return mode === 'interrogatorio' ? 'interrogatorio' : 'quiz';
}

function getAnswersPath(mode) {
  return mode === 'interrogatorio' ? 'interrogatorio_answers' : 'answers';
}

function getTeamsPath(mode) {
  return mode === 'interrogatorio' ? 'interrogatorio_teams' : 'teams';
}

// Initialize quiz state
export async function initializeQuiz(mode = 'quiz') {
  const basePath = getBasePath(mode);
  const quizRef = ref(database, basePath);
  await set(quizRef, {
    status: QUIZ_STATUS.WAITING,
    currentQuestion: -1,
    questionStartTime: null,
    showCorrectAnswer: false,
    isPaused: false
  });
  return true;
}

// Get quiz state
export function subscribeToQuiz(callback, mode = 'quiz') {
  const basePath = getBasePath(mode);
  const quizRef = ref(database, basePath);
  onValue(quizRef, (snapshot) => {
    callback(snapshot.val());
  });
  return () => off(quizRef);
}

// Update quiz state
export async function updateQuizState(updates, mode = 'quiz') {
  const basePath = getBasePath(mode);
  const quizRef = ref(database, basePath);
  await update(quizRef, updates);
}

// Start quiz
export async function startQuiz(mode = 'quiz') {
  await updateQuizState({
    status: QUIZ_STATUS.ACTIVE,
    currentQuestion: -1,
    questionStartTime: null
  }, mode);
}

// Show next question
export async function showQuestion(questionIndex, mode = 'quiz') {
  await updateQuizState({
    status: QUIZ_STATUS.QUESTION,
    currentQuestion: questionIndex,
    questionStartTime: Date.now(),
    showCorrectAnswer: false
  }, mode);
}

// Reveal correct answer
export async function revealAnswer(mode = 'quiz') {
  await updateQuizState({
    status: QUIZ_STATUS.REVEAL,
    showCorrectAnswer: true
  }, mode);
}

// Pause/resume quiz
export async function togglePause(isPaused, mode = 'quiz') {
  await updateQuizState({
    status: isPaused ? QUIZ_STATUS.PAUSED : QUIZ_STATUS.QUESTION,
    isPaused
  }, mode);
}

// End quiz
export async function endQuiz(mode = 'quiz') {
  await updateQuizState({
    status: QUIZ_STATUS.FINISHED,
    showCorrectAnswer: false
  }, mode);
}

// Reset quiz
export async function resetQuiz(mode = 'quiz') {
  const teamsPath = getTeamsPath(mode);
  const answersPath = getAnswersPath(mode);

  // Reset quiz state
  await initializeQuiz(mode);

  // Reset all teams for this mode
  const teamsRef = ref(database, teamsPath);
  const teamsSnapshot = await get(teamsRef);
  const teams = teamsSnapshot.val() || {};

  const updates = {};
  Object.keys(teams).forEach(teamId => {
    updates[`${teamsPath}/${teamId}/score`] = 0;
    updates[`${teamsPath}/${teamId}/totalTime`] = 0;
  });

  // Clear all answers for this mode
  updates[answersPath] = null;

  await update(ref(database), updates);
}

// Team management
export async function initializeTeams(teamNames, mode = 'quiz') {
  const teamsPath = getTeamsPath(mode);
  const teamsRef = ref(database, teamsPath);
  const teamsData = {};

  teamNames.forEach((name, index) => {
    teamsData[`team${index + 1}`] = {
      name: name || `Squadra ${index + 1}`,
      score: 0,
      totalTime: 0
    };
  });

  await set(teamsRef, teamsData);
}

// Copy teams from quiz mode to interrogatorio mode
export async function copyTeamsToInterrogatorio() {
  const quizTeamsRef = ref(database, 'teams');
  const snapshot = await get(quizTeamsRef);
  const teams = snapshot.val();

  if (teams) {
    const interrogatorioTeamsRef = ref(database, 'interrogatorio_teams');
    const teamsData = {};

    Object.keys(teams).forEach(teamId => {
      teamsData[teamId] = {
        name: teams[teamId].name,
        score: 0,
        totalTime: 0
      };
    });

    await set(interrogatorioTeamsRef, teamsData);
  }
}

export async function updateTeamName(teamId, name, mode = 'quiz') {
  const teamsPath = getTeamsPath(mode);
  const teamRef = ref(database, `${teamsPath}/${teamId}/name`);
  await set(teamRef, name);
}

export function subscribeToTeams(callback, mode = 'quiz') {
  const teamsPath = getTeamsPath(mode);
  const teamsRef = ref(database, teamsPath);
  onValue(teamsRef, (snapshot) => {
    callback(snapshot.val() || {});
  });
  return () => off(teamsRef);
}

export async function updateTeamScore(teamId, points, timeElapsed, mode = 'quiz') {
  const teamsPath = getTeamsPath(mode);
  const teamRef = ref(database, `${teamsPath}/${teamId}`);
  const snapshot = await get(teamRef);
  const team = snapshot.val() || { score: 0, totalTime: 0 };

  await update(teamRef, {
    score: team.score + points,
    totalTime: team.totalTime + timeElapsed
  });
}

// Answer management
export async function submitAnswer(questionIndex, teamId, answer, timeElapsed, isCorrect, points, mode = 'quiz') {
  const answersPath = getAnswersPath(mode);
  const answerRef = ref(database, `${answersPath}/question_${questionIndex}/${teamId}`);
  await set(answerRef, {
    answer,
    timestamp: Date.now(),
    timeElapsed,
    correct: isCorrect,
    points
  });

  // Update team score if correct
  if (isCorrect) {
    await updateTeamScore(teamId, points, timeElapsed, mode);
  } else {
    // Still add time for incorrect answers (for tracking purposes)
    const teamsPath = getTeamsPath(mode);
    const teamRef = ref(database, `${teamsPath}/${teamId}`);
    const snapshot = await get(teamRef);
    const team = snapshot.val() || { totalTime: 0 };
    await update(teamRef, {
      totalTime: team.totalTime + timeElapsed
    });
  }
}

export function subscribeToAnswers(questionIndex, callback, mode = 'quiz') {
  const answersPath = getAnswersPath(mode);
  const answersRef = ref(database, `${answersPath}/question_${questionIndex}`);
  onValue(answersRef, (snapshot) => {
    callback(snapshot.val() || {});
  });
  return () => off(answersRef);
}

export function subscribeToAllAnswers(callback, mode = 'quiz') {
  const answersPath = getAnswersPath(mode);
  const answersRef = ref(database, answersPath);
  onValue(answersRef, (snapshot) => {
    callback(snapshot.val() || {});
  });
  return () => off(answersRef);
}

export async function getTeamAnswer(questionIndex, teamId, mode = 'quiz') {
  const answersPath = getAnswersPath(mode);
  const answerRef = ref(database, `${answersPath}/question_${questionIndex}/${teamId}`);
  const snapshot = await get(answerRef);
  return snapshot.val();
}

// Check if team has already answered
export async function hasTeamAnswered(questionIndex, teamId, mode = 'quiz') {
  const answer = await getTeamAnswer(questionIndex, teamId, mode);
  return answer !== null;
}

// Export results as JSON
export async function exportResults() {
  const rootRef = ref(database);
  const snapshot = await get(rootRef);
  return snapshot.val();
}
