# Get started

You need React 18 or newer and Tailwind CSS v4.

## Install

```bash
npm install https://github.com/SodiqOgundairo/Devign/releases/download/v3.3.0/devign-3.3.0.tgz
```

These pages describe 3.3.0, which is not on npm yet, so install it from GitHub for now. Once it is on npm, `npm install devign` will do the same job.

If Tailwind is not in your project yet:

```bash
npm install tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

## Add the styles

In your main CSS file:

```css
@import "tailwindcss";
@import "devign/theme.css";
```

That is the whole setup. The one file holds the tokens, dark mode and animations, and tells Tailwind which classes to build.

Not running Tailwind yourself? Import `devign/styles.css` on its own instead.

## Use a component

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from "devign";

export function Welcome() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>You are set up</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Continue</Button>
      </CardContent>
    </Card>
  );
}
```

You can also import one at a time: `import { Button } from "devign/button"`.

## Next.js

Use the PostCSS plugin instead of the Vite one:

```bash
npm install tailwindcss @tailwindcss/postcss
```

```js
// postcss.config.mjs
export default { plugins: { "@tailwindcss/postcss": {} } };
```

The two CSS lines go in `app/globals.css`. Components work inside server components with no wrapper files. These helpers run on the server too:

```tsx
import { cn } from "devign/utils";
import { buttonVariants, badgeVariants } from "devign/variants";
```

## Your colours

```css
/* After the two imports */
:root {
  --brand-500: #0b6bcb;
  --accent-500: #f2b705;
  --radius: 10px;
}
```

Use the theme panel on this site to find values you like, then copy the CSS. [Theming](/theming) lists every token.

## Your own classes

Tailwind classes you pass win over Devign's, including responsive ones:

```tsx
<Button className="w-full md:w-auto">Save changes</Button>
```

## Dark mode

Put `dark` on the `html` element. Everything follows.

```ts
document.documentElement.classList.toggle("dark");
```

## Font

Devign asks for Poppins but does not load it. Load it yourself, or name your own:

```css
:root {
  --font-sans: "Your Font", system-ui, sans-serif;
}
```
