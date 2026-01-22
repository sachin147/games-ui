import React, { useState } from "react";

const SHISIMA_CENTER = 8;
const ADJACENCY = {
  0: [1, 7, 8],
  1: [0, 2, 8],
  2: [1, 3, 8],
  3: [2, 4, 8],
  4: [3, 5, 8],
  5: [4, 6, 8],
  6: [5, 7, 8],
  7: [6, 0, 8],
  8: [0, 1, 2, 3, 4, 5, 6, 7],
};

const WIN_LINES = [
  [0, 4, 8],
  [1, 5, 8],
  [2, 6, 8],
  [3, 7, 8],
];

const Shisima = () => {
  // Initial positions: X at bottom (0,1,2), O at top (4,5,6)
  const [board, setBoard] = useState([
    "X",
    "X",
    "X",
    null,
    "O",
    "O",
    "O",
    null,
    null,
  ]);
  const [turn, setTurn] = useState("X");
  const [selected, setSelected] = useState<number | null>(null);
  const [winner, setWinner] = useState<string | null>(null);

  // SVG Coordinates for an octagon + center
  const points = [
    { x: 150, y: 250 },
    { x: 100, y: 250 },
    { x: 50, y: 200 }, // Bottom points
    { x: 50, y: 100 },
    { x: 100, y: 50 },
    { x: 150, y: 50 }, // Top points
    { x: 200, y: 100 },
    { x: 200, y: 200 },
    { x: 125, y: 150 }, // Center is index 8
  ];

  const handlePointClick = (index: number) => {
    if (winner) return;

    // Select a piece
    if (board[index] === turn) {
      setSelected(index);
      return;
    }

    // Move a selected piece
    if (selected !== null && board[index] === null) {
      if (ADJACENCY[selected as keyof typeof ADJACENCY].includes(index)) {
        const newBoard = [...board];
        newBoard[index] = turn;
        newBoard[selected] = null;
        setBoard(newBoard);

        if (checkWin(newBoard, turn)) {
          setWinner(turn);
        } else {
          setTurn(turn === "X" ? "O" : "X");
          setSelected(null);
        }
      }
    }
  };

  const checkWin = (currentBoard: (string | null)[], player: string) => {
    return WIN_LINES.some((line) =>
      line.every((pos) => currentBoard[pos] === player),
    );
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h2>Shisima: {winner ? `Winner: ${winner}!` : `Turn: ${turn}`}</h2>

      <svg width="300" height="300" viewBox="0 0 250 300">
        {/* Draw Board Lines */}
        {Object.keys(ADJACENCY).map((from) => {
          const fromIndex = parseInt(from) as keyof typeof ADJACENCY;
          const fromNum = parseInt(from);
          return ADJACENCY[fromIndex].map((to: number) => (
            <line
              key={`${from}-${to}`}
              x1={points[fromNum].x}
              y1={points[fromNum].y}
              x2={points[to].x}
              y2={points[to].y}
              stroke="#ccc"
              strokeWidth="2"
            />
          ));
        })}

        {/* Draw Points/Pieces */}
        {points.map((pt, i) => (
          <g
            key={i}
            onClick={() => handlePointClick(i)}
            style={{ cursor: "pointer" }}
          >
            <circle
              cx={pt.x}
              cy={pt.y}
              r="15"
              fill={
                selected === i
                  ? "#ffeb3b"
                  : board[i] === "X"
                    ? "#3b82f6"
                    : board[i] === "O"
                      ? "#ef4444"
                      : "#fff"
              }
              stroke="#333"
            />
            <text
              x={pt.x}
              y={pt.y}
              textAnchor="middle"
              dy=".3em"
              style={{ fontWeight: "bold", pointerEvents: "none" }}
            >
              {board[i]}
            </text>
          </g>
        ))}
      </svg>
      <br />
      <button onClick={() => window.location.reload()}>Reset Game</button>
    </div>
  );
};

export default Shisima;
