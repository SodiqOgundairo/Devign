import { ScrollArea } from "devign";

const STOPS = ["Paddington", "Slough", "Reading", "Didcot", "Swindon", "Chippenham", "Bath Spa", "Bristol", "Newport", "Cardiff"];

export default function Example() {
  return (
    <ScrollArea aria-label="Stops" className="h-44 w-56 rounded-lg border border-border">
      <ul className="p-4 text-sm">
        {STOPS.map((stop) => <li key={stop} className="py-1.5">{stop}</li>)}
      </ul>
    </ScrollArea>
  );
}
