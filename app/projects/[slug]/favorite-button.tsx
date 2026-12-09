"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorited((current) => !current)}
      className="mt-6 rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-neutral-100"
      aria-pressed={isFavorited}
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
