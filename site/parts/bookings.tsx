import { useState, type FormEvent } from "react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FormField,
  Input,
  SegmentedControl,
  StatusBadge,
  SwitchField,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "devign";

const TIMES = ["18:00", "19:30", "21:00"];
const START = [
  { name: "Obi", people: 4, time: "18:00", here: true },
  { name: "Walsh", people: 2, time: "19:30", here: false },
  { name: "Tan", people: 6, time: "21:00", here: false },
];

/** A working screen made only of Devign, so a theme can be judged on something real. */
export function Bookings() {
  const [bookings, setBookings] = useState(START);
  const [name, setName] = useState("");
  const [time, setTime] = useState("19:30");
  const [terrace, setTerrace] = useState(true);
  const [error, setError] = useState("");

  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Add a name for the table");
    setBookings([...bookings, { name: name.trim(), people: 2, time, here: false }].sort((a, b) => a.time.localeCompare(b.time)));
    setName("");
  };

  return (
    <Card variant="solid" animated={false}>
      <CardHeader className="flex-row items-baseline justify-between">
        <CardTitle>Tables tonight</CardTitle>
        <span className="text-sm text-muted-foreground" role="status">{bookings.length} booked</span>
      </CardHeader>
      <CardContent className="grid grid-cols-[minmax(0,1fr)] gap-8 pt-0 md:grid-cols-2">
        <form onSubmit={add} noValidate className="grid content-start gap-5">
          <FormField label="Name" error={error}>
            <Input value={name} maxLength={40} autoComplete="off" onChange={(e) => { setName(e.target.value); setError(""); }} />
          </FormField>
          <SegmentedControl aria-label="Time" fullWidth value={time} onValueChange={setTime} options={TIMES.map((t) => ({ value: t, label: t }))} />
          <SwitchField label="Terrace open" checked={terrace} onCheckedChange={setTerrace} />
          <Button type="submit" className="justify-self-start">Add table for two</Button>
        </form>
        <Table aria-label="Tables tonight" containerClassName="max-h-64">
          <TableHeader>
            <TableRow hover={false}><TableHead className="pl-0">Name</TableHead><TableHead>Time</TableHead><TableHead className="pr-0 text-right">Status</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((b, i) => (
              <TableRow key={`${b.name}-${i}`}>
                <TableCell className="pl-0 [overflow-wrap:anywhere]">{b.name} <span className="whitespace-nowrap text-muted-foreground">for {b.people}</span></TableCell>
                <TableCell className="tabular-nums">{b.time}</TableCell>
                <TableCell className="pr-0 text-right"><StatusBadge status={b.here ? "active" : "pending"}>{b.here ? "Seated" : "Due"}</StatusBadge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
