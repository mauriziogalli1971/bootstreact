import { mergeClassNames } from "../../utils/utils.js";

export default function Card({ children, ...props }) {
  const { className, style } = props;
  return (
    <div className={mergeClassNames(className, "card")} style={style}>
      {children}
    </div>
  );
}
