import { Inbox } from "lucide-react";
import { EmptyState, toast } from "devign";

export default function Example() {
  return (
    <EmptyState
      icon={<Inbox aria-hidden="true" />}
      title="No orders yet"
      description="They show up here as soon as someone buys."
      action={{ label: "Share your shop", onClick: () => toast({ title: "Link copied" }) }}
    />
  );
}
