import { StatCard } from "devign";

export default function Example() {
  return (
    <div className="grid w-full gap-4 sm:w-[30rem] sm:grid-cols-2">
      <StatCard title="Sales today" value="£1,284" trend={{ value: 12, isPositive: true }} description="than last Tuesday" />
      <StatCard title="Refunds" value="3" trend={{ value: 4, isPositive: false }} description="than last Tuesday" />
    </div>
  );
}
