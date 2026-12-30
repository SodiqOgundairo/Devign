import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "devign";

export default function Example() {
  return (
    <Select>
      <SelectTrigger aria-label="Venue" className="w-72 max-w-full"><SelectValue placeholder="Choose a venue" /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Indoors</SelectLabel>
          <SelectItem value="hall">Town hall</SelectItem>
          <SelectItem value="library">Library</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Outdoors</SelectLabel>
          <SelectItem value="park">Park</SelectItem>
          <SelectItem value="pier" disabled>Pier (closed)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
