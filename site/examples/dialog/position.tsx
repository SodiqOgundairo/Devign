import { Button, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "devign";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "center", "bottom"] as const).map((position) => (
        <Dialog key={position}>
          <DialogTrigger asChild><Button variant="outline" className="capitalize">{position}</Button></DialogTrigger>
          <DialogContent position={position} size="md">
            <DialogHeader>
              <DialogTitle>What is new</DialogTitle>
              <DialogDescription>You can now share albums with a link.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
