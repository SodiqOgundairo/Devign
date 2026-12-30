import { Breadcrumbs } from "devign";

export default function Example() {
  return <Breadcrumbs items={[{ label: "Shop", href: "/" }, { label: "Furniture", href: "/" }, { label: "Oak desk" }]} />;
}
