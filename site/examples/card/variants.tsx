import { Card, CardContent } from "devign";

export default function Example() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {(["glass", "solid", "flat", "outline", "ghost"] as const).map((variant) => (
        <Card key={variant} variant={variant}>
          <CardContent padding="sm" className="capitalize">{variant}</CardContent>
        </Card>
      ))}
    </div>
  );
}
