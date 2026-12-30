import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "devign";

export default function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="returns">
      <AccordionItem value="returns">
        <AccordionTrigger>Can I send it back?</AccordionTrigger>
        <AccordionContent>Yes, within 30 days. We pay for the return.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="gift">
        <AccordionTrigger>Do you wrap gifts?</AccordionTrigger>
        <AccordionContent>We do, and you can add a note at checkout.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
