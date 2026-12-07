type BuildArrayMinLength<T, N extends number, Current extends T[]> = Current["length"] extends N
  ? [...Current, ...T[]]
  : BuildArrayMinLength<T, N, [...Current, T]>;

export type MinLengthArray<T, N extends number> = BuildArrayMinLength<T, N, []>;

export const isArrayOfMinLength = <T, N extends number>(
  array: Array<T>,
  min: N,
): array is MinLengthArray<T, N> => array.length > min;
