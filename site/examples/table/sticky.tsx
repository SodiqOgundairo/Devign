import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "devign";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const ROTA = [
  { name: "Ada", shifts: ["Early", "Early", "Off", "Late", "Late", "Off", "Off"] },
  { name: "Finn", shifts: ["Late", "Off", "Early", "Early", "Off", "Late", "Late"] },
];

export default function Example() {
  return (
    <Table aria-label="Rota" className="min-w-[56rem]" containerClassName="rounded-lg border border-border bg-card">
      <TableHeader>
        <TableRow>
          <TableHead sticky="left">Name</TableHead>
          {DAYS.map((d) => <TableHead key={d}>{d}</TableHead>)}
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROTA.map((row) => (
          <TableRow key={row.name}>
            <TableCell sticky="left" className="font-medium">{row.name}</TableCell>
            {row.shifts.map((shift, i) => <TableCell key={DAYS[i]}>{shift}</TableCell>)}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
