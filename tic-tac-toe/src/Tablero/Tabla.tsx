import { useState } from "react";
import Confetti from "react-confetti";
import "./Tabla.css";

function Tablero() {
  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  function handleClick(i: number) {
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function renderSquare(i: number) {
    let className = "square";
    let content = null;

    if (squares[i] === "X") {
      content = <span className="letter square-x">X</span>;
    } else if (squares[i] === "O") {
      content = <span className="letter square-o">O</span>;
    }

    return (
      <button key={i} className={className} onClick={() => handleClick(i)}>
        {content}
      </button>
    );
  }

  const winner = calculateWinner(squares);

  function restartGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  const status = winner ? "Ganador: " + winner : "Turno: " + (xIsNext ? "X" : "O");

  return (
    <div className="Tablero">
      <div>{status}</div>
      <div className="board-row">
        {renderSquare(0)}{renderSquare(1)}{renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}{renderSquare(4)}{renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}{renderSquare(7)}{renderSquare(8)}
      </div>

      {winner && (
        <div className="overlay">
          <Confetti
            numberOfPieces={600}
            recycle={false}
            gravity={0.8}
          />
          <div className="winner-text">{winner} GANÓ!</div>
          <button className="restart-button" onClick={restartGame}>
            Reiniciar Partida
          </button>
        </div>
      )}

    </div>
  );
}

function calculateWinner(squares: (string | null)[]): string | null {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default Tablero;
