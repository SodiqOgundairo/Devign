import { Avatar, AvatarFallback } from "devign";

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Avatar><AvatarFallback>AO</AvatarFallback></Avatar>
      <span>Ada Obi</span>
    </div>
  );
}
