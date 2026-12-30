import { Button, ConfirmDialog, toast } from "devign";

const wait = () => new Promise((done) => setTimeout(done, 1500));

export default function Example() {
  return (
    <ConfirmDialog
      trigger={<Button variant="destructive">Delete invoice</Button>}
      title="Delete invoice 1042?"
      description="It is removed for everyone. You cannot undo this."
      confirmLabel="Delete invoice"
      destructive
      onConfirm={async () => {
        await wait();
        toast({ title: "Invoice 1042 deleted" });
      }}
    />
  );
}
