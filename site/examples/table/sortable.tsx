import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, useSortable } from "devign";

const STOCK = [
  { item: "Flour", left: 42, price: 1.8 },
  { item: "Butter", left: 9, price: 2.4 },
  { item: "Yeast", left: 120, price: 0.95 },
];

export default function Example() {
  const { sorted, getSortProps } = useSortable(STOCK, { initialKey: "item" });

  return (
    <Table aria-label="Stock">
      <TableHeader>
        <TableRow>
          <TableHead {...getSortProps("item")}>Item</TableHead>
          <TableHead {...getSortProps("left")}>In stock</TableHead>
          <TableHead {...getSortProps("price")}>Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map((row) => (
          <TableRow key={row.item}>
            <TableCell>{row.item}</TableCell>
            <TableCell className="tabular-nums">{row.left}</TableCell>
            <TableCell className="tabular-nums">£{row.price.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
