"use client";

import React, { useState } from "react";

const Oware = () => {
  // Board: indices 0-5 = player 1 pits, 6 = player 1 store
  //        indices 7-12 = player 2 pits, 13 = player 2 store
  const [board, setBoard] = useState<number[]>([
    4,
    4,
    4,
    4,
    4,
    4,
    0, // Player 1 (bottom)
    4,
    4,
    4,
    4,
    4,
    4,
    0, // Player 2 (top)
  ]);

  const [turn, setTurn] = useState(1); // 1 or 2
  const [selectedPit, setSelectedPit] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  // Get valid pits for current player
  const getValidPits = () => {
    if (turn === 1) {
      return [0, 1, 2, 3, 4, 5].filter((pit) => board[pit] > 0);
    } else {
      return [7, 8, 9, 10, 11, 12].filter((pit) => board[pit] > 0);
    }
  };

  // Check if a side is empty
  const isSideEmpty = (side: 1 | 2) => {
    if (side === 1) {
      return board.slice(0, 6).every((seeds) => seeds === 0);
    } else {
      return board.slice(7, 13).every((seeds) => seeds === 0);
    }
  };

  // End game and calculate winner
  const endGame = () => {
    const player1Score = board[6];
    const player2Score = board[13];

    let finalWinner: string;
    if (player1Score > player2Score) {
      finalWinner = "Player 1";
    } else if (player2Score > player1Score) {
      finalWinner = "Player 2";
    } else {
      finalWinner = "Draw";
    }

    setWinner(finalWinner);
    setGameOver(true);
  };

  const handlePitClick = (pit: number) => {
    if (gameOver) return;

    // Check if pit belongs to current player and has seeds
    if (turn === 1 && (pit < 0 || pit > 5 || board[pit] === 0)) return;
    if (turn === 2 && (pit < 7 || pit > 12 || board[pit] === 0)) return;

    setSelectedPit(pit);
    distributeSeeds(pit);
  };

  const distributeSeeds = (startPit: number) => {
    const newBoard = [...board];
    let seeds = newBoard[startPit];
    newBoard[startPit] = 0;

    let currentPos = startPit;
    let lastPos = currentPos;

    // Distribute seeds
    while (seeds > 0) {
      currentPos++;

      // Skip opponent's store
      if (turn === 1 && currentPos === 13) {
        currentPos++;
      }
      if (turn === 2 && currentPos === 6) {
        currentPos++;
      }

      // Wrap around
      if (currentPos >= 14) {
        currentPos = 0;
      }

      newBoard[currentPos]++;
      lastPos = currentPos;
      seeds--;
    }

    setBoard(newBoard);

    // Check for capture: last seed in empty pit on player's side
    const isPlayer1Store = lastPos === 6;
    const isPlayer2Store = lastPos === 13;

    if (
      !isPlayer1Store &&
      !isPlayer2Store &&
      turn === 1 &&
      lastPos < 6 &&
      newBoard[lastPos] === 1
    ) {
      const oppositePos = 12 - lastPos;
      if (newBoard[oppositePos] > 0) {
        newBoard[6] += newBoard[oppositePos] + 1;
        newBoard[lastPos] = 0;
        newBoard[oppositePos] = 0;
        setBoard(newBoard);
      }
    }

    if (
      !isPlayer1Store &&
      !isPlayer2Store &&
      turn === 2 &&
      lastPos > 6 &&
      lastPos < 13 &&
      newBoard[lastPos] === 1
    ) {
      const oppositePos = 12 - lastPos;
      if (newBoard[oppositePos] > 0) {
        newBoard[13] += newBoard[oppositePos] + 1;
        newBoard[lastPos] = 0;
        newBoard[oppositePos] = 0;
        setBoard(newBoard);
      }
    }

    // Check for game end
    if (isSideEmpty(1) || isSideEmpty(2)) {
      // Collect remaining seeds
      const finalBoard = [...newBoard];
      for (let i = 0; i < 6; i++) {
        finalBoard[6] += finalBoard[i];
        finalBoard[i] = 0;
      }
      for (let i = 7; i < 13; i++) {
        finalBoard[13] += finalBoard[i];
        finalBoard[i] = 0;
      }
      setBoard(finalBoard);
      endGame();
      return;
    }

    // Switch turn unless last seed landed in player's store
    if (!isPlayer1Store && !isPlayer2Store) {
      setTurn(turn === 1 ? 2 : 1);
    }

    setSelectedPit(null);
  };

  const resetGame = () => {
    setBoard([4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0]);
    setTurn(1);
    setSelectedPit(null);
    setGameOver(false);
    setWinner(null);
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>Oware</h1>
      <h2>
        {gameOver ? `Game Over! Winner: ${winner}!` : `Player ${turn}'s Turn`}
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div>
          <h3>Player 1 Store</h3>
          <div
            style={{
              width: "60px",
              height: "100px",
              border: "2px solid #3b82f6",
              borderRadius: "5px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#3b82f6",
            }}
          >
            {board[6]}
          </div>
        </div>
        <div>
          <h3>Player 2 Store</h3>
          <div
            style={{
              width: "60px",
              height: "100px",
              border: "2px solid #ef4444",
              borderRadius: "5px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#ef4444",
            }}
          >
            {board[13]}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "30px",
        }}
      >
        {/* Player 2 (top) */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexDirection: "row-reverse",
          }}
        >
          {[12, 11, 10, 9, 8, 7].map((pit) => (
            <button
              key={pit}
              onClick={() => handlePitClick(pit)}
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                border:
                  selectedPit === pit ? "3px solid #ffeb3b" : "2px solid #333",
                backgroundColor: "#fef3c7",
                fontSize: "20px",
                fontWeight: "bold",
                cursor: gameOver || board[pit] === 0 ? "default" : "pointer",
                opacity: board[pit] === 0 ? 0.5 : 1,
              }}
            >
              {board[pit]}
            </button>
          ))}
        </div>

        {/* Player 1 (bottom) */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
          }}
        >
          {[0, 1, 2, 3, 4, 5].map((pit) => (
            <button
              key={pit}
              onClick={() => handlePitClick(pit)}
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                border:
                  selectedPit === pit ? "3px solid #ffeb3b" : "2px solid #333",
                backgroundColor: "#dbeafe",
                fontSize: "20px",
                fontWeight: "bold",
                cursor: gameOver || board[pit] === 0 ? "default" : "pointer",
                opacity: board[pit] === 0 ? 0.5 : 1,
              }}
            >
              {board[pit]}
            </button>
          ))}
        </div>
      </div>

      <br />
      <button
        onClick={resetGame}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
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

export default Oware;
