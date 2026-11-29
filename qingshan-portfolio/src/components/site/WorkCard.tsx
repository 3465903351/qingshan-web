import type { Work } from '@prisma/client';

export function WorkCard({ work, detailed = false }: { work: Work; detailed?: boolean }) {
  return (
    <article className="card flex flex-col overflow-hidden">
      {work.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={work.imageUrl}
          alt={`${work.title}作品圖片`}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="aspect-[16/10] w-full bg-line object-cover"
        />
      ) : (
        <div aria-hidden="true" className="flex aspect-[16/10] w-full items-end bg-gradient-to-br from-pine-dark to-moss">
          <svg viewBox="0 0 160 60" preserveAspectRatio="none" className="h-1/2 w-full">
            <path d="M0 60 40 18l26 24 28-36 66 54Z" fill="#fff" fillOpacity=".16" />
          </svg>
        </div>
      )}
      <div className="flex flex-1 flex-col items-start gap-3 p-5">
        <span className="tag">{work.category}</span>
        <h3 className="text-lg font-bold">{work.title}</h3>
        <p className="text-muted">{work.summary}</p>
        {detailed && work.description && work.description !== work.summary && (
          <p className="whitespace-pre-line border-t border-line pt-3 text-sm text-muted">{work.description}</p>
        )}
        {work.externalUrl && (
          <a
            href={work.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto py-1 text-sm font-semibold text-pine underline underline-offset-4"
          >
            查看作品<span className="sr-only">：{work.title}（另開新視窗）</span> ↗
          </a>
        )}
      </div>
    </article>
  );
}
