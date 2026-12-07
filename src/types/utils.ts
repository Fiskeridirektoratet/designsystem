/** Make all properties in T never */
export type NeverType<T> = {
  [K in keyof T]: never;
};

/**
 * Expands object types one level deep
 * Used to expand the type of a component's props, which can be useful for
 * Storybook's automatic prop documentation.
 */
export type Expand<T> = T extends infer O ? { [K in keyof O]: O[K] } : never;
