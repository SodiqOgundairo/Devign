import { useState } from "react";
import { DateRangePicker, FormField, type DateRange } from "devign";

const lastDays = (n: number) => () => ({ start: new Date(Date.now() - (n - 1) * 864e5), end: new Date() });

export default function Example() {
  const [range, setRange] = useState<DateRange | null>(null);

  return (
    <div className="w-80 max-w-full">
      <FormField label="Report period">
        <DateRangePicker
          format="dd/mm/yyyy"
          weekStartsOn={1}
          value={range}
          onChange={setRange}
          onClear={() => setRange(null)}
          presets={[
            { label: "Last 7 days", range: lastDays(7) },
            { label: "Last 30 days", range: lastDays(30) },
          ]}
        />
      </FormField>
    </div>
  );
}
