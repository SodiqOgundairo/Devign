import { CopyButton } from "devign";

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <CopyButton value="https://example.com/invite/8KX2">Copy link</CopyButton>
      <CopyButton value="8KX2" label="Copy invite code" />
    </div>
  );
}
