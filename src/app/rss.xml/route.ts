import {getPosts} from "@/lib/get-posts";
import {SITE_DESCRIPTION, SITE_NAME, SITE_URL} from "@/lib/site";

export const dynamic = 'force-static'

const CONFIG = {
    title: SITE_NAME,
    siteUrl: SITE_URL,
    description: SITE_DESCRIPTION,
    lang: 'fa'
}

export async function GET() {
    const allPosts = [...await getPosts({section: '/stories'}), ...await getPosts()]
        .sort((a, b) => new Date(b.frontMatter.date).getTime() - new Date(a.frontMatter.date).getTime())
    const posts = allPosts
        .map(
            post => `    <item>
        <title><![CDATA[${post.title}]]></title>
        <description><![CDATA[${post.frontMatter.description ?? ''}]]></description>
        <link>${CONFIG.siteUrl}${post.route}</link>
        <pubDate>${new Date(post.frontMatter.date).toUTCString()}</pubDate>
    </item>`
        )
        .join('\n')
    const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${CONFIG.title}</title>
    <link>${CONFIG.siteUrl}</link>
    <description>${CONFIG.description}</description>
    <language>${CONFIG.lang}</language>
${posts}
  </channel>
</rss>`

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/rss+xml'
        }
    })
}