function GameCard({ name, emoji, rating }) {
  return (
    <div className="game-card">
      <div className="game-emoji">{emoji}</div>
      <h2 className="game-name">{name}</h2>
      <p className="game-rating">Reyting: ⭐ {rating} / 5</p>
    </div>
  );
}

export default GameCard;