import { FormField, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "devign";

export default function Example() {
  return (
    <div className="w-72 max-w-full">
      <FormField label="Country">
        <Select>
          <SelectTrigger><SelectValue placeholder="Choose one" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="gb">United Kingdom</SelectItem>
            <SelectItem value="gh">Ghana</SelectItem>
            <SelectItem value="ie">Ireland</SelectItem>
            <SelectItem value="ng">Nigeria</SelectItem>
          </SelectContent>
        </Select>
      </FormField>
    </div>
  );
}
