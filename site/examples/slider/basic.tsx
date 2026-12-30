import { useState } from "react";
import { Slider } from "devign";

export default function Example() {
  const [volume, setVolume] = useState(40);

  return (
    <div className="w-72 max-w-full">
      <Slider aria-label="Volume" showValue value={volume} onChange={(v) => setVolume(v as number)} formatValue={(v) => `${v}%`} />
    </div>
  );
}
