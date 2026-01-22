"use client";

import { useState } from "react";
import Shisima from "./shisima";
import Oware from "./oware";
import MagicSquares from "./magicsquares";
import Butterfly from "./butterfly";

export default function Home() {
  const [selectedGame, setSelectedGame] = useState<
    "shisima" | "oware" | "magicsquares" | "butterfly" | null
  >(null);

  if (selectedGame === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-col items-center justify-center gap-8 py-8 px-4">
          <h1 className="text-4xl font-bold">African Board Games</h1>
          <div className="flex flex-col gap-4 md:flex-row">
            <button
              onClick={() => setSelectedGame("shisima")}
              className="px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-lg"
            >
              Play Shisima
            </button>
            <button
              onClick={() => setSelectedGame("oware")}
              className="px-8 py-4 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-colors text-lg"
            >
              Play Oware
            </button>
            <button
              onClick={() => setSelectedGame("magicsquares")}
              className="px-8 py-4 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-colors text-lg"
            >
              Magic Squares
            </button>
            <button
              onClick={() => setSelectedGame("butterfly")}
              className="px-8 py-4 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors text-lg"
            >
              Butterfly
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full flex-col items-center justify-center py-8 px-4">
        {selectedGame === "shisima" && <Shisima />}
        {selectedGame === "oware" && <Oware />}
        {selectedGame === "magicsquares" && <MagicSquares />}
        {selectedGame === "butterfly" && <Butterfly />}
        <button
          onClick={() => setSelectedGame(null)}
          className="mt-8 px-6 py-2 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors"
        >
          Back to Games
        </button>
      </main>
    </div>
  );
}
