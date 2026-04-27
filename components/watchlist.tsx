"use client";

import { Anime } from "../types";
import { Button } from "@/components/ui/button";

interface Props {
  items: Anime[];
  onRemove: (id: string) => void;
  onClose: () => void;
}

export default function Watchlist({ items, onRemove, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/70 flex justify-end z-50">
      <div className="w-80 bg-[#111] p-4 flex flex-col gap-4">

        <div className="flex justify-between items-center">
          <h2 className="font-bold text-lg">Watchlist</h2>
          <Button onClick={onClose}>Close</Button>
        </div>

        {items.length === 0 ? (
          <p className="text-white/40">No items yet</p>
        ) : (
          items.map((anime) => (
            <div key={anime.id} className="flex justify-between">
              <span>{anime.title}</span>
              <Button size="sm" onClick={() => onRemove(anime.id)}>
                Remove
              </Button>
            </div>
          ))
        )}

      </div>
    </div>
  );
}