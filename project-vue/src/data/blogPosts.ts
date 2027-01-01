export interface BlogParagraph {
  key: string
  strongKey?: string
  italicKey?: string
  accentKey?: string
}

export interface BlogPost {
  slug: string
  titleKey: string
  summaryKey: string
  paragraphs: BlogParagraph[]
}

export const BLOG_POSTS: BlogPost[] = []
