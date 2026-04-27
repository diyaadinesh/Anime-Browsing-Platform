"use client";

import { useState } from "react";
import { animeList } from "@/data/anime";
import AnimeCard from "@/components/anime-card";
import Watchlist from "@/components/watchlist";

const genres = [
  "All",
  "Action",
  "Romance",
  "Fantasy",
  "Thriller",
  "Slice of Life",
  "Horror",
];

export default function Home() {
  const [activeGenre, setActiveGenre] = useState("All");
  const [search, setSearch] = useState("");
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [showWatchlist, setShowWatchlist] = useState(false);

  const filtered = animeList.filter((a) => {
    const matchGenre = activeGenre === "All" || a.genre === activeGenre;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase());
    return matchGenre && matchSearch;
  });

  const toggleWatchlist = (id: string) => {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-[#0d0d0f] text-white p-6">

      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold text-[#e94560]">AniVault</h1>
        <button onClick={() => setShowWatchlist(true)}>
          Watchlist ({watchlist.length})
        </button>
      </div>

      <input
        type="text"
        placeholder="Search anime..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 p-2 rounded bg-black border"
      />

      <div className="flex gap-2 mb-4 flex-wrap">
        {genres.map((g) => (
          <button key={g} onClick={() => setActiveGenre(g)}>
            {g}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((anime) => (
          <AnimeCard
            key={anime.id}
            anime={anime}
            inWatchlist={watchlist.includes(anime.id)}
            onToggle={() => toggleWatchlist(anime.id)}
          />
        ))}
      </div>

      {showWatchlist && (
        <Watchlist
          items={animeList.filter((a) => watchlist.includes(a.id))}
          onRemove={toggleWatchlist}
          onClose={() => setShowWatchlist(false)}
        />
      )}
    </main>
  );
}