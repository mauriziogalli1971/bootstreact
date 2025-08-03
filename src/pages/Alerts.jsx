import { Example, ExampleBody, ExampleIntro } from "./Example.jsx";
import Alert from "../components/alert/Alert.jsx";
import Button from "../components/button/Button.jsx";
import { useState } from "react";

export default function Alerts() {
  const [isShown, setIsShown] = useState(false);

  const variants = [
    "primary",
    "secondary",
    "success",
    "danger",
    "warning",
    "info",
    "light",
    "dark",
  ];

  const alerts = variants.map((variant, index) => (
    <Alert key={index} variant={variant}>
      A simple success alert—check it out!
    </Alert>
  ));

  const alertsWithLink = variants.map((variant, index) => (
    <Alert key={index} variant={variant}>
      A simple primary alert with{" "}
      <a href="#" className="alert-link">
        an example link
      </a>
      . Give it a click if you like.
    </Alert>
  ));

  const iconVariants = ["success", "danger", "warning", "info"];
  const alertsWithIcon = iconVariants.map((variant, index) => (
    <Alert key={index} variant={variant} icon={true}>
      A simple alert with icon: check it out!
    </Alert>
  ));

  return (
    <article>
      <header>
        <h1 className="mb-0">Alerts</h1>
        <p className="lead">
          Provide contextual feedback messages for typical user actions with the
          handful of available and flexible alert messages.
        </p>
      </header>
      <h2>Examples</h2>
      <p>
        Alerts are available for any length of text, as well as an optional
        close button. For proper styling, use one of the eight{" "}
        <strong>required</strong> contextual classes (e.g.,{" "}
        <code>.alert-success</code>). For inline dismissal, use the{" "}
        <a href="#dismissing">alerts JavaScript plugin</a>.
      </p>
      <Example>
        <ExampleBody>{alerts}</ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Link color</h3>
          <p>
            Use the <code>.alert-link</code> utility class to quickly provide
            matching colored links within any alert.
          </p>
        </ExampleIntro>
        <ExampleBody>{alertsWithLink}</ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Additional content</h3>
          <p>
            Alerts can also contain additional HTML elements like headings,
            paragraphs and dividers.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <Alert variant={"success"} heading={"Well done!"}>
            <p>
              Aww yeah, you successfully read this important alert message. This
              example text is going to run a bit longer so that you can see how
              spacing within an alert works with this kind of content.
            </p>
            <hr />
            <p className="mb-0">
              Whenever you need to, be sure to use margin utilities to keep
              things nice and tidy.
            </p>
          </Alert>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Icons</h3>
          <p>
            Similarly, you can use{" "}
            <a href="/docs/5.3/utilities/flex">flexbox utilities</a> and{" "}
            <a href="https://icons.getbootstrap.com/">Bootstrap Icons</a> to
            create alerts with icons. Depending on your icons and content, you
            may want to add more utilities or custom styles.
          </p>
        </ExampleIntro>
        <ExampleBody>{alertsWithIcon}</ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Live example</h3>
          <p>
            Click the button below to show an alert (hidden with inline styles
            to start), then dismiss (and destroy) it with the built-in close
            button.
          </p>
        </ExampleIntro>
        <ExampleBody>
          {isShown ? (
            <Alert variant={"success"} dismissible={true}>
              Nice, you triggered this alert message!
            </Alert>
          ) : null}
          <Button
            variant="primary"
            onClick={() => setIsShown((isShown) => !isShown)}
          >
            Show live alert
          </Button>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Dismissing</h3>
          <p>
            Using the alert JavaScript plugin, it’s possible to dismiss any
            alert inline. Here’s how:
          </p>
          <ul>
            <li>
              Be sure you’ve loaded the alert plugin, or the compiled Bootstrap
              JavaScript.
            </li>
            <li>
              Add a <a href="/docs/5.3/components/close-button">close button</a>{" "}
              and the <code>.alert-dismissible</code> class, which adds extra
              padding to the right of the alert and positions the close button.
            </li>
            <li>
              On the close button, add the <code>data-bs-dismiss="alert"</code>{" "}
              attribute, which triggers the JavaScript functionality. Be sure to
              use the <code>&lt;button&gt;</code> element with it for proper
              behavior across all devices.
            </li>
            <li>
              To animate alerts when dismissing them, be sure to add the{" "}
              <code>.fade</code> and <code>.show</code> classes.
            </li>
          </ul>
          <p>You can see this in action with a live demo:</p>
        </ExampleIntro>
        <ExampleBody>
          <Alert variant={"warning"} icon={true} dismissible={true}>
            <strong>Holy guacamole!</strong> You should check in on some of
            those fields below.
          </Alert>
        </ExampleBody>
      </Example>
    </article>
  );
}
