import { useState } from "react";
import { Alert, AlertDescription, AlertTitle, Button } from "devign";

export default function Example() {
  const [open, setOpen] = useState(true);
  if (!open) return <Button variant="outline" onClick={() => setOpen(true)}>Show it again</Button>;

  return (
    <div className="w-[28rem] max-w-full">
      <Alert dismissible onDismiss={() => setOpen(false)}>
        <AlertTitle as="p">Tip</AlertTitle>
        <AlertDescription>Press / anywhere on this site to search.</AlertDescription>
      </Alert>
    </div>
  );
}
