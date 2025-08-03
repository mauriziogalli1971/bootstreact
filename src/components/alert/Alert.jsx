import { mergeClassNames } from "../../utils/utils.js";
import {
  BsInfoCircle,
  BsExclamationCircle,
  BsCheckCircle,
  BsXCircle,
} from "react-icons/bs";
import { useEffect, useRef, useState } from "react";

export default function Alert({ children, ...rest }) {
  const [closed, setClosed] = useState(false);
  const [destroyed, setDestroyed] = useState(false);
  const alertRef = useRef(null);

  useEffect(() => {
    const handleTransitionEnd = () => {
      setDestroyed(true);
    };

    if (alertRef.current) {
      alertRef.current.addEventListener("transitionend", handleTransitionEnd);
    }
  });

  const { heading, variant, icon, dismissible } = rest;

  const BASE_CLASSNAME = "alert";
  let alertClassName = mergeClassNames(
    `${BASE_CLASSNAME}-${variant ? variant : "primary"}`,
    BASE_CLASSNAME,
  );

  alertClassName = mergeClassNames(
    `${icon ? "d-flex align-items-center" : ""}`,
    alertClassName,
  );

  if (dismissible) {
    alertClassName = mergeClassNames(
      `${closed ? "alert-dismissible fade" : "alert-dismissible fade show"}`,
      alertClassName,
    );
  }

  if (destroyed) {
    return null;
  }

  return (
    <div className={alertClassName} role="alert" ref={alertRef}>
      {heading ? <h4 className="alert-heading">{heading}</h4> : null}
      {icon ? (
        <>
          <Icon variant={variant}></Icon>
          <span className={"ms-2"}>{children}</span>
        </>
      ) : (
        children
      )}
      {dismissible ? (
        <button
          type="button"
          className="btn-close"
          onClick={() => setClosed(true)}
          aria-label="Close"
        ></button>
      ) : null}
    </div>
  );
}

function Icon({ variant }) {
  switch (variant) {
    case "success":
      return <BsCheckCircle />;
    case "warning":
      return <BsExclamationCircle />;
    case "info":
      return <BsInfoCircle />;
    case "danger":
      return <BsXCircle />;
  }
}
