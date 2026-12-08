"use client";
import { useState } from "react";
import { ListingCard } from "@/components/listing-card";
import { formatPrice, type Listing } from "@/lib/mock-data";
export function ListingBrowser({ listings }: { listings: Listing[] }) {
const [query, setQuery] = useState("");
const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
// Derived data: calculate during render — do NOT store it in state
const filtered = listings.filter((l) => 
l.title.toLowerCase().includes(query.toLowerCase()));
const savedTotal = listings
    .filter((l) => favoriteIds.includes(l.id))
    .reduce((sum, l) => sum + l.price, 0);
function toggleFavorite(id: string) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id], // immutable updates
    );
  }
return (
<div className="space-y-4">
<div className="flex flex-wrap items-center gap-4">
<input
type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search listings…"
          aria-label="Search listings"
          className="w-full max-w-sm rounded-md border px-3 py-2"
/>
<p className="text-sm">
❤️  {favoriteIds.length} saved · {formatPrice(savedTotal)}
</p>
</div>
      {filtered.length === 0 && <p className="text-slate-500">No listings match 
“{query}”.</p>}
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((listing) => (
          <div key={listing.id} className="space-y-2">
            <ListingCard listing={listing} />
            <button
              type="button"
              onClick={() => toggleFavorite(listing.id)}
              aria-pressed={favoriteIds.includes(listing.id)}
              className="text-sm underline"
            >
              {favoriteIds.includes(listing.id) ? "❤️  Saved" : "🤍 Save"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}