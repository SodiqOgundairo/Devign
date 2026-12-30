/** Reads each component's own props from its types: name, type, default, description. */
import ts from "typescript";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
let program;

function getProgram() {
  if (program) return program;
  const { config } = ts.readConfigFile(`${root}tsconfig.app.json`, ts.sys.readFile);
  const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, root);
  return (program = ts.createProgram([`${root}src/index.ts`], { ...options, noEmit: true }));
}

/** After a source file changes, read again. */
export const resetProps = () => (program = undefined);

const inLibrary = (node) => !node.getSourceFile().fileName.includes("node_modules");
const unwrap = (node) => {
  while (node && (ts.isAsExpression(node) || ts.isParenthesizedExpression(node) || ts.isSatisfiesExpression(node))) node = node.expression;
  return node;
};

/** `({ size = "md" }) => …` inside forwardRef or not: the defaults, by prop name. */
function parameterDefaults(symbol) {
  const found = {};
  const declaration = symbol.valueDeclaration;
  let fn = declaration && ts.isVariableDeclaration(declaration) ? unwrap(declaration.initializer) : declaration;
  while (fn && ts.isCallExpression(fn)) fn = unwrap(fn.arguments[0]);
  const pattern = fn?.parameters?.[0]?.name;
  if (!pattern || !ts.isObjectBindingPattern(pattern)) return found;
  for (const el of pattern.elements) {
    if (el.initializer) found[(el.propertyName ?? el.name).getText()] = el.initializer.getText();
  }
  return found;
}

/** A cva variant's default sits beside `variants`, in `defaultVariants`. */
function variantDefault(declaration) {
  const config = declaration?.parent?.parent?.parent;
  if (!config || !ts.isObjectLiteralExpression(config)) return null;
  const defaults = config.properties.find((p) => p.name?.getText() === "defaultVariants");
  return defaults?.initializer?.properties?.find((p) => p.name?.getText() === declaration.name.getText())?.initializer.getText() ?? null;
}

function typeText(checker, type, declaration) {
  // Variants read best in the order they were written.
  if (declaration && ts.isPropertyAssignment(declaration) && ts.isObjectLiteralExpression(declaration.initializer)) {
    return declaration.initializer.properties.map((p) => JSON.stringify(p.name.text)).join(" | ");
  }
  const parts = (type.isUnion() ? type.types : [type]).filter((t) => !(t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)));
  if (parts.length && parts.every((t) => t.flags & (ts.TypeFlags.StringLiteral | ts.TypeFlags.NumberLiteral | ts.TypeFlags.BooleanLiteral))) {
    if (parts.every((t) => t.flags & ts.TypeFlags.BooleanLiteral)) return parts.length > 1 ? "boolean" : checker.typeToString(parts[0]);
    const names = parts.map((t) => checker.typeToString(t));
    return names.includes("true") && names.includes("false")
      ? [...names.filter((n) => n !== "true" && n !== "false"), "boolean"].join(" | ")
      : names.join(" | ");
  }
  const written = declaration && ts.isPropertySignature(declaration) && declaration.type?.getText().replace(/\s+/g, " ").replace(/^\| /, "");
  return (written || checker.typeToString(type)).replace(/React\./g, "");
}

export function readProps(file) {
  const checker = getProgram().getTypeChecker();
  const source = getProgram().getSourceFile(file.startsWith("/") ? file : root + file);
  const result = [];
  for (const exported of checker.getExportsOfModule(checker.getSymbolAtLocation(source))) {
    if (!/^[A-Z]/.test(exported.name)) continue;
    const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    if (!symbol.valueDeclaration) continue;
    const signature = checker.getTypeOfSymbolAtLocation(symbol, source).getCallSignatures()[0];
    if (!signature) continue;
    const defaults = parameterDefaults(symbol);
    const parameter = signature.getParameters()[0];
    const props = parameter ? checker.getPropertiesOfType(checker.getTypeOfSymbolAtLocation(parameter, source)) : [];
    result.push({
      name: exported.name,
      props: props
        .filter((p) => p.name !== "className" && p.declarations?.some(inLibrary))
        .map((p) => {
          const declaration = p.declarations.find(inLibrary);
          return {
            name: p.name,
            type: typeText(checker, checker.getTypeOfSymbolAtLocation(p, source), declaration),
            required: !(p.flags & ts.SymbolFlags.Optional),
            default: defaults[p.name] ?? variantDefault(declaration),
            description: ts.displayPartsToString(p.getDocumentationComment(checker)).replace(/\s+/g, " ").trim(),
          };
        })
        .sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name)),
    });
  }
  return result;
}
