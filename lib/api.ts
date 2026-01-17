const API_BASE_URL = "https://blog-backend-full.onrender.com/api"

export interface Article {
  id: number
  title: string
  content: string
  tags: string | null // tags can be null
  published_date: string
  created_at: string
  updated_at: string | null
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
