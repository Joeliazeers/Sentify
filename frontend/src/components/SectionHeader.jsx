export default function SectionHeader({ title, sub }) {
  return (
    <div className="mb-5">
      <h2 className="text-2xl font-bold">{title}</h2>
      {sub && <p className="mt-1 max-w-prose text-muted-foreground">{sub}</p>}
    </div>
  )
}
