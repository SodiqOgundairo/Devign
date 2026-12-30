import { useState } from "react";
import { Slider } from "devign";

export default function Example() {
  const [price, setPrice] = useState<[number, number]>([20, 80]);

  return (
    <div className="grid w-72 max-w-full gap-4">
      <p className="text-sm">£{price[0]} to £{price[1]}</p>
      <Slider aria-label="Price" step={5} value={price} onChange={(v) => setPrice(v as [number, number])} formatValue={(v) => `£${v}`} />
    </div>
  );
}
