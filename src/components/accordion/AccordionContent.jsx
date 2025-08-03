import { useRef } from "react";
import { useCollapse } from "../../hooks/hooks.js";

export default function AccordionContent({ children, ...rest }) {
  const { collapsed } = rest;
  const refContent = useRef(null);

  useCollapse(refContent, collapsed);

  return (
    <div className="accordion-collapse collapse" ref={refContent}>
      <div className="accordion-body">{children}</div>
    </div>
  );
}
