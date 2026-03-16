import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SearchService } from "@/service/ApiService";
import { Search, FolderOpen } from "lucide-react";

const STATUS_OPTIONS = [
  "", "DRAFT", "SUBMITTED", "UNDER_FINANCE_REVIEW", "UNDER_TEC_REVIEW",
  "UNDER_DPC_REVIEW", "PO_RELEASED", "ARCHIVED", "RETURNED", "CLOSED",
];

export default function SearchPage() {
  const navigate = useNavigate();
  const [params, setParams] = useState({ q: "", status: "", date_from: "", date_to: "" });
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await SearchService.search(params);
      setResults(res.data.data || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="page-title">Archive & Search</h1>

      {/* Filter form */}
      <div className="rounded-xl border p-5 shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        <form onSubmit={handleSearch} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="col-span-2 md:col-span-2">
            <label className="block text-xs font-medium text-muted-foreground mb-1">Search</label>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="File number, title…"
                value={params.q}
                onChange={(e) => setParams((p) => ({ ...p, q: e.target.value }))}
                className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm outline-none"
                style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--background))" }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Status</label>
            <select
              value={params.status}
              onChange={(e) => setParams((p) => ({ ...p, status: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg border text-sm outline-none"
              style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--background))" }}
            >
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s || "Any Status"}</option>)}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-60"
              style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
            >
              {loading ? "Searching…" : "Search"}
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      {searched && (
        <div className="rounded-xl border overflow-hidden shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
          {results.length === 0 ? (
            <div className="p-10 text-center text-muted-foreground text-sm">
              <FolderOpen size={36} className="mx-auto mb-3" />
              No results found.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b" style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--muted))" }}>
                <tr>
                  {["File No.", "Title", "Stage", "Status", ""].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "hsl(var(--border))" }}>
                {results.map((f) => (
                  <tr key={f.id} className="hover:bg-muted/30 cursor-pointer" onClick={() => navigate(`/purchase-files/${f.id}`)}>
                    <td className="px-4 py-3 font-mono text-primary">{f.file_number}</td>
                    <td className="px-4 py-3 truncate max-w-xs">{f.title}</td>
                    <td className="px-4 py-3 text-muted-foreground">{f.current_stage || "—"}</td>
                    <td className="px-4 py-3">
                      <span className="status-badge text-xs bg-blue-100 text-blue-800">{f.status?.replace(/_/g, " ")}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-primary hover:underline">View →</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
