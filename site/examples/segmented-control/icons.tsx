import { LayoutGrid, List } from "lucide-react";
import { SegmentedControl } from "devign";

export default function Example() {
  return (
    <div className="w-72 max-w-full">
      <SegmentedControl
        aria-label="Layout"
        defaultValue="list"
        fullWidth
        options={[
          { value: "list", label: "List", icon: <List aria-hidden="true" /> },
          { value: "grid", label: "Grid", icon: <LayoutGrid aria-hidden="true" /> },
        ]}
      />
    </div>
  );
}
