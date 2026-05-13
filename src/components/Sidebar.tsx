"use client";

const categories = [
  "All Games",
  "Action",
  "Racing",
  "Adventure",
  "Sci-Fi",
  "Horror",
  "Multiplayer",
];

type Props = {
  selected: string;
  setSelected: (value: string) => void;
};

export default function Sidebar({
  selected,
  setSelected,
}: Props) {
  return (
    <div className="w-full md:w-64 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 h-fit">

      <h2 className="text-xl font-bold mb-4">
        🎮 Categories
      </h2>

      <div className="space-y-2">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelected(category)}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              selected === category
                ? "bg-blue-600 text-white"
                : "bg-zinc-800 hover:bg-zinc-700"
            }`}
          >
            {category}
          </button>
        ))}

      </div>

    </div>
  );
}