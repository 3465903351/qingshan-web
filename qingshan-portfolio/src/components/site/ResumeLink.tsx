/** Hidden until a resume URL is set in the admin, so visitors never hit a dead button. */
export function ResumeLink({ url, label, className = 'btn-outline' }: { url: string; label: string; className?: string }) {
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {label}（PDF）
    </a>
  );
}
