import { games } from "@/lib/games";
import GameCard from "./GameCard";

type Props = {
  search: string;
  selected: string;
};

export default function GameGrid({
  search,
  selected,
}: Props) {

  const filteredGames = games.filter((game) => {

    const matchesSearch = game.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selected === "All Games" ||
      game.genre === selected;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      {filteredGames.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}

    </div>
  );
}