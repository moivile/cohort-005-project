/* oxlint-disable max-lines-per-function -- keep the editor states together in its module component */
import { useFetcher } from "react-router";
import { LockKeyhole, NotebookPen } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import { formatRelativeTime } from "~/lib/utils";

export type LessonNoteRecord = {
  body: string;
  updatedAt: string;
} | null;

export function getLessonNoteStatus(isSaving: boolean, hasNote: boolean) {
  if (isSaving) return "Saving your note…";
  return hasNote ? "Your note is saved" : "Your notes are private to you";
}

export function LessonNotes({ note }: { note: LessonNoteRecord }) {
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();
  const isSaving = fetcher.state !== "idle";
  const error = fetcher.data?.error;
  const status = getLessonNoteStatus(isSaving, note !== null);

  return (
    <Card className="mb-8 overflow-hidden border-border/70 bg-gradient-to-br from-card via-card to-muted/40 shadow-sm">
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <NotebookPen className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                Lesson notes
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Capture the ideas you want to remember.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-background/80 px-2.5 py-1 text-xs font-medium text-muted-foreground">
            <LockKeyhole className="size-3.5" aria-hidden="true" />
            Private
          </span>
        </div>

        <fetcher.Form method="post" className="space-y-3">
          <input type="hidden" name="intent" value="save-note" />
          <Textarea
            name="body"
            rows={5}
            defaultValue={note?.body ?? ""}
            placeholder="Write a takeaway, question, or reminder…"
            aria-label="Lesson notes"
            className="min-h-32 resize-y border-border/80 bg-background/80 leading-relaxed shadow-none focus-visible:bg-background"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
            <p
              className={
                error
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
              role={error ? "alert" : undefined}
              suppressHydrationWarning
            >
              {error ?? status}
              {!error && note && !isSaving && (
                <span className="ml-1.5 text-xs">
                  · Edited {formatRelativeTime(note.updatedAt)}
                </span>
              )}
            </p>
            <Button type="submit" size="sm" disabled={isSaving}>
              {isSaving ? "Saving…" : "Save notes"}
            </Button>
          </div>
        </fetcher.Form>
      </CardContent>
    </Card>
  );
}
