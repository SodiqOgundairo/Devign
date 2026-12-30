import { useState } from "react";
import { Calendar } from "devign";

export default function Example() {
  const [day, setDay] = useState<Date | null>(null);
  const [today] = useState(() => new Date());
  const [inThirty] = useState(() => new Date(Date.now() + 30 * 864e5));

  return <Calendar value={day} onChange={setDay} minDate={today} maxDate={inThirty} weekStartsOn={1} />;
}
