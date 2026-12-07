export function stringify<T>(thing: T) {
  return JSON.stringify(thing).replaceAll('"', "").replaceAll("\\", "");
}
