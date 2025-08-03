import Badge from "../components/badge/Badge.jsx";
import Button from "../components/button/Button.jsx";
import { Example, ExampleBody, ExampleIntro } from "./Example.jsx";

export default function Badges() {
  return (
    <article>
      <header>
        <h1 className="mb-0">Badges</h1>
        <p className="lead">
          Documentation and examples for badges, our small count and labeling
          component.
        </p>
      </header>
      <h2>Examples</h2>
      <p>
        Badges scale to match the size of the immediate parent element by using
        relative font sizing and <code>em</code> units. As of v5, badges no
        longer have focus or hover styles for links.
      </p>
      <Example>
        <ExampleIntro>
          <h3>Headings</h3>
        </ExampleIntro>
        <ExampleBody>
          <h1>
            Example heading <Badge className="text-bg-secondary">New</Badge>
          </h1>
          <h2>
            Example heading <Badge className="text-bg-secondary">New</Badge>
          </h2>
          <h3>
            Example heading <Badge className="text-bg-secondary">New</Badge>
          </h3>
          <h4>
            Example heading <Badge className="text-bg-secondary">New</Badge>
          </h4>
          <h5>
            Example heading <Badge className="text-bg-secondary">New</Badge>
          </h5>
          <h6>
            Example heading <Badge className="text-bg-secondary">New</Badge>
          </h6>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Buttons</h3>
          <p>
            Badges can be used as part of links or buttons to provide a counter.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <Button variant="primary">
            Notifications <Badge className="text-bg-danger">4</Badge>
          </Button>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Positioned</h3>
          <p>
            Use utilities to modify a <code>.badge</code> and position it in the
            corner of a link or button.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <Button variant={"primary"} className={"position-relative"}>
            Profile{" "}
            <Badge
              className={
                "position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              }
            >
              <span className="visually-hidden">New alerts</span>99
            </Badge>
          </Button>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Background colors</h3>
          <p>
            Set a <code>background-color</code> with contrasting foreground{" "}
            <code>color</code> with{" "}
            <a href="/docs/5.3/helpers/color-background">
              our <code>.text-bg-color</code> helpers
            </a>
            . Previously it was required to manually pair your choice of{" "}
            <a href="/docs/5.3/utilities/colors">
              <code>.text-color</code>{" "}
            </a>
            and{" "}
            <a href="/docs/5.3/utilities/background">
              <code>.bg-color</code>
            </a>{" "}
            utilities for styling, which you still may use if you prefer.
          </p>
        </ExampleIntro>
        <ExampleBody className="d-flex">
          <Badge className="text-bg-primary me-1">Primary</Badge>
          <Badge className="text-bg-secondary me-1">Secondary</Badge>
          <Badge className="text-bg-success me-1">Success</Badge>{" "}
          <Badge className="text-bg-danger me-1">Danger</Badge>
          <Badge className="text-bg-warning me-1">Warning</Badge>{" "}
          <Badge className="text-bg-info me-1">Info</Badge>
          <Badge className="text-bg-light me-1">Light</Badge>{" "}
          <Badge className="text-bg-dark me-1">Dark</Badge>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Pill Badges</h3>
          <p>
            Use the <code>.rounded-pill</code> utility class to make badges more
            rounded with a larger <code>border-radius</code>.
          </p>
        </ExampleIntro>
        <ExampleBody className="d-flex">
          <Badge className="rounded-pill text-bg-primary me-1">Primary</Badge>
          <Badge className="rounded-pill text-bg-secondary me-1">
            Secondary
          </Badge>
          <Badge className="rounded-pill text-bg-success me-1">Success</Badge>
          <Badge className="rounded-pill text-bg-danger me-1">Danger</Badge>
          <Badge className="rounded-pill text-bg-warning me-1">Warning</Badge>
          <Badge className="rounded-pill text-bg-info me-1">Info</Badge>
          <Badge className="rounded-pill text-bg-light me-1">Light</Badge>
          <Badge className="rounded-pill text-bg-dark me-1">Dark</Badge>
        </ExampleBody>
      </Example>
    </article>
  );
}
