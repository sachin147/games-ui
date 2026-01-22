"use client";

import React, { useState } from "react";

interface BoardPosition {
  x: number;
  y: number;
}

const Butterfly = () => {
  // Board layout - cross/butterfly shaped with connected positions
  const positions: BoardPosition[] = [
    // Top vertical
    { x: 150, y: 50 },
    { x: 150, y: 100 },
    { x: 150, y: 150 },
    // Top horizontal
    { x: 50, y: 150 },
    { x: 100, y: 150 },
    { x: 200, y: 150 },
    { x: 250, y: 150 },
    // Middle vertical
    { x: 150, y: 200 },
    { x: 150, y: 250 },
    { x: 150, y: 300 },
    // Bottom horizontal
    { x: 50, y: 250 },
    { x: 100, y: 250 },
    { x: 200, y: 250 },
    { x: 250, y: 250 },
  ];

  // Adjacency connections for valid moves
  const adjacency: { [key: number]: number[] } = {
    0: [1],
    1: [0, 2],
    2: [1, 4, 5],
    3: [4],
    4: [3, 2, 5],
    5: [4, 2, 6],
    6: [5],
    7: [2, 8],
    8: [7, 9],
    9: [8, 11, 12],
    10: [11],
    11: [10, 9, 12],
    12: [11, 9, 13],
    13: [12],
  };

  // Initial board: index 0-6 = Player 1, index 7-13 = Player 2
  const [board, setBoard] = useState<(string | null)[]>(Array(14).fill(null));
  const [gameStarted, setGameStarted] = useState(false);
  const [turn, setTurn] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);
  const [player1Pieces, setPlayer1Pieces] = useState(3);
  const [player2Pieces, setPlayer2Pieces] = useState(3);
  const [placingPhase, setPlacingPhase] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  // Check for mills (3 in a row)
  const mills = [
    [0, 1, 2],
    [3, 4, 5, 6],
    [7, 8, 9],
    [10, 11, 12, 13],
    [0, 3, 7],
    [2, 5, 9],
  ];

  const checkMill = (pos: number, player: string): boolean => {
    return mills.some(
      (mill) =>
        mill.includes(pos) && mill.every((idx) => board[idx] === player),
    );
  };

  const handlePositionClick = (index: number) => {
    if (gameOver) return;

    if (placingPhase) {
      // Placement phase
      if (board[index] !== null) return;

      const newBoard = [...board];
      newBoard[index] = turn === 1 ? "P1" : "P2";
      setBoard(newBoard);

      const newP1Pieces = turn === 1 ? player1Pieces - 1 : player1Pieces;
      const newP2Pieces = turn === 2 ? player2Pieces - 1 : player2Pieces;

      setPlayer1Pieces(newP1Pieces);
      setPlayer2Pieces(newP2Pieces);

      // Check if placement phase is over (3 pieces each)
      if (newP1Pieces === 0 && newP2Pieces === 0) {
        setPlacingPhase(false);
      }

      setTurn(turn === 1 ? 2 : 1);
    } else {
      // Movement phase
      if (selected === null) {
        // Select piece
        if (board[index] === (turn === 1 ? "P1" : "P2")) {
          setSelected(index);
        }
      } else {
        // Move piece
        if (selected === index) {
          setSelected(null);
        } else if (
          board[index] === null &&
          adjacency[selected].includes(index)
        ) {
          const newBoard = [...board];
          newBoard[index] = newBoard[selected];
          newBoard[selected] = null;

          // Check for mill and capture
          if (checkMill(index, turn === 1 ? "P1" : "P2")) {
            // Can capture opponent piece
            const capturedPiece = turn === 1 ? "P2" : "P1";
            const opponentPieceIndex = newBoard.findIndex(
              (p) => p === capturedPiece,
            );

            if (opponentPieceIndex !== -1) {
              newBoard[opponentPieceIndex] = null;

              if (turn === 1) {
                setPlayer2Pieces(player2Pieces - 1);
              } else {
                setPlayer1Pieces(player1Pieces - 1);
              }

              // Check win condition
              if (player1Pieces === 1 || player2Pieces === 1) {
                setGameOver(true);
                setWinner(turn === 1 ? "Player 1" : "Player 2");
              }
            }
          }

          setBoard(newBoard);
          setSelected(null);
          setTurn(turn === 1 ? 2 : 1);
        } else {
          setSelected(null);
        }
      }
    }
  };

  const resetGame = () => {
    setBoard(Array(14).fill(null));
    setGameStarted(false);
    setTurn(1);
    setSelected(null);
    setPlayer1Pieces(3);
    setPlayer2Pieces(3);
    setPlacingPhase(true);
    setGameOver(false);
    setWinner(null);
  };

  if (!gameStarted) {
    return (
      <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
        <h1>Butterfly</h1>
        <p
          style={{
            fontSize: "14px",
            color: "#666",
            maxWidth: "400px",
            margin: "0 auto",
          }}
        >
          A traditional Mozambican strategy game. Each player places 3 pieces.
          Get three in a row to capture opponent pieces. Win by reducing
          opponent to 1 piece.
        </p>
        <button
          onClick={() => setGameStarted(true)}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#10b981",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Start Game
        </button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>Butterfly</h1>
      {gameOver ? (
        <h2 style={{ color: "#10b981" }}>🎉 {winner} Wins!</h2>
      ) : (
        <h2>
          {placingPhase
            ? `Placing Phase - Player ${turn}'s Turn`
            : `Movement Phase - Player ${turn}'s Turn`}
        </h2>
      )}

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginBottom: "20px",
          fontSize: "14px",
        }}
      >
        <div style={{ color: "#3b82f6" }}>
          <strong>Player 1:</strong> {player1Pieces} pieces
        </div>
        <div style={{ color: "#ef4444" }}>
          <strong>Player 2:</strong> {player2Pieces} pieces
        </div>
      </div>

      <svg
        width="350"
        height="350"
        viewBox="0 0 300 350"
        style={{ border: "2px solid #333" }}
      >
        {/* Draw board lines */}
        {/* Top vertical line */}
        <line
          x1="150"
          y1="50"
          x2="150"
          y2="150"
          stroke="#999"
          strokeWidth="2"
        />
        {/* Top horizontal line */}
        <line
          x1="50"
          y1="150"
          x2="250"
          y2="150"
          stroke="#999"
          strokeWidth="2"
        />
        {/* Bottom vertical line */}
        <line
          x1="150"
          y1="200"
          x2="150"
          y2="300"
          stroke="#999"
          strokeWidth="2"
        />
        {/* Bottom horizontal line */}
        <line
          x1="50"
          y1="250"
          x2="250"
          y2="250"
          stroke="#999"
          strokeWidth="2"
        />
        {/* Middle vertical */}
        <line
          x1="150"
          y1="150"
          x2="150"
          y2="200"
          stroke="#999"
          strokeWidth="2"
        />

        {/* Draw positions */}
        {positions.map((pos, index) => (
          <g key={index}>
            <circle
              cx={pos.x}
              cy={pos.y}
              r="15"
              fill={
                selected === index
                  ? "#ffeb3b"
                  : board[index] === "P1"
                    ? "#3b82f6"
                    : board[index] === "P2"
                      ? "#ef4444"
                      : "#f3f4f6"
              }
              stroke="#333"
              strokeWidth="2"
              style={{ cursor: "pointer" }}
              onClick={() => handlePositionClick(index)}
            />
            {board[index] && (
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dy=".3em"
                style={{
                  fontWeight: "bold",
                  fontSize: "12px",
                  pointerEvents: "none",
                  color: board[index] === "P1" ? "#fff" : "#fff",
                }}
              >
                {board[index] === "P1" ? "1" : "2"}
              </text>
            )}
          </g>
        ))}
      </svg>

      <br />
      <button
        onClick={resetGame}
        style={{
          padding: "10px 20px",
          fontSize: "14px",
          backgroundColor: "#333",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        New Game
      </button>
    </div>
  );
};

export default Butterfly;
