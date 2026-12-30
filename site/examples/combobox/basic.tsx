import { Combobox, FormField } from "devign";

const BANKS = ["Barclays", "Co-operative Bank", "HSBC", "Lloyds", "Monzo", "NatWest", "Santander", "Starling"];

export default function Example() {
  return (
    <div className="w-72 max-w-full">
      <FormField label="Bank">
        <Combobox
          placeholder="Choose your bank"
          searchPlaceholder="Search banks"
          options={BANKS.map((name) => ({ value: name, label: name }))}
        />
      </FormField>
    </div>
  );
}
