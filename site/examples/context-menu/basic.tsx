import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "devign";

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div tabIndex={0} className="grid h-32 w-64 place-items-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
          Right click here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Move to bin</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
