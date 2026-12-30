import { Bike, Store } from "lucide-react";
import { RadioCard, RadioGroup } from "devign";

export default function Example() {
  return (
    <RadioGroup defaultValue="courier" aria-label="Delivery" className="w-96 max-w-full">
      <RadioCard value="courier" icon={<Bike aria-hidden="true" />} title="Courier" description="Today, 2 to 4pm" aside="£4.50" />
      <RadioCard value="collect" icon={<Store aria-hidden="true" />} title="Collect" description="Ready in an hour" aside="Free" />
    </RadioGroup>
  );
}
