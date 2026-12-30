import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "devign";

export default function Example() {
  return (
    <Accordion type="multiple">
      <AccordionItem variant="plain" value="size">
        <AccordionTrigger>Size and fit</AccordionTrigger>
        <AccordionContent>True to size. Between two, take the larger.</AccordionContent>
      </AccordionItem>
      <AccordionItem variant="plain" value="care">
        <AccordionTrigger>Care</AccordionTrigger>
        <AccordionContent>Wash at 30, dry flat.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
