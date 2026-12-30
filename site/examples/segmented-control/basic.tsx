import { SegmentedControl } from "devign";

export default function Example() {
  return (
    <SegmentedControl
      aria-label="Period"
      defaultValue="week"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  );
}
