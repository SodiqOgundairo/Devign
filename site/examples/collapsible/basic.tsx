import { Collapsible, CollapsibleContent, CollapsibleTrigger, SwitchField } from "devign";

export default function Example() {
  return (
    <Collapsible className="w-72 max-w-full">
      <CollapsibleTrigger>More options</CollapsibleTrigger>
      <CollapsibleContent>
        <SwitchField label="Include archived files" />
      </CollapsibleContent>
    </Collapsible>
  );
}
