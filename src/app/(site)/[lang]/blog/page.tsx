import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/config";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHead, postCard } from "@/components/sections";
import { COMING_SOON } from "@/lib/launch";
import { ComingSoonView, comingSoonMetadata } from "@/components/ComingSoonView";

// Rebuilt in the background every 12 hours, so scheduled posts appear on
// their day without a new deploy (see isPublished in src/lib/content.ts)
export const revalidate = 43200;

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  if (COMING_SOON.blog) return comingSoonMetadata(lang, "blog");
  const t = getDictionary(lang).meta.blog;
  return pageMetadata({ locale: lang, title: t.title, description: t.description, paths: "/blog" });
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  if (COMING_SOON.blog) return <ComingSoonView lang={lang} section="blog" />;
  const t = getDictionary(lang);
  const posts = getPosts(lang);

  return (
    <section className="page" aria-labelledby="page-title">
      <PageHead
        eyebrow={t.blogPage.eyebrow}
        title={t.blogPage.title}
        lede={t.blogPage.lede}
        note={posts.some((p) => p.draft) ? t.common.draftPosts : undefined}
      />
      {posts.length ? (
        <div className="posts">{posts.map((p, i) => postCard(p, i, lang, t.common))}</div>
      ) : (
        <p className="posts__empty" data-reveal>
          {t.blogPage.empty}
        </p>
      )}
    </section>
  );
}
