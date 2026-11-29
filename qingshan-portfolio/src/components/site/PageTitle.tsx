export function PageTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="border-b border-line bg-white">
      <div className="container-page py-10 sm:py-14">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {lead && <p className="mt-3 text-lg text-muted">{lead}</p>}
      </div>
    </header>
  );
}
