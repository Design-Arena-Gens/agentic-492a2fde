type Props = { title: string; description: string; href: string; color?: 'blue' | 'green' };

export default function CategoryCard({ title, description, href, color = 'blue' }: Props) {
  const bg = color === 'blue' ? 'bg-blue-50' : 'bg-emerald-50';
  const text = color === 'blue' ? 'text-primary' : 'text-secondary';
  return (
    <a href={href} className={`card p-5 ${bg}`} aria-label={`${title} category`}>
      <h3 className={`text-lg font-semibold ${text}`}>{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </a>
  );
}
