declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";
  import type { LessonFrontmatter } from "@/types/lesson";

  export const frontmatter: LessonFrontmatter;
  export default function MDXContent(props: MDXProps): React.JSX.Element;
}
