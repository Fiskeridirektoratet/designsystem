// https://v0.mdxjs.com/advanced/typescript
declare module "*.mdx" {
  import { JSX } from "react";
  // oxlint-disable-next-line typescript/no-explicit-any
  let MDXComponent: (props: any) => JSX.Element;
  export default MDXComponent;
}
