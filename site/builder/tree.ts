/** The builder's document: a tree of components, and the code for it. */
import { REGISTRY, type Value } from "./registry";

export interface Node {
  id: string;
  type: string;
  props: Record<string, Value>;
  text?: string;
  children: Node[];
}

export function create(type: string, nextId: () => string): Node {
  const def = REGISTRY[type];
  return {
    id: nextId(),
    type,
    props: { ...def.props },
    ...(def.text !== undefined && { text: def.text }),
    children: (def.parts ?? []).map((part) => create(part, nextId)),
  };
}

export function find(tree: Node[], id: string | null): Node | undefined {
  for (const node of tree) {
    const found = node.id === id ? node : find(node.children, id);
    if (found) return found;
  }
}

export function parentOf(tree: Node[], id: string, parent?: Node): Node | undefined {
  for (const node of tree) {
    if (node.id === id) return parent;
    const found = parentOf(node.children, id, node);
    if (found) return found;
  }
}

/** Changes the list a node sits in. */
function inList(tree: Node[], id: string, change: (list: Node[], at: number) => Node[]): Node[] {
  const at = tree.findIndex((n) => n.id === id);
  if (at >= 0) return change(tree, at);
  return tree.map((n) => ({ ...n, children: inList(n.children, id, change) }));
}

export const update = (tree: Node[], id: string, patch: Partial<Node>) =>
  inList(tree, id, (list, at) => list.map((n, i) => (i === at ? { ...n, ...patch } : n)));

export const remove = (tree: Node[], id: string) => inList(tree, id, (list, at) => list.filter((_, i) => i !== at));

export const move = (tree: Node[], id: string, by: -1 | 1) =>
  inList(tree, id, (list, at) => {
    const to = at + by;
    if (to < 0 || to >= list.length) return list;
    const next = [...list];
    [next[at], next[to]] = [next[to], next[at]];
    return next;
  });

/** Into the selected container, or straight after the selected component. */
export function add(tree: Node[], node: Node, selected: string | null): Node[] {
  const target = find(tree, selected);
  if (!target) return [...tree, node];
  const def = REGISTRY[target.type];
  const holder = def.into ? target.children.find((c) => c.type === def.into) : def.holds ? target : undefined;
  if (holder) return update(tree, holder.id, { children: [...holder.children, node] });
  // Parts such as a card's title only make sense beside each other.
  const parent = parentOf(tree, target.id);
  if (parent && !REGISTRY[parent.type].holds) return add(tree, node, parent.id);
  return inList(tree, target.id, (list, at) => [...list.slice(0, at + 1), node, ...list.slice(at + 1)]);
}

function attributes(props: Node["props"]) {
  return Object.entries(props)
    .filter(([, v]) => v !== "" && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : typeof v === "number" ? ` ${k}={${v}}` : /["\\{}<>&]/.test(v as string) ? ` ${k}={${JSON.stringify(v)}}` : ` ${k}="${v}"`))
    .join("");
}

const content = (text: string) => (/[{}<>&]|^\s|\s$/.test(text) ? `{${JSON.stringify(text)}}` : text);

function print(node: Node, depth: number): string {
  const pad = "  ".repeat(depth);
  const open = `${pad}<${node.type}${attributes(node.props)}`;
  if (node.text) return `${open}>${content(node.text)}</${node.type}>`;
  if (!node.children.length) return `${open} />`;
  return `${open}>\n${node.children.map((c) => print(c, depth + 1)).join("\n")}\n${pad}</${node.type}>`;
}

export function toCode(tree: Node[]) {
  if (!tree.length) return "";
  const names = new Set<string>();
  const collect = (n: Node) => (names.add(n.type), n.children.forEach(collect));
  tree.forEach(collect);
  const many = tree.length > 1;
  const body = tree.map((n) => print(n, many ? 3 : 2)).join("\n");
  return `import { ${[...names].sort().join(", ")} } from "devign";

export function MyComponent() {
  return (
${many ? `    <>\n${body}\n    </>` : body}
  );
}`;
}

export const START: Node[] = [
  {
    id: "s1", type: "Card", props: { variant: "solid" },
    children: [
      { id: "s2", type: "CardHeader", props: {}, children: [
        { id: "s3", type: "CardTitle", props: {}, text: "Join the waiting list", children: [] },
        { id: "s4", type: "CardDescription", props: {}, text: "One email when a place opens.", children: [] },
      ] },
      { id: "s5", type: "CardContent", props: {}, children: [
        { id: "s6", type: "Stack", props: { direction: "col", gap: 4 }, children: [
          { id: "s7", type: "FormField", props: { label: "Email" }, children: [{ id: "s8", type: "Input", props: { placeholder: "you@example.com" }, children: [] }] },
          { id: "s9", type: "Button", props: { variant: "primary" }, text: "Join", children: [] },
        ] },
      ] },
    ],
  },
];
