import { Blockquote, Code, Lead, Text } from "devign";

export default function Example() {
  return (
    <div className="grid max-w-md gap-4">
      <Lead>An opening line that sets up the rest.</Lead>
      <Text>Body text, with <Code>inline code</Code> when you need it.</Text>
      <Text size="sm" variant="muted">Something less important.</Text>
      <Blockquote>Measure twice, cut once.</Blockquote>
    </div>
  );
}
