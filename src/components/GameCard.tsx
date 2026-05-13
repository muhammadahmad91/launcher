import type { Game } from "@/lib/types";

export default function GameCard({ game }: { game: Game }) {
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-4 hover:scale-105 transition">

      <img
        src={game.image}
        alt={game.title}
        className="rounded-md mb-3"
      />

      <h2 className="text-xl font-bold">{game.title}</h2>

      <p className="text-sm text-zinc-400">
        {game.genre}
      </p>

      <p className="text-xs text-zinc-500 mt-2">
        {game.description}
      </p>

      <button className="mt-3 px-3 py-1 bg-blue-600 rounded">
        Launch
      </button>

    </div>
  );
}