import { FormField, PhoneInput } from "devign";

export default function Example() {
  return (
    <div className="w-80 max-w-full">
      <FormField label="Shop phone">
        <PhoneInput defaultCountry="NG" countries={["GH", "KE", "NG", "ZA"]} />
      </FormField>
    </div>
  );
}
