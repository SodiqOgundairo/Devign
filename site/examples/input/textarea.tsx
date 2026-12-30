import { FormField, Textarea } from "devign";

export default function Example() {
  return (
    <div className="w-80 max-w-full">
      <FormField label="Message" hint="We reply within a day">
        <Textarea rows={4} />
      </FormField>
    </div>
  );
}
