"use client";

import { Anime } from "../types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  anime: Anime;
  inWatchlist: boolean;
  onToggle: () => void;
}

export default function AnimeCard({ anime, inWatchlist, onToggle }: Props) {
  return (
    <Card className="bg-[#1a1a2e] border-none text-white">
      <CardContent className="p-4 flex flex-col gap-2">
        <div
          className="h-32 rounded-lg"
          style={{ background: anime.color }}
        />

        <h2 className="font-bold text-lg">{anime.title}</h2>

        <p className="text-sm text-white/60">
          {anime.genre} • {anime.year}
        </p>

        <p className="text-xs text-white/40">
          ⭐ {anime.rating} • {anime.episodes} eps • {anime.status}
        </p>

        <Button onClick={onToggle}>
          {inWatchlist ? "Remove" : "Add"}
        </Button>
      </CardContent>
    </Card>
  );
}