import { Avatar, AvatarFallback, Button, HoverCard, HoverCardContent, HoverCardTrigger } from "devign";

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild><Button asChild variant="link"><a href="#examples">Ada Obi</a></Button></HoverCardTrigger>
      <HoverCardContent>
        <div className="flex items-center gap-3">
          <Avatar><AvatarFallback>AO</AvatarFallback></Avatar>
          <div className="text-sm">
            <p className="font-medium">Ada Obi</p>
            <p className="text-muted-foreground">Illustrator, Leeds</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
