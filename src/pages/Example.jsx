import { mergeClassNames } from "../utils/utils.js";

export function Example({ children }) {
  return <section className={"mb-4"}>{children}</section>;
}

export function ExampleIntro({ children }) {
  return <>{children}</>;
}

export function ExampleBody({ children, className = "" }) {
  return (
    <>
      <style href="example-container" precedence="medium">
        {`
          [data-example="container"] .card:last-child {
            margin-bottom: 0;
          }
        `}
      </style>
      <div
        data-example="container"
        className={mergeClassNames(
          className,
          "m-0 border border-secondary-subtle rounded-4 p-4",
        )}
      >
        {children}
      </div>
    </>
  );
}
