"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import GameGrid from "@/components/GameGrid";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("All Games");

  return (
    <main className="min-h-screen bg-blue-950 text-white p-6">

      <h1 className="text-4xl font-bold mb-6">
        🎮 Game Launcher
      </h1>

      <div className="flex flex-col md:flex-row gap-6">

        <Sidebar
          selected={selected}
          setSelected={setSelected}
        />

        <div className="flex-1">

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <GameGrid
            search={search}
            selected={selected}
          />

        </div>

      </div>

    </main>
  );
}