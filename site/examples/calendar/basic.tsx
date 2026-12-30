import { useState } from "react";
import { Calendar } from "devign";

export default function Example() {
  const [day, setDay] = useState<Date | null>(null);
  return <Calendar value={day} onChange={setDay} weekStartsOn={1} />;
}
