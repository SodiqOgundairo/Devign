import { useState } from "react";
import { CurrencyInput, FormField } from "devign";

export default function Example() {
  const [price, setPrice] = useState<number | null>(1250);

  return (
    <div className="grid w-72 max-w-full gap-5">
      <FormField label="Price">
        <CurrencyInput currency="GBP" locale="en-GB" value={price} onValueChange={setPrice} />
      </FormField>
      <FormField label="Delivery">
        <CurrencyInput currency="NGN" locale="en-NG" defaultValue={4500} />
      </FormField>
    </div>
  );
}
