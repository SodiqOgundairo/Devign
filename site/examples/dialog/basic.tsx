import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, FormField, Input } from "devign";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Rename album</Button></DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Rename album</DialogTitle>
          <DialogDescription>Everyone it is shared with sees the new name.</DialogDescription>
        </DialogHeader>
        <FormField label="Name"><Input defaultValue="Summer in Wales" /></FormField>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
          <DialogClose asChild><Button>Rename</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
