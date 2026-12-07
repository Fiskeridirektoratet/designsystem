/**
 * Ensure proper formating of string-based time value.
 * Eks: 06:23:23 | 23:24 | 07:07 | ...
 * @param
 * @param showSeconds
 * @returns Formated "val"
 */
export const formatTimeValue = (initialValue: string, showSeconds: boolean) => {
  // If we somehow get an empty string, return it.
  if (initialValue === "") {
    return initialValue;
  }

  let value = initialValue;

  if (!showSeconds) {
    const parts = initialValue.split(":");
    // On edit the value might not have seconds yet
    // Seconds are added to the form state after interation
    if (parts.length === 3) {
      parts.pop();
    }
    value = parts.join(":");
  }

  if (showSeconds && value.split(":").length < 3) {
    const parts = value.split(":");
    parts.push("00");
    value = parts.join(":");
  }

  // Ensure 0 prefix-padding on single digits
  const values = value.split(":").map((n: string) => {
    if (n.length < 2) {
      return `0${n}`;
    }
    return n;
  });

  const finalValue = !showSeconds
    ? `${values[0]}:${values[1]}`
    : `${values[0]}:${values[1]}:${values[2]}`;

  return finalValue;
};
