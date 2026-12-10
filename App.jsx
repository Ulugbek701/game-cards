import GameCard from "./GameCard";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Sevimli o'yinlarim</h1>
      <div className="cards-grid">
        <GameCard name="Brawl Stars" emoji="🎯" rating={4.9} />
        <GameCard name="Roblox" emoji="🧱" rating={4.8} />
        <GameCard name="Minecraft" emoji="⛏️" rating={5.0} />
      </div>
    </div>
  );
}

export default App;