import { Button, Drawer, DrawerBody, DrawerContent, DrawerHeader, DrawerTrigger } from "devign";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["left", "top", "bottom"] as const).map((side) => (
        <Drawer key={side}>
          <DrawerTrigger asChild><Button variant="outline" className="capitalize">{side}</Button></DrawerTrigger>
          <DrawerContent position={side} size="sm">
            <DrawerHeader title="Basket" />
            <DrawerBody>Two items, £18.00.</DrawerBody>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
