import type {Metadata} from 'next/types'

export type BlogPostMetadata = Metadata & {
    title: string
    description: string
    date: Date
    tags: string[]
}

export type BlogPostData = {
    slug: string
    metadata: BlogPostMetadata
    component: React.FC
}

export const getBlogPost = async (slug: string): Promise<BlogPostData> => {
    const post = await import(`@/blog/${slug}.mdx`)
    const data = post.metadata

    if (!data.title || !data.description) {
        throw new Error(`Missing some required metadata fields in: ${slug}`)
    }

    const metadata: BlogPostMetadata = {
        ...data,
        date: new Date(data.date),
        updatedDate: data.updatedDate ? new Date(data.updatedDate) : undefined,
    }

    return {
        slug,
        metadata,
        component: post.default,
    }
}