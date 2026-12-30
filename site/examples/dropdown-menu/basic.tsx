import { Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger, IconButton } from "devign";

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton variant="outline" aria-label="Invoice actions"><MoreHorizontal aria-hidden="true" /></IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem><Pencil aria-hidden="true" /> Edit <DropdownMenuShortcut>E</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem><Copy aria-hidden="true" /> Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem><Trash2 aria-hidden="true" /> Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
