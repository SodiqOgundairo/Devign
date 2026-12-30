import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "devign";

export interface PropRow {
  name: string;
  type: string;
  required: boolean;
  default: string | null;
  description: string;
}

export interface ComponentProps {
  name: string;
  props: PropRow[];
}

/** One component's own props, read from its types. */
export function PropsTable({ name, props }: ComponentProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      <h3 id={`props-${name.toLowerCase()}`} className="font-mono text-base font-medium">{name}</h3>
      <Table aria-labelledby={`props-${name.toLowerCase()}`}>
        <TableHeader>
          <TableRow hover={false}>
            <TableHead className="pl-0">Prop</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="pr-0">Default</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {props.map((prop) => (
            <TableRow key={prop.name} hover={false} className="align-top">
              <TableCell className="pl-0 font-mono text-[0.8125rem]">
                <span className="flex flex-wrap items-center gap-2 whitespace-nowrap">
                  {prop.name}
                  {prop.required && <Badge variant="soft-primary" size="sm" className="font-sans">Required</Badge>}
                </span>
              </TableCell>
              <TableCell className="min-w-64">
                <code className="font-mono text-[0.8125rem] leading-relaxed [overflow-wrap:anywhere]">{prop.type}</code>
                {prop.description && <p className="mt-1 text-muted-foreground">{prop.description}</p>}
              </TableCell>
              <TableCell className="pr-0 font-mono text-[0.8125rem]">
                {prop.default ?? <span className="text-muted-foreground"><span aria-hidden="true">·</span><span className="sr-only">None</span></span>}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
