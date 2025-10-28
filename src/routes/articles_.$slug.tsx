import { createFileRoute } from "@tanstack/react-router";
import { getArticleBySlug } from "../lib/strapi";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

// Loader – hämtar artikel baserat på slug
export async function loader({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  return { article };
}

// Komponent – visar artikel
function ArticlePage() {
  const { article } = Route.useLoaderData() as { article: any };

  if (!article) return <div>Artikeln kunde inte hittas.</div>;

  const { title, content, category } = article.attributes;

  return (
    <main className="prose mx-auto max-w-3xl p-6">
      <h1>{title}</h1>

      {category?.data && (
        <p className="text-sm text-gray-500">{category.data.attributes.name}</p>
      )}

      {content?.length ? (
        <BlocksRenderer blocks={content} content={content} />
      ) : (
        <p>Innehåll saknas.</p>
      )}
    </main>
  );
}

// Route
export const Route = createFileRoute("/articles_/$slug")({
  loader,
  component: ArticlePage,
});
