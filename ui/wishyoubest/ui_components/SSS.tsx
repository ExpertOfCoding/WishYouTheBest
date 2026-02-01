import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function SSS(props: {
  ref: React.RefObject<HTMLDivElement | null>;
  className?: string;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="purpose"
      className={`max-w-lg ${props.className}`}
      ref={props.ref}
    >
      <AccordionItem value="purpose">
        <AccordionTrigger>What is Wish You The Best?</AccordionTrigger>
        <AccordionContent>
          Wish You The Best is a platform that allows you to create and share
          wishes with your friends and family.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="how-it-works">
        <AccordionTrigger>How does it work?</AccordionTrigger>
        <AccordionContent>
          You simply create wishes for your friends and family, and even for
          yourself. But the wishes are not just for an instant view. They are
          locked and can only be opened after a specific date. Or after a time.
          Or on a single date
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="sender-visibility">
        <AccordionTrigger>
          Does my friend/family member know that I sent them a wish?
        </AccordionTrigger>
        <AccordionContent>
          This is completely up to you. You can choose to let them know that you
          sent them a wish, or you can choose to keep it a surprise. Or you can
          set a date to let them know that you sent them a wish. And you can
          also hide your name from the wish if you want to.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="sending-times">
        <AccordionTrigger>When can I send a wish?</AccordionTrigger>
        <AccordionContent>
          There are no time limits for sending a wish. You can send a wish at
          any time. But for some events like birthdays, anniversaries, etc.
          there are specific dates when you can send a wish. And for christmas,
          you can send a wish at any time, but it will only be opened on
          christmas.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
