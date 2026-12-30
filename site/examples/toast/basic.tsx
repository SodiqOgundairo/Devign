import { Button, ToastAction, toast } from "devign";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: "Message archived",
            action: <ToastAction altText="Undo archive">Undo</ToastAction>,
          })
        }
      >
        Archive
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({ variant: "destructive", title: "Could not send", description: "Your message is still here. Try again." })
        }
      >
        Send with an error
      </Button>
    </div>
  );
}
