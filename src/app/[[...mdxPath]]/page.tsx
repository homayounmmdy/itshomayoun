import {generateStaticParamsFor, importPage} from 'nextra/pages'
import {useMDXComponents as getMDXComponents} from '../../../mdx-components'
import type {Metadata} from 'next'
import React from "react";
import {PostDetail} from "@/components/post-detail";
import {StoryDetail, type StoryMetadata} from "@/components/site/story-detail";
import {Prose} from "@/components/site/prose";

// Define types for params and metadata
type PageParams = {
    mdxPath: string[]
}

type PageProps = {
    params: Promise<PageParams>
}

export type CustomMetadata = Metadata & {
    date?: string
    enableComment?: boolean
    tags?: string[]
}

export const generateStaticParams = generateStaticParamsFor('mdxPath')

export async function generateMetadata(props: PageProps): Promise<Metadata> {
    const params = await props.params
    const {metadata} = await importPage(params.mdxPath)
    return metadata
}

const Wrapper = getMDXComponents().wrapper

export default async function Page(props: PageProps) {
    const params = await props.params
    const result = await importPage(params.mdxPath)
    const {default: MDXContent, toc, metadata} = result as {
        default: React.ComponentType<any>
        toc: any
        metadata: CustomMetadata
    }

    const path = params.mdxPath ?? []
    const isPostPage = path.length > 1 && path[0] === 'posts'
    const isStoryPage = path.length > 1 && path[0] === 'stories'
    const content = <MDXContent {...props} params={params}/>

    return (
        // @ts-ignore
        <Wrapper toc={toc} metadata={metadata}>
            {isStoryPage && <StoryDetail metadata={metadata as StoryMetadata}>{content}</StoryDetail>}
            {isPostPage && <Prose><PostDetail metadata={metadata}>{content}</PostDetail></Prose>}
            {/* Home, /stories and /posts draw their own full-width layout. */}
            {!isStoryPage && !isPostPage && content}
        </Wrapper>
    )
}
