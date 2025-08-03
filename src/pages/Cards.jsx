import { Example, ExampleBody, ExampleIntro } from "./Example.jsx";
import Card from "../components/card/Card.jsx";
import wolves1 from "../assets/wolves1.jpg";
import wolves2 from "../assets/wolves2.jpg";
import wolves3 from "../assets/wolves3.jpg";
import wolves4 from "../assets/wolves4.jpg";

export default function Cards() {
  return (
    <article>
      <header>
        <h1 className="mb-0">Cards</h1>
        <p className="lead">
          Bootstrap’s cards provide a flexible and extensible content container
          with multiple variants and options.
        </p>
      </header>
      <h2>About</h2>
      <p>
        A <strong>card</strong> is a flexible and extensible content container.
        It includes options for headers and footers, a wide variety of content,
        contextual background colors, and powerful display options. If you’re
        familiar with Bootstrap 3, cards replace our old panels, wells, and
        thumbnails. Similar functionality to those components is available as
        modifier classes for cards. .
      </p>
      <Example>
        {" "}
        <ExampleIntro>
          <h2>Example</h2>
          <p>
            Cards are built with as little markup and styles as possible, but
            still manage to deliver a ton of control and customization. Built
            with flexbox, they offer easy alignment and mix well with other
            Bootstrap components. They have no <code>margin</code> by default,
            so use <a href="/docs/5.3/utilities/spacing">spacing utilities</a>{" "}
            as needed.
          </p>
          <p>
            Below is an example of a basic card with mixed content and a fixed
            width. Cards have no fixed width to start, so they’ll naturally fill
            the full width of its parent element. This is easily customized with
            our various <a href="#sizing">sizing options</a>.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card style={{ width: "18rem" }}>
            <img src={wolves1} alt="wolves" className="card-img-top" />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <h2>Content types</h2>
      <p>
        Cards support a wide variety of content, including images, text, list
        groups, links, and more. Below are examples of what’s supported.
      </p>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Body</h3>
          <p>
            The building block of a card is the <code>.card-body</code>. Use it
            whenever you need a padded section within a card.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card>
            <div className="card-body">
              This is some text within a card body.
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Titles, text, and links</h3>
          <p>
            Card titles are used by adding <code>.card-title</code> to a{" "}
            <code>&lt;h*&gt;</code> tag. In the same way, links are added and
            placed next to each other by adding <code>.card-link</code> to an{" "}
            <code>&lt;a&gt;</code> tag.
          </p>
          <p>
            Subtitles are used by adding a <code>.card-subtitle</code> to a{" "}
            <code>&lt;h*&gt;</code> tag. If the <code>.card-title</code> and the{" "}
            <code>.card-subtitle</code> items are placed in a{" "}
            <code>.card-body</code> item, the card title and subtitle are
            aligned nicely.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card style={{ width: "18rem" }}>
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <h6 className="card-subtitle mb-2 text-body-secondary">
                Card subtitle
              </h6>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
              <a href="#" className="card-link">
                {" "}
                Card link{" "}
              </a>{" "}
              <a href="#" className="card-link">
                {" "}
                Another link{" "}
              </a>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Images</h3>
          <p>
            <code>.card-img-top</code> and <code>.card-img-bottom</code>{" "}
            respectively set the top and bottom corners rounded to match the
            card’s borders. With <code>.card-text</code>, text can be added to
            the card. Text within <code>.card-text</code> can also be styled
            with the standard HTML tags.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card style={{ width: "18rem" }}>
            <img src={wolves2} alt="wolves2" className="card-img-top" />
            <div className="card-body">
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>List groups</h3>
          <p>Create lists of content in a card with a flush list group.</p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card style={{ width: "18rem" }}>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">An item</li>
              <li className="list-group-item">A second item</li>
              <li className="list-group-item">A third item</li>
            </ul>
          </Card>
          <div className="my-4">
            <Card style={{ width: "18rem" }}>
              <div className="card-header">Featured</div>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">An item</li>
                <li className="list-group-item">A second item</li>
                <li className="list-group-item">A third item</li>
              </ul>
            </Card>
          </div>
          <Card style={{ width: "18rem" }}>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">An item</li>
              <li className="list-group-item">A second item</li>
              <li className="list-group-item">A third item</li>
            </ul>
            <div className="card-footer">Card footer</div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Kitchen sink</h3>
          <p>
            Mix and match multiple content types to create the card you need, or
            throw everything in there. Shown below are image styles, blocks,
            text styles, and a list group—all wrapped in a fixed-width card.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card style={{ width: "18rem" }}>
            <img src={wolves1} className="card-img-top" alt={"wolves1"} />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">An item</li>
              <li className="list-group-item">A second item</li>
              <li className="list-group-item">A third item</li>
            </ul>
            <div className="card-body">
              <a href="#" className="card-link">
                {" "}
                Card link{" "}
              </a>{" "}
              <a href="#" className="card-link">
                {" "}
                Another link{" "}
              </a>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Header and footer</h3>
          <p>Add an optional header and/or footer within a card.</p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card>
            <div className="card-header">Featured</div>
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>
          <p className={"my-4"}>
            Card headers can be styled by adding <code>.card-header</code> to{" "}
            <code>&lt;h*&gt;</code> elements.
          </p>
          <Card>
            <h5 className="card-header">Featured</h5>
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>{" "}
          <Card className="my-4">
            <div className="card-header">Quote</div>
            <div className="card-body">
              <figure>
                <blockquote className="blockquote">
                  <p>A well-known quote, contained in a blockquote element.</p>
                </blockquote>
                <figcaption className="blockquote-footer">
                  Someone famous in{" "}
                  <cite title="Source Title">Source Title</cite>
                </figcaption>
              </figure>
            </div>
          </Card>{" "}
          <Card className="my-4 text-center">
            <div className="card-header">Featured</div>
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
            <div className="card-footer text-body-secondary">2 days ago</div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <h2>Sizing</h2>
      <p>
        Cards assume no specific <code>width</code> to start, so they’ll be 100%
        wide unless otherwise stated. You can change this as needed with custom
        CSS, grid classes, grid Sass mixins, or utilities.
      </p>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Using grid markup</h3>
          <p>Using the grid, wrap cards in columns and rows as needed.</p>
        </ExampleIntro>{" "}
        <ExampleBody>
          <div className="row">
            <div className="col-sm-6 mb-3 mb-sm-0">
              <Card>
                <div className="card-body">
                  <h5 className="card-title">Special title treatment</h5>
                  <p className="card-text">
                    With supporting text below as a natural lead-in to
                    additional content.
                  </p>
                  <a href="#" className="btn btn-primary">
                    {" "}
                    Go somewhere{" "}
                  </a>
                </div>
              </Card>
            </div>
            <div className="col-sm-6">
              <Card>
                <div className="card-body">
                  <h5 className="card-title">Special title treatment</h5>
                  <p className="card-text">
                    With supporting text below as a natural lead-in to
                    additional content.
                  </p>
                  <a href="#" className="btn btn-primary">
                    {" "}
                    Go somewhere{" "}
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </ExampleBody>{" "}
      </Example>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Using utilities</h3>
          <p>
            Use our handful of{" "}
            <a href="/docs/5.3/utilities/sizing">
              {" "}
              available sizing utilities{" "}
            </a>{" "}
            to quickly set a card’s width.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card className="w-75 mb-4">
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Button{" "}
              </a>
            </div>
          </Card>{" "}
          <Card className="w-50">
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Button{" "}
              </a>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <h2>Text alignment</h2>
      <p>
        You can quickly change the text alignment of any card—in its entirety or
        specific parts—with our{" "}
        <a href="/docs/5.3/utilities/text#text-alignment">text align classes</a>{" "}
        .
      </p>
      <Example>
        {" "}
        <ExampleBody>
          {" "}
          <Card className="w-25">
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>{" "}
          <Card className="w-25 text-center my-4">
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>{" "}
          <Card className="w-25 text-end">
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <h2>Navigation</h2>
      <p>
        Add some navigation to a card’s header (or block) with Bootstrap’s{" "}
        <a href="/docs/5.3/components/navs-tabs">nav components</a>.
      </p>
      <Example>
        {" "}
        <ExampleBody>
          {" "}
          <Card className="text-center">
            <div className="card-header">
              <ul className="nav nav-tabs card-header-tabs">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="true" href="#">
                    {" "}
                    Active{" "}
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    {" "}
                    Link{" "}
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link disabled" aria-disabled="true">
                    {" "}
                    Disabled{" "}
                  </a>
                </li>
              </ul>
            </div>
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>{" "}
          <Card className="text-center mt-4">
            <div className="card-header">
              <ul className="nav nav-pills card-header-pills">
                <li className="nav-item">
                  <a className="nav-link active" href="#">
                    {" "}
                    Active{" "}
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    {" "}
                    Link{" "}
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link disabled" aria-disabled="true">
                    {" "}
                    Disabled{" "}
                  </a>
                </li>
              </ul>
            </div>
            <div className="card-body">
              <h5 className="card-title">Special title treatment</h5>
              <p className="card-text">
                With supporting text below as a natural lead-in to additional
                content.
              </p>
              <a href="#" className="btn btn-primary">
                {" "}
                Go somewhere{" "}
              </a>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <h2>Images</h2>
      <p>
        Cards include a few options for working with images. Choose from
        appending "image caps" at either end of a card, overlaying images with
        card content, or simply embedding the image in a card.
      </p>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Image caps</h3>
          <p>
            Similar to headers and footers, cards can include top and bottom
            "image caps"—images at the top or bottom of a card.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card className="mb-3">
            {" "}
            <img src={wolves1} className="card-img-top" alt="wolves" />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                This is a wider card with supporting text below as a natural
                lead-in to additional content. This content is a little bit
                longer.
              </p>
              <p className="card-text">
                <small className="text-body-secondary">
                  {" "}
                  Last updated 3 mins ago{" "}
                </small>
              </p>
            </div>
          </Card>{" "}
          <Card>
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                This is a wider card with supporting text below as a natural
                lead-in to additional content. This content is a little bit
                longer.
              </p>
              <p className="card-text">
                <small className="text-body-secondary">
                  {" "}
                  Last updated 3 mins ago{" "}
                </small>
              </p>
            </div>
            <img src={wolves2} className="card-img-bottom" alt="wolves2" />{" "}
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <Example>
        {" "}
        <ExampleIntro>
          <h3>Image overlays</h3>
          <p>
            Turn an image into a card background and overlay your card’s text.
            Depending on the image, you may or may not need additional styles or
            utilities.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          {" "}
          <Card className="text-bg-dark">
            <img src={wolves1} className="card-img" alt="wolves" />
            <div className="card-img-overlay">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                This is a wider card with supporting text below as a natural
                lead-in to additional content. This content is a little bit
                longer.
              </p>
              <p className="card-text">
                <small>Last updated 3 mins ago</small>
              </p>
            </div>
          </Card>{" "}
        </ExampleBody>{" "}
      </Example>
      <div className="bd-callout bd-callout-info">
        <p>
          Note that content should not be larger than the height of the image.
          If content is larger than the image the content will be displayed
          outside the image.
        </p>
      </div>
      <h2>Horizontal</h2>
      <p>
        Using a combination of grid and utility classes, cards can be made
        horizontal in a mobile-friendly and responsive way. In the example
        below, we remove the grid gutters with <code>.g-0</code> and use{" "}
        <code>.col-md-*</code> classes to make the card horizontal at the{" "}
        <code>md</code> breakpoint. Further adjustments may be needed depending
        on your card content.
      </p>
      <Example>
        <ExampleBody>
          <Card className="mb-3" style={{ maxWidth: "540px" }}>
            <div className="row g-0">
              <div className="col-md-4">
                <img
                  src={wolves2}
                  className="img-fluid rounded-start"
                  alt="wolves2"
                />
              </div>
              <div className="col-md-8">
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a wider card with supporting text below as a natural
                    lead-in to additional content. This content is a little bit
                    longer.
                  </p>
                  <p className="card-text">
                    <small className="text-body-secondary">
                      Last updated 3 mins ago
                    </small>
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </ExampleBody>
      </Example>
      <h2>Card styles</h2>
      <p>
        Cards include various options for customizing their backgrounds,
        borders, and color.
      </p>
      <Example>
        <ExampleIntro>
          <h3>Background and color</h3>
          <p>
            Set a <code>background-color</code> with contrasting foreground{" "}
            <code>color</code> with{" "}
            <a href="/docs/5.3/helpers/color-background">
              our <code>.text-bg-{"{color}"}</code> helpers
            </a>
            . Previously it was required to manually pair your choice of{" "}
            <a href="/docs/5.3/utilities/colors">
              <code>.text-{"{color}"}</code>
            </a>{" "}
            and{" "}
            <a href="/docs/5.3/utilities/background">
              <code>.bg-{"{color}"}</code>
            </a>{" "}
            utilities for styling, which you still may use if you prefer.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          <Card className="text-bg-primary mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Primary card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="text-bg-secondary mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Secondary card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="text-bg-success mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Success card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="text-bg-danger mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Danger card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="text-bg-warning mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Warning card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="text-bg-info mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Info card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="text-bg-light mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Light card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="text-bg-dark mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Dark card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
        </ExampleBody>{" "}
      </Example>
      <Example>
        <ExampleIntro>
          <h3>Borders</h3>
          <p>
            Use <a href="/docs/5.3/utilities/borders">border utilities</a> to
            change just the <code>border-color</code> of a card. Note that you
            can put <code>.text-{"{color}"}</code> classes on the parent{" "}
            <code>.card</code> or a subset of the card’s contents as shown
            below.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          <Card className="border-primary mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body text-primary">
              <h5 className="card-title">Primary card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="border-secondary mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body text-secondary">
              <h5 className="card-title">Secondary card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="border-success mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body text-success">
              <h5 className="card-title">Success card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="border-danger mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body text-danger">
              <h5 className="card-title">Danger card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="border-warning mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Warning card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="border-info mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Info card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="border-light mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Light card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
          <Card className="border-dark mb-3 w-25">
            <div className="card-header">Header</div>
            <div className="card-body">
              <h5 className="card-title">Dark card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card’s content.
              </p>
            </div>
          </Card>
        </ExampleBody>{" "}
      </Example>
      <h2>Card layout</h2>
      <p>
        In addition to styling the content within cards, Bootstrap includes a
        few options for laying out series of cards. For the time being, these
        layout options are not yet responsive.
      </p>
      <Example>
        <ExampleIntro>
          <h3>Card groups</h3>
          <p>
            Use card groups to render cards as a single, attached element with
            equal width and height columns. Card groups start off stacked and
            use <code>display: flex;</code> to become attached with uniform
            dimensions starting at the <code>sm</code> breakpoint.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          <div className="card-group">
            <Card>
              <img src={wolves1} className="card-img-top" alt="wolves1" />
              <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. This content is a little bit
                  longer.
                </p>
                <p className="card-text">
                  <small className="text-body-secondary">
                    Last updated 3 mins ago
                  </small>
                </p>
              </div>
            </Card>
            <Card>
              <img src={wolves2} className="card-img-top" alt="wolves2" />
              <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">
                  This card has supporting text below as a natural lead-in to
                  additional content.
                </p>
                <p className="card-text">
                  <small className="text-body-secondary">
                    Last updated 3 mins ago
                  </small>
                </p>
              </div>
            </Card>
            <Card>
              <img src={wolves3} className="card-img-top" alt="wolves3" />
              <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. This card has even longer
                  content than the first to show that equal height action.
                </p>
                <p className="card-text">
                  <small className="text-body-secondary">
                    Last updated 3 mins ago
                  </small>
                </p>
              </div>
            </Card>
          </div>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleIntro>
          <p className={"my-4"}>
            When using card groups with footers, their content will
            automatically line up.
          </p>
        </ExampleIntro>{" "}
        <ExampleBody>
          <div className="card-group">
            <Card>
              <img src={wolves1} className="card-img-top" alt="wolves1" />
              <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. This content is a little bit
                  longer.
                </p>
              </div>
              <div className="card-footer">
                <small className="text-body-secondary">
                  Last updated 3 mins ago
                </small>
              </div>
            </Card>
            <Card>
              <img src={wolves2} className="card-img-top" alt="wolves2" />
              <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">
                  This card has supporting text below as a natural lead-in to
                  additional content.
                </p>
              </div>
              <div className="card-footer">
                <small className="text-body-secondary">
                  Last updated 3 mins ago
                </small>
              </div>
            </Card>
            <Card>
              <img src={wolves3} className="card-img-top" alt="wolves3" />
              <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. This card has even longer
                  content than the first to show that equal height action.
                </p>
              </div>
              <div className="card-footer">
                <small className="text-body-secondary">
                  Last updated 3 mins ago
                </small>
              </div>
            </Card>
          </div>
        </ExampleBody>{" "}
      </Example>

      <Example>
        <ExampleIntro>
          <h3>Grid cards</h3>
          <p>
            Use the Bootstrap grid system and its{" "}
            <a href="/docs/5.3/layout/grid#row-columns">
              <code>.row-cols</code> classes
            </a>{" "}
            to control how many grid columns (wrapped around your cards) you
            show per row. For example, here’s <code>.row-cols-1</code> laying
            out the cards on one column, and <code>.row-cols-md-2</code>{" "}
            splitting four cards to equal width across multiple rows, from the
            medium breakpoint up.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col">
              <Card>
                <img src={wolves4} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card>
                <img src={wolves3} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card>
                <img src={wolves2} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card>
                <img src={wolves1} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </ExampleBody>{" "}
      </Example>

      <Example>
        <ExampleIntro>
          <p className={"my-4"}>
            Change it to <code>.row-cols-3</code> and you’ll see the fourth card
            wrap.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <div className="row row-cols-3 g-4">
            <div className="col">
              <Card>
                <img src={wolves4} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card>
                <img src={wolves3} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card>
                <img src={wolves2} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card>
                <img src={wolves1} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </ExampleBody>{" "}
      </Example>

      <Example>
        <ExampleIntro>
          <p className={"my-4"}>
            When you need equal height, add <code>.h-100</code> to the cards. If
            you want equal heights by default, you can set{" "}
            <code>$card-height: 100%</code> in Sass.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <div className="row row-cols-3 g-4">
            <div className="col">
              <Card className={"h-100"}>
                <img src={wolves4} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card className={"h-100"}>
                <img src={wolves3} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card className={"h-100"}>
                <img src={wolves2} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content.
                  </p>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card className={"h-100"}>
                <img src={wolves1} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </ExampleBody>{" "}
      </Example>

      <Example>
        <ExampleIntro>
          <p className={"my-4"}>
            Just like with card groups, card footers will automatically line up.
          </p>
        </ExampleIntro>
        <ExampleBody>
          <div className="row row-cols-3 g-4">
            <div className="col">
              <Card className={"h-100"}>
                {" "}
                <img src={wolves4} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
                <div className="card-footer">
                  <small className="text-body-secondary">
                    Last updated 1 min ago
                  </small>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card className={"h-100"}>
                {" "}
                <img src={wolves3} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
                <div className="card-footer">
                  <small className="text-body-secondary">
                    Last updated 2 mins ago
                  </small>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card className={"h-100"}>
                {" "}
                <img src={wolves2} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content.
                  </p>
                </div>
                <div className="card-footer">
                  <small className="text-body-secondary">
                    Last updated 3 mins ago
                  </small>
                </div>
              </Card>
            </div>
            <div className="col">
              <Card className={"h-100"}>
                {" "}
                <img src={wolves1} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
                <div className="card-footer">
                  <small className="text-body-secondary">
                    Last updated 4 mins ago
                  </small>
                </div>
              </Card>
            </div>
          </div>
        </ExampleBody>{" "}
      </Example>
    </article>
  );
}
