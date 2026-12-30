import { Button, FormField, Input, Popover, PopoverContent, PopoverTrigger } from "devign";

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">Set a goal</Button></PopoverTrigger>
      <PopoverContent aria-label="Set a goal">
        <FormField label="Steps a day" hint="Most people start with 6,000">
          <Input inputMode="numeric" defaultValue="6000" />
        </FormField>
      </PopoverContent>
    </Popover>
  );
}
