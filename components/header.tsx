import Link from "next/link"

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-6">
        <nav className="flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-medium tracking-tight">
            The Blog
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Articles
            </Link>
            <Link
              href="/articles/new"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              New Post
            </Link>
            <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              About
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
