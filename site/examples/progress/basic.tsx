import { Progress } from "devign";

export default function Example() {
  return (
    <div className="grid w-72 max-w-full gap-2">
      <div className="flex justify-between text-sm"><span>Uploading photos</span><span>12 of 20</span></div>
      <Progress aria-label="Uploading photos" value={60} />
    </div>
  );
}
