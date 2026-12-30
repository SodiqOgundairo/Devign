import { Archive, Reply } from "lucide-react";
import { IconButton, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "devign";

export default function Example() {
  return (
    <TooltipProvider>
      <div className="flex gap-2">
        <Tooltip>
          <TooltipTrigger asChild><IconButton variant="outline" aria-label="Reply"><Reply aria-hidden="true" /></IconButton></TooltipTrigger>
          <TooltipContent>Reply</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild><IconButton variant="outline" aria-label="Archive"><Archive aria-hidden="true" /></IconButton></TooltipTrigger>
          <TooltipContent>Archive</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
