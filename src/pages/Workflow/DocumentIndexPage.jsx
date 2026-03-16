export default function DocumentIndexPage() {
  return (
    <div className="space-y-4">
      <h1 className="page-title">Document Index</h1>
      <div className="rounded-xl border p-8 text-center text-muted-foreground" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        Stage-wise document index. Select a Purchase File to browse documents by stage, type, and upload date.
      </div>
    </div>
  );
}
