import { Star } from "lucide-react";
import { Toggle } from "devign";

export default function Example() {
  return (
    <Toggle variant="outline" defaultPressed>
      <Star aria-hidden="true" className="h-4 w-4" />
      Favourite
    </Toggle>
  );
}
