import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "devign";

export default function Example() {
  return (
    <Table aria-label="Trains">
      <TableHeader>
        <TableRow><TableHead>To</TableHead><TableHead>Leaves</TableHead><TableHead className="text-right">Platform</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        <TableRow><TableCell>Bristol</TableCell><TableCell>09:12</TableCell><TableCell className="text-right">4</TableCell></TableRow>
        <TableRow><TableCell>Cardiff</TableCell><TableCell>09:30</TableCell><TableCell className="text-right">2</TableCell></TableRow>
        <TableRow><TableCell>Leeds</TableCell><TableCell>09:41</TableCell><TableCell className="text-right">7</TableCell></TableRow>
      </TableBody>
    </Table>
  );
}
