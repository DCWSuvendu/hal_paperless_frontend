import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PurchaseFileService } from "@/service/ApiService";
import { Plus, Search, FolderOpen } from "lucide-react";

const STATUS_COLOR = {
  DRAFT: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  SUBMITTED: "bg-blue-100 text-blue-800",
  UNDER_FINANCE_REVIEW: "bg-purple-100 text-purple-800",
  ARCHIVED: "bg-green-100 text-green-800",
  RETURNED: "bg-red-100 text-red-800",
  CLOSED: "bg-gray-100 text-gray-600",
};

export default function PurchaseFileList() {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    PurchaseFileService.list()
      .then((res) => setFiles(res.data.results || res.data.data || res.data || []))
      .catch(() => setFiles([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = files.filter(
    (f) =>
      !search ||
      f.file_number.toLowerCase().includes(search.toLowerCase()) ||
      f.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="page-title">Purchase Files</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
          style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
          onClick={() => navigate("/purchase-files/new")}
        >
          <Plus size={16} /> New File
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search files…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg border text-sm outline-none focus:ring-2"
          style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--background))" }}
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border overflow-hidden shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        {loading ? (
          <div className="p-10 text-center text-muted-foreground text-sm">Loading purchase files…</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <FolderOpen size={40} className="mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground text-sm">No purchase files found.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b" style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--muted))" }}>
              <tr>
                {["File No.", "Title", "Stage", "Status", "Created", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "hsl(var(--border))" }}>
              {filtered.map((f) => (
                <tr
                  key={f.id}
                  className="hover:bg-muted/30 cursor-pointer transition-colors"
                  onClick={() => navigate(`/purchase-files/${f.id}`)}
                >
                  <td className="px-4 py-3 font-mono font-medium text-primary">{f.file_number}</td>
                  <td className="px-4 py-3 max-w-xs truncate">{f.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">{f.current_stage || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`status-badge text-xs ${STATUS_COLOR[f.status] || "bg-gray-100 text-gray-700"}`}>
                      {f.status?.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {f.created_at ? new Date(f.created_at).toLocaleDateString("en-IN") : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-xs text-primary hover:underline" onClick={(e) => { e.stopPropagation(); navigate(`/purchase-files/${f.id}`); }}>
                      View →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
