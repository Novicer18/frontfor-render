import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Calendar } from "lucide-react"
import { getArticleById, getArticles } from "@/lib/api"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

interface ArticlePageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  try {
    const articles = await getArticles()
    return articles.map((article) => ({
      id: String(article.id),
    }))
  } catch {
    return []
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params

  const article = await getArticleById(id)

  if (!article) {
    notFound()
  }

  const formattedDate = new Date(article.published_date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  const tagsArray = article.tags ? article.tags.split(",").map((tag) => tag.trim()) : []

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-6 py-12">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to articles
          </Link>

          <header className="mb-8">
            <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formattedDate}
              </span>
            </div>
            <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight md:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            {tagsArray.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {tagsArray.map((tag) => (
                  <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div
            className="prose prose-invert max-w-none prose-headings:font-serif prose-headings:font-medium prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>
      </main>
      <Footer />
    </div>
  )
}
