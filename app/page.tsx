import { getArticles } from "@/lib/api"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleList } from "@/components/article-list"

export default async function HomePage() {
  let articles = []
  let error = null

  try {
    articles = await getArticles()
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load articles"
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <section className="mb-12">
            <h1 className="font-serif text-4xl font-medium tracking-tight md:text-5xl">Latest Articles</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Explore insights, stories, and ideas from our writers.
            </p>
          </section>

          {error ? (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6 text-center">
              <p className="text-destructive">{error}</p>
              <p className="mt-2 text-sm text-muted-foreground">Please check if the backend server is running.</p>
            </div>
          ) : (
            <ArticleList articles={articles} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
