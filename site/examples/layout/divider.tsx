import { Button, Divider, Stack } from "devign";

export default function Example() {
  return (
    <Stack gap={4} className="mx-auto max-w-xs">
      <Button>Continue with email</Button>
      <Divider label="or" />
      <Button variant="outline">Use a passkey</Button>
    </Stack>
  );
}
