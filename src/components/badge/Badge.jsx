import { mergeClassNames } from "../../utils/utils.js";

function Badge({ children, ...props }) {
  const { className } = props;

  return (
    <span className={mergeClassNames(className, "badge")}>{children}</span>
  );
}

export default Badge;
