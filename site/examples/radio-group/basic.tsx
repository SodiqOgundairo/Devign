import { Label, RadioGroup, RadioGroupItem } from "devign";

export default function Example() {
  return (
    <RadioGroup defaultValue="post" aria-label="How to reach you">
      <div className="flex items-center gap-2"><RadioGroupItem value="email" id="by-email" /><Label htmlFor="by-email">Email</Label></div>
      <div className="flex items-center gap-2"><RadioGroupItem value="phone" id="by-phone" /><Label htmlFor="by-phone">Phone</Label></div>
      <div className="flex items-center gap-2"><RadioGroupItem value="post" id="by-post" /><Label htmlFor="by-post">Post</Label></div>
    </RadioGroup>
  );
}
