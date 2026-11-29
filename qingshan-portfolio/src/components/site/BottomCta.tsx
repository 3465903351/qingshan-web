import Link from 'next/link';
import { ResumeLink } from './ResumeLink';

export function BottomCta({ resumeUrl, resumeLabel }: { resumeUrl: string; resumeLabel: string }) {
  return (
    <section className="bg-pine-dark text-white">
      <div className="container-page flex flex-col items-start justify-between gap-5 py-12 sm:flex-row sm:items-center">
        <h2 className="h2">想進一步了解？歡迎聯絡我</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn bg-amber text-ink hover:bg-white">聯絡我</Link>
          <ResumeLink url={resumeUrl} label={resumeLabel} className="btn border border-white/60 hover:bg-white/10" />
        </div>
      </div>
    </section>
  );
}
