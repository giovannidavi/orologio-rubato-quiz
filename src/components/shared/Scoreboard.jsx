import { useMemo } from 'react';
import { sortTeams, formatTotalTime, getQuestionsForPosition } from '../../utils/answerValidation';

const POSITION_ICONS = ['', '1', '2', '3', '4'];
const POSITION_COLORS = [
  '',
  'text-accent-gold',
  'text-text-secondary',
  'text-warning',
  'text-text-secondary'
];

export default function Scoreboard({ teams, highlightTeam = null, showFinal = false }) {
  const sortedTeams = useMemo(() => sortTeams(teams), [teams]);

  if (!teams || Object.keys(teams).length === 0) {
    return (
      <div className="terminal-card">
        <div className="terminal-header">
          <span className="terminal-dot bg-accent-gold"></span>
          <span className="terminal-dot bg-accent-cyan"></span>
          <span className="terminal-dot bg-success"></span>
          <span className="text-text-secondary text-sm font-display ml-2">CLASSIFICA</span>
        </div>
        <div className="terminal-body text-center text-text-secondary">
          Nessuna squadra registrata
        </div>
      </div>
    );
  }

  return (
    <div className="terminal-card">
      <div className="terminal-header">
        <span className="terminal-dot bg-accent-gold"></span>
        <span className="terminal-dot bg-accent-cyan"></span>
        <span className="terminal-dot bg-success"></span>
        <span className="text-text-secondary text-sm font-display ml-2">
          {showFinal ? 'CLASSIFICA FINALE' : 'CLASSIFICA'}
        </span>
      </div>
      <div className="terminal-body flex flex-col gap-2">
        {sortedTeams.map((team, index) => {
          const position = index + 1;
          const isHighlighted = highlightTeam === team.id;

          return (
            <div
              key={team.id}
              className={`
                flex items-center justify-between p-3 rounded-lg
                transition-all duration-300
                ${isHighlighted
                  ? 'bg-accent-gold/20 border border-accent-gold shadow-glow-gold'
                  : 'bg-bg-secondary border border-border-custom'
                }
                ${showFinal ? `podium-animate podium-${position}` : ''}
              `}
            >
              <div className="flex items-center gap-3">
                <span className={`
                  font-display font-bold text-xl w-8
                  ${POSITION_COLORS[position] || 'text-text-secondary'}
                `}>
                  {position}°
                </span>
                <span className={`
                  font-mono
                  ${isHighlighted ? 'text-accent-gold font-bold' : 'text-text-primary'}
                `}>
                  {team.name}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-accent-gold font-display font-bold text-lg">
                    {team.score}
                  </span>
                  <span className="text-text-secondary text-sm ml-1">pt</span>
                </div>
                <div className="text-right text-text-secondary text-sm min-w-[60px]">
                  {formatTotalTime(team.totalTime)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Final podium display
export function FinalPodium({ teams }) {
  const sortedTeams = useMemo(() => sortTeams(teams), [teams]);

  const getPodiumEmoji = (position) => {
    switch (position) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `${position}°`;
    }
  };

  return (
    <div className="terminal-card max-w-2xl mx-auto">
      <div className="terminal-header justify-center">
        <span className="text-accent-gold font-display text-lg">🏆 CLASSIFICA FINALE 🏆</span>
      </div>
      <div className="terminal-body flex flex-col gap-4">
        {sortedTeams.map((team, index) => {
          const position = index + 1;
          const questionsAwarded = getQuestionsForPosition(position);

          return (
            <div
              key={team.id}
              className={`
                p-4 rounded-lg border-2 transition-all duration-500
                podium-animate podium-${position}
                ${position === 1
                  ? 'bg-accent-gold/20 border-accent-gold shadow-glow-gold'
                  : position === 2
                  ? 'bg-text-secondary/10 border-text-secondary'
                  : position === 3
                  ? 'bg-warning/10 border-warning'
                  : 'bg-bg-secondary border-border-custom'
                }
              `}
              style={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{getPodiumEmoji(position)}</span>
                  <div>
                    <div className="font-display font-bold text-xl text-text-primary">
                      {team.name}
                    </div>
                    <div className="text-text-secondary text-sm">
                      {team.score} punti • tempo: {formatTotalTime(team.totalTime)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-accent-cyan font-display text-sm">
                    → {questionsAwarded} domand{questionsAwarded > 1 ? 'e' : 'a'}
                  </div>
                  <div className="text-text-secondary text-xs">
                    per sospettato
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Compact scoreboard for header
export function ScoreboardCompact({ teams, currentTeam }) {
  const sortedTeams = useMemo(() => sortTeams(teams), [teams]);
  const currentPosition = sortedTeams.findIndex(t => t.id === currentTeam) + 1;
  const currentTeamData = teams[currentTeam];

  if (!currentTeamData) return null;

  return (
    <div className="flex items-center gap-4 text-sm">
      <div className="flex items-center gap-2">
        <span className="text-text-secondary">Posizione:</span>
        <span className="text-accent-gold font-display font-bold">{currentPosition}°</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-text-secondary">Punti:</span>
        <span className="text-accent-gold font-display font-bold">{currentTeamData.score}</span>
      </div>
    </div>
  );
}
