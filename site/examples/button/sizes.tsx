import { ArrowRight, Download } from "lucide-react";
import { Button } from "devign";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button leftIcon={<Download aria-hidden="true" />}>Download</Button>
      <Button size="lg" rightIcon={<ArrowRight aria-hidden="true" />}>Continue</Button>
    </div>
  );
}
