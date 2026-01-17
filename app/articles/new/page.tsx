"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { createArticle } from "@/lib/api"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const schema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long"),
  content: z.string().min(1, "Content is required"),
  tags: z.string().optional(),
  published_date: z.string().min(1, "Publish date is required"),
})

type FormValues = z.infer<typeof schema>

function plainTextToSafeHtml(text: string) {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;")

  const withBreaks = escaped.replace(/\r\n|\n|\r/g, "<br />")
  return `<p>${withBreaks}</p>`
}

export default function NewArticlePage() {
  const router = useRouter()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const today = useMemo(() => {
    const d = new Date()
    // YYYY-MM-DD for <input type="date" />
    return d.toISOString().slice(0, 10)
  }, [])

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      content: "",
      tags: "",
      published_date: today,
    },
    mode: "onSubmit",
  })

  const isSubmitting = form.formState.isSubmitting

  async function onSubmit(values: FormValues) {
    setSubmitError(null)

    try {
      const created = await createArticle({
        title: values.title.trim(),
        content: plainTextToSafeHtml(values.content),
        tags: values.tags && values.tags.trim().length > 0 ? values.tags.trim() : null,
        published_date: values.published_date,
      })

      router.push(`/articles/${created.id}`)
      router.refresh()
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Failed to create article")
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <header className="mb-8">
            <h1 className="font-serif text-3xl font-medium tracking-tight md:text-4xl">Create a new article</h1>
            <p className="mt-2 text-muted-foreground">Fill in the details and publish your post.</p>
          </header>

          {submitError && (
            <Alert variant="destructive" className="mb-6">
              <AlertTitle>Could not publish</AlertTitle>
              <AlertDescription>{submitError}</AlertDescription>
            </Alert>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. The Last Ship" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <Textarea rows={10} placeholder="Write your post..." {...field} />
                    </FormControl>
                    <FormDescription>Plain text is supported (it will be safely rendered on the article page).</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tags"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tags (comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="podium, michigan, sandiego" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="published_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Publish date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-end gap-3">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Publishing..." : "Publish"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
