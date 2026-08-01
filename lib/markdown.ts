import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

export type BlogPost = {
  id: string
  title: string
  date: string
  author: string
  excerpt: string
  tags: string[]
}

export type BlogPostWithContent = BlogPost & {
  contentHtml: string
}

const blogsDirectory = path.join(process.cwd(), 'src/blogs')

export function getAllBlogs(): BlogPost[] {
  const fileNames = fs
    .readdirSync(blogsDirectory)
    .filter((fileName) => fileName.endsWith('.md') && fileName !== 'README.md')

  const allBlogsData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, '')
    const fullPath = path.join(blogsDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const matterResult = matter(fileContents)

    return {
      id,
      ...(matterResult.data as Omit<BlogPost, 'id'>),
    }
  })

  return allBlogsData.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getAllBlogIds(): { id: string }[] {
  const fileNames = fs
    .readdirSync(blogsDirectory)
    .filter((fileName) => fileName.endsWith('.md') && fileName !== 'README.md')

  return fileNames.map((fileName) => ({
    id: fileName.replace(/\.md$/, ''),
  }))
}

export async function getBlogData(id: string): Promise<BlogPostWithContent> {
  const fullPath = path.join(blogsDirectory, `${id}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const matterResult = matter(fileContents)

  const processedContent = await remark().use(html).process(matterResult.content)

  return {
    id,
    contentHtml: processedContent.toString(),
    ...(matterResult.data as Omit<BlogPost, 'id'>),
  }
}
