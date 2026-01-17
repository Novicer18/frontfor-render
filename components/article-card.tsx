import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import type { Article } from "@/lib/api"

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  const formattedDate = new Date(article.published_date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  const tagsArray =
    typeof article.tags === "string" && article.tags.length > 0 ? article.tags.split(",").map((tag) => tag.trim()) : []

  return (
    <Link href={`/articles/${article.id}`} className="group block">
      <article className="flex flex-col gap-4 border-b border-border py-8 transition-colors">
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formattedDate}
            </span>
          </div>
          <h2 className="font-serif text-xl font-medium leading-tight transition-colors group-hover:text-primary md:text-2xl">
            {article.title}
          </h2>
          <p className="line-clamp-2 text-muted-foreground">
            {article.content.replace(/<[^>]*>/g, "").slice(0, 160)}
            {article.content.length > 160 && "..."}
          </p>
          {tagsArray.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tagsArray.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          )}
          <span className="mt-2 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Read more <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </article>
    </Link>
  )
}
