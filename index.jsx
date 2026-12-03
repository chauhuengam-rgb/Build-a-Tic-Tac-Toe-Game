const { useState } = React;

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const calculateWinner = (squares) => {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

export const Board = () => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((s) => s !== null);

  const handleClick = (index) => {
    if (squares[index] || winner) return;
    const next = [...squares];
    next[index] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext(!xIsNext);
  };

  const handleReset = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  let status = "";
  if (winner) status = `Winner: ${winner}`;
  else if (isDraw) status = "Draw";

  return (
    <div>
      <p>{status}</p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 60px)",
          gridTemplateRows: "repeat(3, 60px)",
        }}
      >
        {squares.map((value, i) => (
          <button
            key={i}
            className="square"
            onClick={() => handleClick(i)}
            style={{ fontSize: "24px" }}
          >
            {value}
          </button>
        ))}
      </div>
      <button id="reset" onClick={handleReset}>Reset</button>
    </div>
  );
};