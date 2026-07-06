type ProjectCardProps = {
  title: string;
  description: string;
  stack: string[];
  href: string;
};

export function ProjectCard({
  title,
  description,
  stack,
  href,
}: ProjectCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-full flex-col gap-5">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
          <p className="mt-3 leading-7 text-slate-600">{description}</p>
        </div>

        <div className="mt-auto flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>

        <a
          className="inline-flex w-fit font-semibold text-slate-950 underline-offset-4 hover:underline"
          href={href}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          target={href.startsWith("http") ? "_blank" : undefined}
        >
          View project
        </a>
      </div>
    </article>
  );
}
