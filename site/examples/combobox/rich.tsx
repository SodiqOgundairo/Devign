import { Building2, House, Store } from "lucide-react";
import { Combobox, FormField } from "devign";

export default function Example() {
  return (
    <div className="w-80 max-w-full">
      <FormField label="Deliver to">
        <Combobox
          clearable
          defaultValue="home"
          searchPlaceholder="Try “office”"
          options={[
            { value: "home", label: "Home", description: "14 Mill Lane, Leeds", icon: <House /> },
            { value: "work", label: "Work", description: "3 Dock Street, Leeds", icon: <Building2 />, keywords: ["office"] },
            { value: "shop", label: "Collect in store", description: "Ready in two hours", icon: <Store />, keywords: ["pick up"] },
          ]}
        />
      </FormField>
    </div>
  );
}
