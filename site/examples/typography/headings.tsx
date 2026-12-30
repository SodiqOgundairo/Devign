import { Heading } from "devign";

export default function Example() {
  return (
    <div className="grid gap-3">
      <Heading as="h4" size="4xl">Extra large</Heading>
      <Heading as="h4" size="2xl">The default size</Heading>
      <Heading as="h4" size="md" weight="medium">Small and medium weight</Heading>
    </div>
  );
}
