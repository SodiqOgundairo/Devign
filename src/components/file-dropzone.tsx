import * as React from "react";
import { File as FileIcon, Upload, X } from "lucide-react";
import { useFieldControl } from "../lib/field";
import { cn } from "../lib/utils";

/**
 * FileDropzone — choose files, or drop them in. The button always works;
 * dropping is the extra.
 *
 *   <FileDropzone
 *     accept="image/*,.pdf" maxSize={5 * 1024 * 1024} multiple
 *     value={files} onValueChange={setFiles}
 *   />
 *
 * It picks and checks files. Sending them is up to you.
 */

export interface FileRejection {
  file: File;
  reason: "type" | "size" | "count";
}

export interface FileDropzoneProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  value?: File[];
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  /** Files that were turned away. The zone also shows why. */
  onReject?: (rejections: FileRejection[]) => void;
  /** Same format as the native attribute: "image/*,.pdf". */
  accept?: string;
  /** In bytes, per file. */
  maxSize?: number;
  maxFiles?: number;
  multiple?: boolean;
  disabled?: boolean;
  /** Default: "Choose a file" or "Choose files". */
  buttonLabel?: string;
  /** What is allowed, in words: "PDF or image, up to 5 MB". */
  hint?: React.ReactNode;
}

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let n = bytes / 1024;
  let u = 0;
  while (n >= 1024 && u < units.length - 1) {
    n /= 1024;
    u++;
  }
  return `${n < 10 ? Number(n.toFixed(1)) : Math.round(n)} ${units[u]}`;
};

/** The browser only applies `accept` to its own picker, not to drops. */
const matches = (file: File, accept?: string) => {
  if (!accept) return true;
  return accept
    .split(",")
    .map((a) => a.trim().toLowerCase())
    .filter(Boolean)
    .some((a) =>
      a.startsWith(".")
        ? file.name.toLowerCase().endsWith(a)
        : a.endsWith("/*")
          ? file.type.startsWith(a.slice(0, -1))
          : file.type === a,
    );
};

const FileDropzone = React.forwardRef<HTMLDivElement, FileDropzoneProps>(
  (
    {
      value,
      defaultValue = [],
      onValueChange,
      onReject,
      accept,
      maxSize = Infinity,
      maxFiles: maxFilesProp,
      multiple = false,
      disabled = false,
      buttonLabel,
      hint,
      id,
      className,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) => {
    const maxFiles = multiple ? (maxFilesProp ?? Infinity) : 1;
    const [internal, setInternal] = React.useState(defaultValue);
    const [rejected, setRejected] = React.useState<FileRejection[]>([]);
    const [over, setOver] = React.useState(false);
    const input = React.useRef<HTMLInputElement>(null);
    const hintId = React.useId();
    const field = useFieldControl(
      { id, "aria-describedby": describedBy },
      { describedBy: hint ? hintId : undefined },
    );
    const files = value ?? internal;

    const set = (next: File[]) => {
      setInternal(next);
      onValueChange?.(next);
    };

    const take = (incoming: File[]) => {
      // A single picker replaces its file; a multiple one adds to the list.
      const next = multiple ? [...files] : [];
      const refused: FileRejection[] = [];
      for (const file of incoming) {
        const already = next.some(
          (f) => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified,
        );
        if (already) continue;
        if (!matches(file, accept)) refused.push({ file, reason: "type" });
        else if (file.size > maxSize) refused.push({ file, reason: "size" });
        else if (next.length >= maxFiles) refused.push({ file, reason: "count" });
        else next.push(file);
      }
      setRejected(refused);
      if (refused.length) onReject?.(refused);
      if (next.length !== files.length || next.some((f, i) => f !== files[i])) {
        // Keep the old file if its replacement was refused.
        if (next.length || !refused.length) set(next);
      }
    };

    const explain = ({ file, reason }: FileRejection) =>
      ({
        type: `${file.name} is not a type we can take.`,
        size: `${file.name} is ${formatSize(file.size)}. The limit is ${formatSize(maxSize)}.`,
        count:
          maxFiles === 1
            ? `${file.name} was left out. Only one file fits here.`
            : `${file.name} was left out. The limit is ${maxFiles} files.`,
      })[reason];

    return (
      <div ref={ref} className={cn("grid grid-cols-1 gap-3", className)} {...props}>
        <div
          data-over={over || undefined}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setOver(true);
          }}
          onDragLeave={(e) => {
            // Moving onto a child also fires this.
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false);
          }}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            if (!disabled) take(Array.from(e.dataTransfer.files));
          }}
          className={cn(
            "flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border bg-background px-6 py-8 text-center text-sm transition-colors",
            "data-over:border-primary data-over:bg-primary/5",
            disabled && "opacity-50",
          )}
        >
          <Upload aria-hidden="true" className="h-6 w-6 text-muted-foreground" />
          <div>
            <button
              type="button"
              disabled={disabled}
              {...field}
              onClick={() => input.current?.click()}
              className="rounded font-semibold text-[color:var(--color-primary-ink,var(--color-primary))] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed"
            >
              {buttonLabel ?? (multiple ? "Choose files" : "Choose a file")}
            </button>{" "}
            <span className="text-muted-foreground">or drop {multiple ? "them" : "it"} here</span>
          </div>
          {hint && (
            <p id={hintId} className="text-xs text-muted-foreground">
              {hint}
            </p>
          )}
          <input
            ref={input}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            tabIndex={-1}
            aria-hidden="true"
            className="hidden"
            onChange={(e) => {
              take(Array.from(e.target.files ?? []));
              // So choosing the same file again still counts as a change.
              e.target.value = "";
            }}
          />
        </div>

        {rejected.length > 0 && (
          <ul
            role="alert"
            className="m-0 grid list-none grid-cols-1 gap-1 break-words p-0 text-sm text-[color:var(--color-error-ink,var(--color-error))]"
          >
            {rejected.map((r, i) => (
              <li key={i}>{explain(r)}</li>
            ))}
          </ul>
        )}

        {files.length > 0 && (
          <ul aria-label="Chosen files" className="m-0 grid list-none grid-cols-1 gap-2 p-0">
            {files.map((file, i) => (
              <li
                key={`${file.name}-${i}`}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2 text-sm text-card-foreground"
              >
                <FileIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate">{file.name}</span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {formatSize(file.size)}
                </span>
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={`Remove ${file.name}`}
                  onClick={() => set(files.filter((_, j) => j !== i))}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  },
);
FileDropzone.displayName = "FileDropzone";

export { FileDropzone };
