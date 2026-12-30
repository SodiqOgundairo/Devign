import { InfoTip } from "devign";

export default function Example() {
  return (
    <p className="flex items-center gap-1.5">
      Service charge
      <InfoTip label="What is the service charge?">It goes to the staff, in full. You can ask to remove it.</InfoTip>
    </p>
  );
}
