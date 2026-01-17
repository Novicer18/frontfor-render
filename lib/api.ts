export const API_BASE_URL = "https://blog-backend-full.onrender.com/api"

export interface Article {
  id: number
  title: string
  content: string
  tags: string | null // tags can be null
  published_date: string
  created_at: string
  updated_at: string | null
}

export interface CreateArticleInput {
  title: string
  content: string
  tags?: string | null
  published_date: string
}

export async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${API_BASE_URL}/articles`, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    throw new Error("Failed to fetch articles")
  }

  const response = await res.json()

  if (response.success && Array.isArray(response.data)) {
    return response.data
  }

  return []
}

export async function getArticleById(id: string): Promise<Article | null> {
  const res = await fetch(`${API_BASE_URL}/articles/${id}`, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    return null
  }

  const response = await res.json()

  if (response.success && response.data) {
    return response.data
  }

  return null
}

export async function createArticle(input: CreateArticleInput): Promise<Article> {
  const res = await fetch(`/api/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
    cache: "no-store",
  })

  const response = await res.json().catch(() => null)

  if (!res.ok) {
    const message =
      response && typeof response === "object" && "message" in response
        ? String((response as { message?: unknown }).message)
        : "Failed to create article"
    throw new Error(message)
  }

  if (response && response.success && response.data) {
    return response.data as Article
  }

  throw new Error("Failed to create article")
}
