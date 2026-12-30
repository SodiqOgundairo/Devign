import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Undo2 } from "lucide-react";
import * as Devign from "devign";
import {
  Button,
  CopyButton,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  EmptyState,
  FormField,
  IconButton,
  Input,
  NumberInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SwitchField,
  cn,
} from "devign";
import { PALETTE, REGISTRY, type Field, type Value } from "../builder/registry";
import { START, add, create, find, move, remove, toCode, update, type Node } from "../builder/tree";

const STORE = "devign-builder";
const TYPE = "application/x-devign";
const nextId = () => crypto.randomUUID();

const isTree = (value: unknown): value is Node[] =>
  Array.isArray(value) && value.every((n) => n && typeof n.id === "string" && n.type in REGISTRY && isTree(n.children));

function Drawn({ node, selected }: { node: Node; selected: string | null }): ReactNode {
  const Component = (Devign as unknown as Record<string, ComponentType<Record<string, unknown>>>)[node.type];
  const def = REGISTRY[node.type];
  const empty = def.holds && !node.children.length;
  const children = node.text ?? (node.children.length ? node.children.map((c) => <Drawn key={c.id} node={c} selected={selected} />) : undefined);
  return (
    <Component
      {...node.props}
      {...(["Card", "Alert"].includes(node.type) && { animated: false })}
      data-node={node.id}
      className={cn(
        selected === node.id && "outline outline-2 outline-offset-4 outline-ring",
        empty && "min-h-14 rounded-md border border-dashed border-muted-foreground",
      )}
    >
      {children}
    </Component>
  );
}

/** Every component as a list, so the builder works without a mouse. */
function Outline({ nodes, selected, onSelect, depth = 0 }: { nodes: Node[]; selected: string | null; onSelect: (id: string) => void; depth?: number }) {
  return (
    <ul className={cn(depth > 0 && "ml-3 border-l border-border pl-2")}>
      {nodes.map((n) => (
        <li key={n.id}>
          <button
            type="button"
            aria-pressed={selected === n.id}
            onClick={() => onSelect(n.id)}
            className={cn(
              "min-h-8 w-full truncate rounded-md px-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring max-lg:min-h-11",
              selected === n.id ? "bg-primary/10 font-medium text-[color:var(--color-primary-ink)]" : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
            )}
          >
            {REGISTRY[n.type].label}
          </button>
          {n.children.length > 0 && <Outline nodes={n.children} selected={selected} onSelect={onSelect} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

function Setting({ field, value, onChange }: { field: Field; value: Value | undefined; onChange: (value: Value) => void }) {
  if (field.type === "boolean") return <SwitchField label={field.label} checked={Boolean(value)} onCheckedChange={onChange} />;
  if (field.type === "select") {
    return (
      <FormField label={field.label}>
        <Select value={value === undefined ? "" : String(value)} onValueChange={(v) => onChange(field.options.find((o) => String(o) === v)!)}>
          <SelectTrigger><SelectValue placeholder="Default" /></SelectTrigger>
          <SelectContent>{field.options.map((o) => <SelectItem key={o} value={String(o)}>{o}</SelectItem>)}</SelectContent>
        </Select>
      </FormField>
    );
  }
  if (field.type === "number") {
    return <FormField label={field.label}><NumberInput min={field.min} max={field.max} value={Number(value ?? field.min)} onChange={onChange} /></FormField>;
  }
  return <FormField label={field.label}><Input value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} /></FormField>;
}

const H2 = "mb-3 font-semibold";

export function BuilderPage() {
  const [tree, setTree] = useState<Node[]>(START);
  const [past, setPast] = useState<Node[][]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const canvas = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const code = useMemo(() => toCode(tree), [tree]);
  const node = find(tree, selected);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORE) ?? "null");
      if (isTree(saved)) setTree(saved);
    } catch {
      // Nothing usable saved: keep the starting point.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORE, JSON.stringify(tree));
    } catch {
      // Private browsing.
    }
  }, [ready, tree]);

  const change = (next: Node[], note = "") => {
    setPast((p) => [...p.slice(-49), tree]);
    setTree(next);
    setMessage(note);
  };

  const insert = (type: string, into: string | null) => {
    const made = create(type, nextId);
    change(add(tree, made, into), `${REGISTRY[type].label} added`);
    setSelected(made.id);
  };

  /** The smallest component under the pointer. The canvas itself cannot be used, only looked at. */
  const at = (x: number, y: number) => {
    const hits = [...(canvas.current?.querySelectorAll<HTMLElement>("[data-node]") ?? [])]
      .map((el) => ({ id: el.dataset.node!, box: el.getBoundingClientRect() }))
      .filter(({ box }) => x >= box.left - 4 && x <= box.right + 4 && y >= box.top - 4 && y <= box.bottom + 4)
      .sort((a, b) => a.box.width * a.box.height - b.box.width * b.box.height);
    return hits[0]?.id ?? null;
  };

  const part = node && !REGISTRY[node.type].group;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 xl:grid-cols-[11rem_minmax(0,1fr)_16rem]">
      <section aria-labelledby="add" className="hidden xl:row-span-2 xl:block">
        <h2 id="add" className={H2}>Add</h2>
        <div className="grid gap-5">
          {PALETTE.map(({ group, types }) => (
            <div key={group}>
              <h3 className="mb-1 text-sm text-muted-foreground">{group}</h3>
              <ul className="grid gap-0.5">
                {types.map((type) => (
                  <li key={type}>
                    <Button
                      variant="ghost"
                      size="sm"
                      animated={false}
                      draggable
                      onDragStart={(e: React.DragEvent) => e.dataTransfer.setData(TYPE, type)}
                      onClick={() => insert(type, selected)}
                      leftIcon={<Plus aria-hidden="true" className="h-3.5 w-3.5" />}
                      className="-ml-2 w-full justify-start px-2"
                    >
                      {REGISTRY[type].label}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="canvas" className="grid min-w-0 content-start gap-3">
        <div className="flex min-h-9 items-center justify-between gap-2">
          <h2 id="canvas" className="font-semibold">Canvas</h2>
          <div className="flex gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="xl:hidden" leftIcon={<Plus aria-hidden="true" className="h-4 w-4" />}>Add</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="max-h-[60dvh] overflow-y-auto">
                {PALETTE.map(({ group, types }) => (
                  <DropdownMenuGroup key={group}>
                    <DropdownMenuLabel>{group}</DropdownMenuLabel>
                    {types.map((type) => <DropdownMenuItem key={type} onSelect={() => insert(type, selected)}>{REGISTRY[type].label}</DropdownMenuItem>)}
                  </DropdownMenuGroup>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" size="sm" disabled={!past.length} leftIcon={<Undo2 aria-hidden="true" className="h-4 w-4" />} onClick={() => { setTree(past[past.length - 1]); setPast(past.slice(0, -1)); setMessage("Undone"); }}>Undo</Button>
            <Button variant="ghost" size="sm" disabled={!tree.length} onClick={() => { change([], "Canvas cleared"); setSelected(null); }}>Clear</Button>
          </div>
        </div>
        <div
          onClick={(e) => setSelected(at(e.clientX, e.clientY))}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const type = e.dataTransfer.getData(TYPE);
            if (type in REGISTRY) insert(type, at(e.clientX, e.clientY));
          }}
          className="relative min-h-72 cursor-default overflow-x-auto rounded-xl border border-border p-6 sm:p-10"
        >
          {tree.length ? (
            <div ref={canvas} inert className="grid gap-4">{tree.map((n) => <Drawn key={n.id} node={n} selected={selected} />)}</div>
          ) : (
            <EmptyState variant="plain" title="Nothing here yet" description="Add a component to begin." />
          )}
        </div>
        <p role="status" className="sr-only">{message}</p>
      </section>

      <div className="grid min-w-0 content-start gap-8 sm:max-xl:grid-cols-2 xl:row-span-2">
        <section aria-labelledby="settings">
          <h2 id="settings" className={H2}>{node ? REGISTRY[node.type].label : "Settings"}</h2>
          {node ? (
            <div className="grid gap-4">
              <div className="flex gap-1">
                <IconButton size="icon-sm" variant="outline" aria-label="Move earlier" onClick={() => change(move(tree, node.id, -1), "Moved earlier")}><ArrowUp aria-hidden="true" className="h-4 w-4" /></IconButton>
                <IconButton size="icon-sm" variant="outline" aria-label="Move later" onClick={() => change(move(tree, node.id, 1), "Moved later")}><ArrowDown aria-hidden="true" className="h-4 w-4" /></IconButton>
                <IconButton size="icon-sm" variant="outline" aria-label="Remove" className="ml-auto" disabled={node.type === "CardContent" || (part && node.type === "Input")} onClick={() => { change(remove(tree, node.id), `${REGISTRY[node.type].label} removed`); setSelected(null); }}><Trash2 aria-hidden="true" className="h-4 w-4" /></IconButton>
              </div>
              {node.text !== undefined && (
                <FormField label="Text"><Input value={node.text} onChange={(e) => change(update(tree, node.id, { text: e.target.value }))} /></FormField>
              )}
              {Object.entries(REGISTRY[node.type].fields ?? {}).map(([name, field]) => (
                <Setting key={`${node.id}-${name}`} field={field} value={node.props[name]} onChange={(value) => change(update(tree, node.id, { props: { ...node.props, [name]: value } }))} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Press something on the canvas or in the outline to change it.</p>
          )}
        </section>
        <section aria-labelledby="outline">
          <h2 id="outline" className={H2}>Outline</h2>
          {tree.length ? <Outline nodes={tree} selected={selected} onSelect={setSelected} /> : <p className="text-sm text-muted-foreground">Empty</p>}
        </section>
      </div>
      <section aria-labelledby="code" className="grid min-w-0 content-start gap-3 xl:col-start-2 xl:row-start-2">
        <div className="flex min-h-9 items-center justify-between">
          <h2 id="code" className="font-semibold">Code</h2>
          <CopyButton value={code} variant="outline" size="sm" disabled={!code}>Copy code</CopyButton>
        </div>
        <pre tabIndex={0} aria-label="Your code" className="max-h-[32rem] min-h-24 overflow-auto rounded-xl border border-border bg-card p-5 font-mono text-[0.8125rem] leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {code || <span className="text-muted-foreground">Your code shows up here.</span>}
        </pre>
      </section>
    </div>
  );
}
