import { Badge, DetailItem, DetailList } from "devign";

export default function Example() {
  return (
    <DetailList>
      <DetailItem label="Name">Ada Obi</DetailItem>
      <DetailItem label="Plan"><Badge variant="soft-primary">Family</Badge></DetailItem>
      <DetailItem label="Renews">14/03/2027</DetailItem>
      <DetailItem label="Phone" empty="Not added" />
    </DetailList>
  );
}
