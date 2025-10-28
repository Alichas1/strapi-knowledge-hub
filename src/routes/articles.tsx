import React from "react";
import { createFileRoute, useLoaderData } from "@tanstack/react-router";
import { getArticles } from "../lib/strapi";
import { Link } from "react-router-dom";

// Loader
export async function loader() {
  const articles = await getArticles();
  return { articles };
}

// Komponent
function ArticlesPage() {
  const { articles } = Route.useLoaderData() as { articles: any[] };

  if (!articles || articles.length === 0) {
    return <div>Inga artiklar kunde hämtas.</div>;
  }

  // return <pre>{JSON.stringify(articles, null, 4)}</pre>;

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Alla artiklar</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <div
            key={article.id}
            className="rounded-2xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-all bg-white"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {article.title}
            </h2>

            {article.category ? (
              <p className="text-sm text-gray-500 mb-4">
                Kategori:{" "}
                <span className="font-medium text-gray-700">
                  {article.category.name}
                </span>{" "}
                ({article.category.slug})
              </p>
            ) : (
              <p className="text-sm text-gray-400 mb-4">Ingen kategori</p>
            )}

            <div className="text-xs text-gray-400">ID: {article.id}</div>
          </div>
        ))}
      </div>
    </main>
  );
}

// Route
export const Route = createFileRoute("/articles")({
  loader,
  component: ArticlesPage,
});
