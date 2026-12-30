import { useState } from "react";
import { FileDropzone } from "devign";

export default function Example() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className="w-96 max-w-full">
      <FileDropzone
        aria-label="Receipts"
        accept="image/*,.pdf"
        maxSize={5 * 1024 * 1024}
        maxFiles={3}
        multiple
        hint="Images or PDFs, up to 5 MB each"
        value={files}
        onValueChange={setFiles}
      />
    </div>
  );
}
