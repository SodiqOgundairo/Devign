import { useState } from "react";
import { Button } from "devign";

export default function Example() {
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 2000);
  };

  return (
    <Button isLoading={saving} onClick={save}>
      {saving ? "Saving…" : "Save changes"}
    </Button>
  );
}
