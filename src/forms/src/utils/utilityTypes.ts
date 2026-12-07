// If both types extend one another then TS considers them to be identical (more on type compatibility in typescript https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
type Exact<A, B> = A extends B ? (B extends A ? true : false) : false;

// Enforce exact match between constraint & T, shamelessly lifted from https://stackoverflow.com/questions/67538416/restrict-generic-type-t-to-specific-types
export type EnforceExact<Constraint, T> = Exact<Constraint, T> extends true ? T : never;

declare global {
  type Subset<K> = {
    [attr in keyof K]?: K[attr] extends object ? Subset<K[attr]> : K[attr];
  };
}
