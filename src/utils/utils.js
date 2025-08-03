export function mergeClassNames(propClassName, componentClassName) {
  const propClassList = new Set(propClassName ? propClassName.split(" ") : []);
  propClassList.add(componentClassName);

  return Array.from(propClassList)
    .reverse()
    .filter((item) => item.length > 0)
    .join(" ");
}
