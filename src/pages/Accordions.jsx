import { Example, ExampleBody, ExampleIntro } from "./Example.jsx";
import AccordionItem from "../components/accordion/AccordionItem.jsx";
import AccordionHeader from "../components/accordion/AccordionHeader.jsx";
import AccordionContent from "../components/accordion/AccordionContent.jsx";
import Accordion from "../components/accordion/Accordion.jsx";

export default function Accordions() {
  return (
    <article>
      <header>
        <h1 className="mb-0">Accordions</h1>
        <p className="lead">
          Build vertically collapsing accordions in combination with our
          Collapse JavaScript plugin.
        </p>
      </header>
      <h2>How it works</h2>
      <p>
        The accordion uses <a href="/docs/5.3/components/collapse">collapse</a>{" "}
        internally to make it collapsible.
      </p>
      <Example>
        <ExampleIntro>
          <h3>Example</h3>
          <p>
            Click the accordions below to expand/collapse the accordion content.
          </p>
          <p>To render an accordion that’s expanded by default:</p>
          <ul>
            <li>
              add the <code>.show</code> class on the{" "}
              <code>.accordion-collapse</code> element.
            </li>
            <li>
              drop the <code>.collapsed</code> class from the{" "}
              <code>.accordion-button</code> element and set its{" "}
              <code>aria-expanded</code> attribute to <code>true</code>.
            </li>
          </ul>
        </ExampleIntro>
        <ExampleBody>
          <Accordion>
            <AccordionItem collapsed={true}>
              <AccordionHeader level={2}>Accordion Item #1</AccordionHeader>
              <AccordionContent>
                <strong>This is the first item’s accordion body.</strong> It is
                shown by default, until the collapse plugin adds the appropriate
                classes that we use to style each element. These classes control
                the overall appearance, as well as the showing and hiding via
                CSS transitions. You can modify any of this with custom CSS or
                overriding our default variables. It’s also worth noting that
                just about any HTML can go within the{" "}
                <code>.accordion-body</code>, though the transition does limit
                overflow.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem collapsed={true}>
              <AccordionHeader level={2}>Accordion Item #2</AccordionHeader>
              <AccordionContent>
                <strong>This is the second item’s accordion body.</strong> It is
                hidden by default, until the collapse plugin adds the
                appropriate classes that we use to style each element. These
                classes control the overall appearance, as well as the showing
                and hiding via CSS transitions. You can modify any of this with
                custom CSS or overriding our default variables. It’s also worth
                noting that just about any HTML can go within the{" "}
                <code>.accordion-body</code>, though the transition does limit
                overflow.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem collapsed={true}>
              <AccordionHeader level={2}>Accordion Item #3</AccordionHeader>
              <AccordionContent>
                <strong>This is the third item’s accordion body.</strong> It is
                hidden by default, until the collapse plugin adds the
                appropriate classes that we use to style each element. These
                classes control the overall appearance, as well as the showing
                and hiding via CSS transitions. You can modify any of this with
                custom CSS or overriding our default variables. It’s also worth
                noting that just about any HTML can go within the{" "}
                <code>.accordion-body</code>, though the transition does limit
                overflow.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ExampleBody>
      </Example>
    </article>
  );
}
