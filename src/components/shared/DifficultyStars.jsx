export default function DifficultyStars({ level, maxLevel = 4 }) {
  const stars = '⭐'.repeat(level);
  const empty = '☆'.repeat(maxLevel - level);

  return (
    <span
      className="text-warning"
      title={`Difficoltà: ${level}/${maxLevel}`}
    >
      {stars}{empty}
    </span>
  );
}
