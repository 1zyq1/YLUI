import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "ylui";

const items = [
  {
    value: "what",
    question: "What makes YLUI different?",
    answer:
      "YLUI pairs a restrained Linear-inspired visual language with practical, accessible primitives. Every component shares the same tokens, focus styles, radii and motion so interfaces feel consistent by default.",
  },
  {
    value: "styles",
    question: "Do I need Tailwind CSS to use it?",
    answer:
      "No. Import ylui/styles.css once and every component is fully styled. Tailwind CSS is optional and works alongside YLUI because component styles live in the components cascade layer.",
  },
  {
    value: "next",
    question: "Does it work with the Next.js App Router?",
    answer:
      "Yes. Static components like Card, Badge and Input can render in Server Components, while interactive components declare their own client boundaries. ThemeScript prevents theme flashing during SSR.",
  },
  {
    value: "themes",
    question: "Can I customize the theme?",
    answer:
      "Override semantic CSS variables, call createThemeCSS, or pass a ThemeProvider with a custom storage key. Light, dark and system themes all inherit your changes automatically.",
  },
];

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="what" className="w-full max-w-lg">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
