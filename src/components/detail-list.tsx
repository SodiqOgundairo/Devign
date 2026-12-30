import * as React from "react";
import { cn } from "../lib/utils";

/**
 * DetailList — labels and their values, as a real <dl>.
 *
 *   <DetailList>
 *     <DetailItem label="Status">Active</DetailItem>
 *     <DetailItem label="Joined">12/03/2026</DetailItem>
 *   </DetailList>
 */

export interface DetailListProps extends React.HTMLAttributes<HTMLDListElement> {
  /** "rows" (default) sets label beside value; "stacked" sets it above. */
  layout?: "rows" | "stacked";
}

const DetailList = React.forwardRef<HTMLDListElement, DetailListProps>(
  ({ className, layout = "rows", ...props }, ref) => (
    <dl
      ref={ref}
      data-layout={layout}
      className={cn(
        "group/details text-sm",
        layout === "rows"
          ? "divide-y divide-border"
          : "grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-4",
        className,
      )}
      {...props}
    />
  ),
);
DetailList.displayName = "DetailList";

export interface DetailItemProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  /** Shown when there is no value. Default: "Not set". */
  empty?: React.ReactNode;
}

const DetailItem = React.forwardRef<HTMLDivElement, DetailItemProps>(
  ({ label, empty = "Not set", children, className, ...props }, ref) => {
    const blank = children === null || children === undefined || children === "";
    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-0.5",
          "group-data-[layout=rows]/details:py-3 sm:group-data-[layout=rows]/details:grid-cols-[minmax(8rem,1fr)_2fr] sm:group-data-[layout=rows]/details:gap-4",
          className,
        )}
        {...props}
      >
        <dt className="text-muted-foreground">{label}</dt>
        <dd className={cn("m-0 min-w-0 break-words", blank ? "text-muted-foreground" : "font-medium")}>
          {blank ? empty : children}
        </dd>
      </div>
    );
  },
);
DetailItem.displayName = "DetailItem";

export { DetailList, DetailItem };
