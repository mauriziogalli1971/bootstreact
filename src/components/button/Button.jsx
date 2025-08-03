import React from "react";
import { mergeClassNames } from "../../utils/utils.js";

function Button({ children, ...rest }) {
  const SIZES = ["sm", "lg"];
  const {
    htmlTagName,
    href,
    openInNewTab,
    onClick,
    type,
    size,
    variant,
    outline,
    className,
  } = rest;
  const BASE_CLASSNAME = "btn";
  let btnClassName = BASE_CLASSNAME;

  if (size && SIZES.includes(size)) {
    btnClassName = mergeClassNames(BASE_CLASSNAME + "-" + size, btnClassName);
  }

  const variantClassname = variant
    ? BASE_CLASSNAME + (outline ? "-outline" : "") + "-" + variant
    : BASE_CLASSNAME;
  btnClassName = mergeClassNames(variantClassname, btnClassName);

  if (className) {
    btnClassName = mergeClassNames(btnClassName, className);
  }

  // Polymorphic component
  switch (htmlTagName) {
    case "a":
      return (
        <a
          className={btnClassName}
          onClick={onClick}
          href={href ? href : ""}
          target={openInNewTab ? "_blank" : ""}
          role="button"
        >
          {children}
        </a>
      );
    case "input":
      return (
        <input
          className={btnClassName}
          onClick={onClick}
          type={type ? type : "button"}
          value={children}
        />
      );
    default:
      return (
        <button
          className={btnClassName}
          onClick={onClick}
          type={type ? type : "button"}
        >
          {children}
        </button>
      );
  }
}

export default Button;
