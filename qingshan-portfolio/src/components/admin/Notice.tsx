export type NoticeState = { ok: boolean; text: string } | null;

export function Notice({ notice }: { notice: NoticeState }) {
  return (
    <div role="status" aria-live="polite" className="fixed inset-x-4 bottom-4 z-30 mx-auto max-w-md">
      {notice && (
        <p className={`rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${notice.ok ? 'bg-pine-dark' : 'bg-red-700'}`}>
          {notice.text}
        </p>
      )}
    </div>
  );
}
