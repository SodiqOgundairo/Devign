import { useState } from "react";
import { SearchInput } from "devign";

const CITIES = ["Accra", "Bristol", "Cardiff", "Lagos", "Leeds", "London"];

export default function Example() {
  const [query, setQuery] = useState("");
  const found = CITIES.filter((c) => c.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="grid w-72 max-w-full gap-3">
      <SearchInput aria-label="Search cities" placeholder="Search cities" value={query} onValueChange={setQuery} />
      <ul className="min-h-36 text-sm">
        {found.map((c) => <li key={c} className="py-0.5">{c}</li>)}
        {!found.length && <li className="text-muted-foreground">No city matches “{query}”.</li>}
      </ul>
    </div>
  );
}
