export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
      {children}
    </h2>
  )
}
