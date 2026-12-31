import { useState } from "react";
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, FormField, Input } from "devign";

export default function Example() {
  const [saved, setSaved] = useState("Ada Obi");
  const [name, setName] = useState(saved);
  const [open, setOpen] = useState(false);

  const onOpenChange = (next: boolean) => {
    setName(saved);
    setOpen(next);
  };
  const save = () => {
    setSaved(name);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange} dirty={name !== saved}>
      <DialogTrigger asChild><Button variant="outline">Edit profile</Button></DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change the name, then press Escape.</DialogDescription>
        </DialogHeader>
        <FormField label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} /></FormField>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
          <Button onClick={save}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
