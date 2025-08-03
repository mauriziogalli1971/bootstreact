export default function AccordionHeader({ children, ...rest }) {
  const { level, isLink, collapsed, handleToggle } = rest;
  switch (level) {
    case 2:
      return (
        <h2 className="accordion-header">
          {isLink ? (
            <a
              href="#"
              role="button"
              aria-controls="#collapseExample"
              aria-expanded={collapsed.toString()}
              onClick={handleToggle}
            ></a>
          ) : (
            <button
              className={`accordion-button${collapsed ? " collapsed" : ""}`}
              type="button"
              aria-controls="collapseOne"
              aria-expanded={collapsed.toString()}
              onClick={handleToggle}
            >
              {children}
            </button>
          )}
        </h2>
      );
  }
}
