import { Hoverable } from "devign";

export default function Example() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {(["lift", "tilt", "spotlight", "press"] as const).map((effect) => (
        <Hoverable key={effect} effect={effect} className="rounded-lg border border-border bg-card px-6 py-8 text-center text-sm capitalize">
          {effect}
        </Hoverable>
      ))}
    </div>
  );
}
