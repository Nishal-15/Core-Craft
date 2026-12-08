declare module "*.mdx" {
  import type { ArticleMeta } from "@/lib/insights";
  import type { ComponentType } from "react";
  export const meta: ArticleMeta;
  const MDXContent: ComponentType;
  export default MDXContent;
}
