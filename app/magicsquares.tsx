"use client";

import React, { useState } from "react";

const MagicSquares = () => {
  // 3x3 grid with numbers 1-9, arranged so all rows/cols/diagonals sum to 15
  const [grid, setGrid] = useState<(number | null)[]>(Array(9).fill(null));
  const [availableNumbers, setAvailableNumbers] = useState<number[]>([
    1, 2, 3, 4, 5, 6, 7, 8, 9,
  ]);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [gameWon, setGameWon] = useState(false);
  const [moves, setMoves] = useState(0);

  const MAGIC_CONSTANT = 15;

  // Check if the magic square is valid
  const isMagicSquare = (currentGrid: (number | null)[]): boolean => {
    // Check if all cells are filled
    if (currentGrid.some((cell) => cell === null)) {
      return false;
    }

    // Check rows
    for (let i = 0; i < 3; i++) {
      const sum =
        (currentGrid[i * 3] || 0) +
        (currentGrid[i * 3 + 1] || 0) +
        (currentGrid[i * 3 + 2] || 0);
      if (sum !== MAGIC_CONSTANT) return false;
    }

    // Check columns
    for (let i = 0; i < 3; i++) {
      const sum =
        (currentGrid[i] || 0) +
        (currentGrid[i + 3] || 0) +
        (currentGrid[i + 6] || 0);
      if (sum !== MAGIC_CONSTANT) return false;
    }

    // Check diagonals
    const diagonal1 =
      (currentGrid[0] || 0) + (currentGrid[4] || 0) + (currentGrid[8] || 0);
    const diagonal2 =
      (currentGrid[2] || 0) + (currentGrid[4] || 0) + (currentGrid[6] || 0);

    return diagonal1 === MAGIC_CONSTANT && diagonal2 === MAGIC_CONSTANT;
  };

  const handleCellClick = (index: number) => {
    if (gameWon || grid[index] !== null || selectedNumber === null) return;

    const newGrid = [...grid];
    newGrid[index] = selectedNumber;
    setGrid(newGrid);

    // Remove selected number from available
    const newAvailable = availableNumbers.filter((n) => n !== selectedNumber);
    setAvailableNumbers(newAvailable);
    setSelectedNumber(null);
    setMoves(moves + 1);

    // Check for win
    if (isMagicSquare(newGrid)) {
      setGameWon(true);
    }
  };

  const handleNumberSelect = (num: number) => {
    setSelectedNumber(selectedNumber === num ? null : num);
  };

  const resetGame = () => {
    setGrid(Array(9).fill(null));
    setAvailableNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    setSelectedNumber(null);
    setGameWon(false);
    setMoves(0);
  };

  const undo = () => {
    if (moves === 0) return;

    // Find the last placed number
    for (let i = 8; i >= 0; i--) {
      if (grid[i] !== null) {
        const newGrid = [...grid];
        const removedNum = newGrid[i];
        newGrid[i] = null;
        setGrid(newGrid);

        const newAvailable = [...availableNumbers, removedNum!].sort(
          (a, b) => a - b,
        );
        setAvailableNumbers(newAvailable);
        setSelectedNumber(null);
        setGameWon(false);
        setMoves(moves - 1);
        return;
      }
    }
  };

  // Calculate current sums for display
  const getRowSum = (row: number) => {
    const start = row * 3;
    return (grid[start] || 0) + (grid[start + 1] || 0) + (grid[start + 2] || 0);
  };

  const getColSum = (col: number) => {
    return (grid[col] || 0) + (grid[col + 3] || 0) + (grid[col + 6] || 0);
  };

  const getDiagonalSum = (isMainDiag: boolean) => {
    if (isMainDiag) {
      return (grid[0] || 0) + (grid[4] || 0) + (grid[8] || 0);
    } else {
      return (grid[2] || 0) + (grid[4] || 0) + (grid[6] || 0);
    }
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>Magic Squares</h1>
      <p style={{ fontSize: "14px", color: "#666" }}>
        Arrange numbers 1-9 so all rows, columns, and diagonals sum to 15
      </p>

      {gameWon && (
        <div
          style={{
            backgroundColor: "#d1fae5",
            border: "2px solid #10b981",
            color: "#065f46",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          🎉 Magic Square Complete! Solved in {moves} moves
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "8px",
          width: "fit-content",
          margin: "20px auto",
        }}
      >
        {grid.map((num, index) => (
          <button
            key={index}
            onClick={() => handleCellClick(index)}
            style={{
              width: "80px",
              height: "80px",
              fontSize: "32px",
              fontWeight: "bold",
              border:
                selectedNumber !== null && grid[index] === null
                  ? "3px solid #3b82f6"
                  : "2px solid #333",
              backgroundColor: num !== null ? "#dbeafe" : "#f3f4f6",
              cursor:
                gameWon || grid[index] !== null || selectedNumber === null
                  ? "default"
                  : "pointer",
              borderRadius: "4px",
              transition: "all 0.2s",
            }}
          >
            {num}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginBottom: "20px",
          fontSize: "12px",
        }}
      >
        <div>
          <strong>Rows:</strong> {getRowSum(0)} | {getRowSum(1)} |{" "}
          {getRowSum(2)}
        </div>
        <div>
          <strong>Cols:</strong> {getColSum(0)} | {getColSum(1)} |{" "}
          {getColSum(2)}
        </div>
        <div>
          <strong>Diags:</strong> {getDiagonalSum(true)} |{" "}
          {getDiagonalSum(false)}
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>Available Numbers</h3>
        <div
          style={{
            display: "flex",
            gap: "8px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {availableNumbers.map((num) => (
            <button
              key={num}
              onClick={() => handleNumberSelect(num)}
              style={{
                width: "50px",
                height: "50px",
                fontSize: "18px",
                fontWeight: "bold",
                border:
                  selectedNumber === num
                    ? "3px solid #ffeb3b"
                    : "2px solid #333",
                backgroundColor: selectedNumber === num ? "#fbbf24" : "#fef3c7",
                cursor: gameWon ? "default" : "pointer",
                borderRadius: "4px",
                transition: "all 0.2s",
              }}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          onClick={undo}
          disabled={moves === 0}
          style={{
            padding: "10px 20px",
            fontSize: "14px",
            backgroundColor: moves === 0 ? "#ccc" : "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: moves === 0 ? "default" : "pointer",
          }}
        >
          Undo
        </button>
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
    </div>
  );
};

export default MagicSquares;
