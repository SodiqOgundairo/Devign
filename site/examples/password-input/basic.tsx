import { FormField, PasswordInput } from "devign";

export default function Example() {
  return (
    <div className="w-80 max-w-full">
      <FormField label="New password" hint="At least 12 characters">
        <PasswordInput autoComplete="new-password" />
      </FormField>
    </div>
  );
}
