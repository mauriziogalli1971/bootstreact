import { useEffect } from "react";

export function useCollapse(ref, collapsed) {
  useEffect(() => {
    const el = ref.current;

    if (!el) return;

    const transitionHandler = () => {
      el.classList.remove("collapsing");
      el.classList.toggle("show", !collapsed);
    };
    el.addEventListener("transitionend", transitionHandler);

    if (collapsed) {
      requestAnimationFrame(() => {
        el.classList.add("collapsing");
        el.style.height = "0px";
      });
    } else {
      requestAnimationFrame(() => {
        el.classList.add("collapsing");
        el.style.height = `${el.scrollHeight}px`;
      });
      el.classList.add("show");
    }

    return () => {
      el.removeEventListener("transitionend", transitionHandler);
    };
  }, [collapsed]);
}
