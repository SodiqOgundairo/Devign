import { Spinner } from "devign";

export default function Example() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" variant="accent" />
    </div>
  );
}
