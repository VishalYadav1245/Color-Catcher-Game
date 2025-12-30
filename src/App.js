import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [playerX, setPlayerX] = useState(140);
  const [ballY, setBallY] = useState(0);
  const [ballX, setBallX] = useState(Math.random() * 280);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(3);
  const [gameOver, setGameOver] = useState(false);

  // Move ball
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setBallY((y) => y + speed);
    }, 16);

    return () => clearInterval(interval);
  }, [speed, gameOver]);

  // Collision
  useEffect(() => {
  if (ballY > 360) {
    if (ballX > playerX - 20 && ballX < playerX + 60) {
      setScore((s) => s + 1);
      setSpeed((sp) => sp + 0.3);
      resetBall();
    } else {
      setGameOver(true);
    }
  }
}, [ballY, ballX, playerX]);


  const resetBall = () => {
    setBallY(0);
    setBallX(Math.random() * 280);
  };

  // Controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") setPlayerX((x) => Math.max(x - 30, 0));
      if (e.key === "ArrowRight") setPlayerX((x) => Math.min(x + 30, 260));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Touch
  const moveTouch = (e) => {
    setPlayerX(e.touches[0].clientX - 40);
  };

  const restart = () => {
    setScore(0);
    setSpeed(3);
    setGameOver(false);
    resetBall();
  };

  return (
    <div className="game" onTouchMove={moveTouch}>
      <h1>🎨 Color Catcher</h1>
      <h2>Score: {score}</h2>

      <div className="box">
        <div className="ball" style={{ top: ballY, left: ballX }} />
        <div className="player" style={{ left: playerX }} />
      </div>

      {gameOver && (
        <div className="over">
          <h2>Game Over</h2>
          <button onClick={restart}>Restart</button>
        </div>
      )}

      <p className="hint">⬅️ ➡️ Arrow keys or swipe</p>
    </div>
  );
}
