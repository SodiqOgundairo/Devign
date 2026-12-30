import { useRef, useState } from "react";
import { Combobox, type ComboboxOption } from "devign";

const BOOKS = ["Beloved", "Emma", "Homegoing", "Middlemarch", "Persuasion", "Things Fall Apart"];

export default function Example() {
  const [options, setOptions] = useState<ComboboxOption[]>([]);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Swap the timer for your own request.
  const search = (query: string) => {
    clearTimeout(timer.current);
    setLoading(true);
    timer.current = setTimeout(() => {
      const found = BOOKS.filter((b) => b.toLowerCase().includes(query.toLowerCase()));
      setOptions(found.map((b) => ({ value: b, label: b })));
      setLoading(false);
    }, 500);
  };

  return (
    <div className="w-72 max-w-full">
      <Combobox
        aria-label="Book"
        placeholder="Find a book"
        searchPlaceholder="Type a title"
        emptyText="No book with that title"
        options={options}
        loading={loading}
        onSearch={search}
      />
    </div>
  );
}
