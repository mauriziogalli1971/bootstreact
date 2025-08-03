import React from "react";

export default function AccordionItem({ children, ...rest }) {
  const [collapsed, setCollapsed] = React.useState(rest.collapsed);

  function handleToggle() {
    setCollapsed((collapsed) => !collapsed);
  }

  return (
    <div className="accordion-item">
      {React.Children.map(children, (child) => {
        return React.cloneElement(child, { collapsed, handleToggle });
      })}
    </div>
  );
}
