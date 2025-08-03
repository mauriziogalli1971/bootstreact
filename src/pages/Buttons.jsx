import Button from "../components/button/Button.jsx";
import { Example, ExampleBody, ExampleIntro } from "./Example.jsx";
import Alert from "../components/alert/Alert.jsx";

export default function Buttons() {
  const variants = [
    "primary",
    "secondary",
    "success",
    "danger",
    "warning",
    "info",
    "light",
    "dark",
    "link",
  ];
  const capitalize = (variant) =>
    variant.charAt(0).toUpperCase() + variant.slice(1);
  const buttons = variants.map((variant, index) => (
    <Button key={index} variant={variant} className={"me-2"}>
      {capitalize(variant)}
    </Button>
  ));

  variants.pop();
  const buttonsOutlined = variants.map((variant, index) => (
    <Button key={index} variant={variant} outline={true} className={"me-2"}>
      {capitalize(variant)}
    </Button>
  ));
  return (
    <article>
      <header>
        <h1 className="mb-0">Buttons</h1>
        <p className="lead">
          Use Bootstrap’s custom button styles for actions in forms, dialogs,
          and more with support for multiple sizes, states, and more.
        </p>
      </header>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Base class</h3>
          <p>
            Bootstrap has a base <code>.btn</code> class that sets up basic
            styles such as padding and content alignment. By default,{" "}
            <code>.btn</code> controls have a transparent border and background
            color, and lack any explicit focus and hover styles.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Button>Base class</Button>{" "}
        </ExampleBody>{" "}
      </Example>
      <p>
        The <code>.btn</code> class is intended to be used in conjunction with
        our button variants, or to serve as a basis for your own custom styles.
      </p>
      <Alert variant={"warning"} dismissible={true}>
        If you are using the <code>.btn</code> class on its own, remember to at
        least define some explicit <code>:focus</code> and/or{" "}
        <code>:focus-visible</code> styles.
      </Alert>
      <Example>
        <ExampleIntro>
          <h3>Variants</h3>
          <p>
            Bootstrap includes several button variants, each serving its own
            semantic purpose, with a few extras thrown in for more control.
          </p>
        </ExampleIntro>
        <ExampleBody>{buttons}</ExampleBody>
      </Example>
      <Alert variant={"info"} dismissible={true}>
        <strong>Accessibility tip:</strong> Using color to add meaning only
        provides a visual indication, which will not be conveyed to users of
        assistive technologies like screen readers. Please ensure the meaning is
        obvious from the content itself (e.g., the visible text with a{" "}
        <a href="/docs/5.3/getting-started/accessibility/#color-contrast">
          <em>sufficient</em> color contrast
        </a>
        ) or is included through alternative means, such as additional text
        hidden with the <code>.visually-hidden</code> class.
      </Alert>
      <Example>
        <ExampleIntro>
          <h3>Button tags</h3>
          <p>
            The <code>.btn</code> classes are designed to be used with the{" "}
            <code>&lt;button&gt;</code> element. However, you can also use these
            classes on <code>&lt;a&gt;</code> or <code>&lt;input&gt;</code>{" "}
            elements (though some browsers may apply a slightly different
            rendering).
          </p>
          <p>
            When using button classes on <code>&lt;a&gt;</code> elements that
            are used to trigger in-page functionality (like collapsing content),
            rather than linking to new pages or sections within the current
            page, these links should be given a <code>role="button"</code> to
            appropriately convey their purpose to assistive technologies such as
            screen readers.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <Button htmlTagName={"a"} variant={"primary"} className={"me-2"}>
            Link
          </Button>
          <Button
            htmlTagName={"button"}
            variant={"primary"}
            type={"submit"}
            className={"me-2"}
          >
            Button
          </Button>
          <Button
            htmlTagName={"input"}
            variant={"primary"}
            type={"button"}
            className={"me-2"}
          >
            Input
          </Button>
          <Button
            htmlTagName={"input"}
            variant={"primary"}
            type={"submit"}
            className={"me-2"}
          >
            Submit
          </Button>
          <Button
            htmlTagName={"input"}
            variant={"primary"}
            type={"reset"}
            className={"me-2"}
          >
            Reset
          </Button>
        </ExampleBody>
      </Example>
      <Example>
        <ExampleIntro>
          <h3>Outline buttons</h3>
          <p>
            In need of a button, but not the hefty background colors they bring?
            Replace the default modifier classes with the{" "}
            <code>.btn-outline-*</code> ones to remove all background images and
            colors on any button.
          </p>
        </ExampleIntro>
        <ExampleBody>{buttonsOutlined}</ExampleBody>
      </Example>
      <Alert variant={"info"} dismissible={true}>
        Some of the button styles use a relatively light foreground color, and
        should only be used on a dark background in order to have sufficient
        contrast.
      </Alert>
      <Example>
        <ExampleIntro>
          <h3>Sizes</h3>
          <p>
            Fancy larger or smaller buttons? Add <code>.btn-lg</code> or{" "}
            <code>.btn-sm</code> for additional sizes.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <div>
            <Button size={"lg"} variant={"primary"} className={"me-2"}>
              Large button
            </Button>
            <Button size={"lg"} variant={"secondary"} className={"me-2"}>
              Large button
            </Button>
          </div>
          <div className={"mt-4"}>
            <Button size={"sm"} variant={"primary"} className={"me-2"}>
              Small button
            </Button>
            <Button size={"sm"} variant={"secondary"} className={"me-2"}>
              Small button
            </Button>
          </div>
        </ExampleBody>
      </Example>
    </article>
  );
}
