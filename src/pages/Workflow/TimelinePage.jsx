export default function TimelinePage() {
  return (
    <div className="space-y-4">
      <h1 className="page-title">Stage Timeline</h1>
      <div className="rounded-xl border p-8 text-center text-muted-foreground" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        Select a Purchase File from the Purchase Files list to view its stage timeline and workflow history.
      </div>
    </div>
  );
}
