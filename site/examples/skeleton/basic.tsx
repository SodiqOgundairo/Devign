import { Skeleton, SkeletonText } from "devign";

export default function Example() {
  return (
    <div className="grid w-72 max-w-full gap-5" aria-busy="true" aria-label="Loading people" role="group">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex items-center gap-3">
          <Skeleton size="avatar" />
          <div className="flex-1"><SkeletonText lines={2} /></div>
        </div>
      ))}
    </div>
  );
}
