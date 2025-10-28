const API_URL = "http://localhost:1337/api";

// Hämta alla artiklar med kategori
export async function getArticles() {
  const res = await fetch(`${API_URL}/articles?populate=category`);
  const data = await res.json();
  console.log("All articles:", data);
  return data.data;
}

// Hämta en artikel via slug
export async function getArticleBySlug(slug: string) {
  const res = await fetch(
    `${API_URL}/articles?filters[slug][$eq]=${slug}&populate=category`
  );
  const json = await res.json();
  console.log("Slug fetch:", slug, json);
  return json.data[0];
}
