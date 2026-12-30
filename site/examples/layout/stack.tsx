import { Button, Stack } from "devign";

export default function Example() {
  return (
    <Stack direction="row" gap={3} align="center" wrap>
      <Button>Save</Button>
      <Button variant="outline">Preview</Button>
      <Button variant="ghost">Cancel</Button>
    </Stack>
  );
}
