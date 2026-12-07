import { Children, Fragment, isValidElement, type ReactNode } from "react";

export const isEmptyNode = (node: ReactNode): boolean => {
  if (node === null || node === undefined || typeof node === "boolean") {
    return true;
  }
  if (typeof node === "string") {
    return node.trim().length === 0;
  }
  if (typeof node === "number") {
    return false;
  }

  if (Array.isArray(node)) {
    return node.every(isEmptyNode);
  }

  if (isValidElement(node) && node.type === Fragment) {
    const { children } = node.props as { children?: ReactNode };
    return Children.toArray(children).every(isEmptyNode);
  }

  return false;
};
