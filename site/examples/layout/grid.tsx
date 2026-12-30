import { Grid } from "devign";

export default function Example() {
  return (
    <Grid cols={2} mdCols={4} gap={4}>
      {["Spring", "Summer", "Autumn", "Winter"].map((season) => (
        <div key={season} className="rounded-lg border border-border bg-card p-4">{season}</div>
      ))}
    </Grid>
  );
}
