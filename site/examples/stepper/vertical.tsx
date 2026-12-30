import { Stepper } from "devign";

export default function Example() {
  return (
    <Stepper
      orientation="vertical"
      current={2}
      steps={[
        { title: "Order received", description: "Tuesday, 9:14am" },
        { title: "Packed", description: "Tuesday, 2:30pm" },
        { title: "On its way", description: "Arrives by 6pm" },
        { title: "Delivered" },
      ]}
    />
  );
}
