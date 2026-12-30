import { AvatarGroup } from "devign";

export default function Example() {
  return (
    <AvatarGroup
      max={3}
      avatars={[
        { fallback: "AO", alt: "Ada Obi" },
        { fallback: "FW", alt: "Finn Walsh" },
        { fallback: "MT", alt: "Mei Tan" },
        { fallback: "OA", alt: "Omar Aziz" },
        { fallback: "SE", alt: "Sam Ellis" },
      ]}
    />
  );
}
