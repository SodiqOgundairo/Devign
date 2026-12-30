import { Button, ConfirmDialog } from "devign";

export default function Example() {
  return (
    <ConfirmDialog
      trigger={<Button variant="outline">Close account</Button>}
      title="Close this account?"
      description="All 214 files are deleted today."
      requireText="close"
      confirmLabel="Close account"
      destructive
      onConfirm={() => {}}
    />
  );
}
