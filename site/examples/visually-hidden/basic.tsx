import { VisuallyHidden } from "devign";

export default function Example() {
  return (
    <p>
      <span aria-hidden="true">4.8 / 5</span>
      <VisuallyHidden>Rated 4.8 out of 5</VisuallyHidden>
    </p>
  );
}
