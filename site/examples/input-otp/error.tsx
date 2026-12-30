import { FormField, InputOTP } from "devign";

export default function Example() {
  return (
    <FormField label="Code from your email" error="That code has expired. We have sent a new one.">
      <InputOTP length={4} defaultValue="4821" />
    </FormField>
  );
}
