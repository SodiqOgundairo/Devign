import { Separator } from "devign";

export default function Example() {
  return (
    <div className="w-64 max-w-full">
      <p>Ada Obi</p>
      <Separator className="my-3" />
      <div className="flex h-5 items-center gap-3 text-sm">
        <span>12 posts</span>
        <Separator orientation="vertical" />
        <span>340 followers</span>
      </div>
    </div>
  );
}
