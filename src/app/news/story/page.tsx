"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type NewsNote, type NewsStory } from "@/lib/db";
import { prettyDay, shortDay } from "@/lib/date";
import { storyContext, timeOf, type NewsCat } from "@/lib/news";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";

export default function StoryPageWrapper() {
  return (
    <Suspense>
      <StoryPage />
    </Suspense>
  );
}

function StoryPage() {
  const { t } = useT();
  const N = t.news;
  const id = useSearchParams().get("id") ?? "";
  const story = useLiveQuery(async () => (await db.news.get(id)) ?? null, [id]);
  const all = useLiveQuery(() => db.news.toArray());
  const notes = useLiveQuery(() => db.newsNotes.where("newsId").equals(id).toArray(), [id]);

  if (story === undefined || !all || !notes) return null;
  if (story === null)
    return (
      <div className="card text-center">
        {N.notFound} <Link href="/news" className="text-accent underline">{t.common.back}</Link>
      </div>
    );

  const { coverage, related, earlier } = storyContext(story, all);

  return (
    <div className="space-y-6">
      <Link href="/news" className="inline-flex items-center gap-1 text-sm text-muted"><Icon name="chevron-left" size={16} /> {N.title}</Link>

      <header>
        <p className="eyebrow">{N.cats[story.cat as NewsCat] ?? story.cat} · {prettyDay(story.day, t.weekdays)}</p>
        <h1 className="mt-2 font-serif text-[1.7rem] leading-tight font-semibold">{story.title}</h1>
      </header>

      <section>
        <SectionTitle meta={coverage.length > 1 ? N.sources(new Set(coverage.map((c) => c.source)).size) : undefined}>{N.coverage}</SectionTitle>
        <div className="space-y-2.5">
          {coverage.map((c) => (
            <article key={c.id} className="card space-y-2 p-4!">
              <p className="text-[11px] font-medium tracking-wide text-muted uppercase">{c.source} · {timeOf(c.published)}</p>
              {c.id !== story.id && <p className="text-sm font-semibold leading-snug">{c.title}</p>}
              {c.summary && <p className="text-[15px] leading-relaxed">{c.summary}</p>}
              <a href={c.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                {N.readAt(c.source)} <Icon name="external" size={14} />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-2 px-1 text-[11px] text-faint">{N.externalNote}</p>
      </section>

      <Ask story={story} notes={notes} />

      {related.length > 0 && (
        <section>
          <SectionTitle>{N.related}</SectionTitle>
          <div className="card divide-y divide-line p-0!">
            {related.map((s) => (
              <MiniRow key={s.id} s={s} meta={`${s.source} · ${timeOf(s.published)}`} />
            ))}
          </div>
        </section>
      )}

      {earlier.length > 0 && (
        <section>
          <SectionTitle>{N.earlier}</SectionTitle>
          <div className="card space-y-0 p-0!">
            {earlier.map((s) => (
              <MiniRow key={s.id} s={s} meta={`${shortDay(s.day)} · ${s.source}`} timeline />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function MiniRow({ s, meta, timeline }: { s: NewsStory; meta: string; timeline?: boolean }) {
  return (
    <Link href={`/news/story?id=${s.id}`} className="flex gap-3 border-line px-4 py-3 [&:not(:last-child)]:border-b">
      {timeline && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />}
      <span className="min-w-0">
        <span className="block text-[11px] text-muted">{meta}</span>
        <span className="mt-0.5 block text-sm font-medium leading-snug">{s.title}</span>
      </span>
    </Link>
  );
}

function Ask({ story, notes }: { story: NewsStory; notes: NewsNote[] }) {
  const { t } = useT();
  const N = t.news;
  const [q, setQ] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    await db.newsNotes.add({ newsId: story.id, storyTitle: story.title, storyDay: story.day, question: q.trim(), answer: "", createdAt: Date.now() });
    setQ("");
  }

  return (
    <section>
      <SectionTitle>{N.askTitle}</SectionTitle>
      <div className="space-y-2.5">
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} />
        ))}
        <form onSubmit={save} className="card space-y-2.5 p-3.5!">
          <textarea className="field min-h-16 resize-none" placeholder={N.askPh} aria-label={N.askPh} value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn w-full" disabled={!q.trim()}>
            <Icon name="question" size={16} /> {N.ask}
          </button>
          <p className="text-[11px] text-faint">{N.noAi}</p>
        </form>
      </div>
    </section>
  );
}

function NoteCard({ note }: { note: NewsNote }) {
  const { t } = useT();
  const N = t.news;
  const [answer, setAnswer] = useState(note.answer);
  return (
    <div className="card space-y-2 p-3.5!">
      <div className="flex items-start gap-2">
        <Icon name="question" size={16} className="mt-0.5 shrink-0 text-accent" />
        <p className="flex-1 text-sm font-medium">{note.question}</p>
        <button onClick={() => confirm(N.confirmDelete) && db.newsNotes.delete(note.id!)} className="text-faint" aria-label={t.common.delete}>
          <Icon name="trash" size={15} />
        </button>
      </div>
      <textarea
        className="field min-h-16 resize-none text-sm"
        placeholder={N.answerPh}
        aria-label={N.answerPh}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        onBlur={() => answer !== note.answer && db.newsNotes.update(note.id!, { answer })}
      />
    </div>
  );
}
