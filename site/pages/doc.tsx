import { memo } from "react";
import { toast } from "devign";
import { TextLink } from "../parts/text-link";
import type { Doc } from "../routes";

/** The guide's own HTML. One listener serves all its copy buttons. */
const Guide = memo(function Guide({ html }: { html: string }) {
  const copy = async (e: React.MouseEvent) => {
    const button = (e.target as Element).closest(".doc-copy");
    const code = button?.previousElementSibling?.textContent;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      toast({ title: "Code copied" });
    } catch {
      toast({ title: "Could not copy", description: "Select the code and copy it by hand." });
    }
  };
  return <div className="doc" onClick={copy} dangerouslySetInnerHTML={{ __html: html }} />;
});

export function DocPage({ doc }: { doc: Doc }) {
  return (
    <>
      {doc.headings.length > 2 && (
        <nav aria-label="On this page" className="mb-10">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {doc.headings.map((h) => <li key={h.id}><TextLink href={`#${h.id}`} dangerouslySetInnerHTML={{ __html: h.title }} /></li>)}
          </ul>
        </nav>
      )}
      <Guide html={doc.html} />
    </>
  );
}
