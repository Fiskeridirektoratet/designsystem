export const parseIntegerPart = (part: string | number): number | undefined => {
  if (typeof part === "number") {
    return part;
  }

  // Parsing integers takes as much of the string start as possible, ignoring the rest
  // Make sure the int part is actually the whole string
  // Otherwise something like '0Testing' gets parsed as 0 and causes issues down the line
  const partAsInt = parseInt(part, 10);
  const samePart = String(partAsInt) === part;

  if (!Number.isNaN(partAsInt) && samePart) {
    return partAsInt;
  }

  return undefined;
};

export const getObjectPath = (
  data: Record<string, unknown>,
  path: string[],
  fallback: unknown,
): unknown => {
  let result: unknown = data;

  for (let i = 0; i < path.length; i += 1) {
    let part: string | number = path[i];
    const partAsInt = parseIntegerPart(part);

    if (partAsInt !== undefined) {
      part = partAsInt;
    }

    if (typeof result === "object" && result !== null) {
      result = (result as Record<string, unknown>)[part];
    } else {
      result = fallback;
    }
  }

  if (result !== undefined) {
    return result;
  }

  return fallback;
};

type PathPart = string | number;

export const setObjectPath = (
  data: Record<PathPart, unknown>,
  path: PathPart[],
  value: unknown,
  createPath?: boolean,
): boolean => {
  let target: unknown = data;

  for (let i = 0; i < path.length; i += 1) {
    let part: PathPart = path[i];
    let nextPart: PathPart = path[i + 1];

    part = parseIntegerPart(part) ?? part;
    nextPart = parseIntegerPart(nextPart) ?? nextPart;

    if (typeof target === "object" && target !== null) {
      if (i === path.length - 1) {
        (target as Record<PathPart, unknown>)[part] = value;
      } else {
        let newTarget = (target as Record<PathPart, unknown>)[part];

        if (createPath && typeof newTarget === "undefined") {
          if (typeof nextPart === "number") {
            newTarget = [];
            (target as Record<PathPart, unknown>)[part] = newTarget;
          } else if (typeof nextPart === "string") {
            newTarget = {};
            (target as Record<PathPart, unknown>)[part] = newTarget;
          }
        }

        target = newTarget;
      }
    } else {
      return false;
    }
  }

  return true;
};

export const getElementId = (elementType: string, elementName: string): string =>
  `${elementType}-${elementName}`;
