import { Button, CheckboxGroup, Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTrigger } from "devign";

export default function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild><Button variant="outline">Filters</Button></DrawerTrigger>
      <DrawerContent size="sm">
        <DrawerHeader title="Filters" description="38 homes" />
        <DrawerBody>
          <CheckboxGroup
            aria-label="Type of home"
            defaultValue={["flat"]}
            options={[
              { value: "flat", label: "Flat" },
              { value: "house", label: "House" },
              { value: "studio", label: "Studio" },
            ]}
          />
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild><Button>Show homes</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
