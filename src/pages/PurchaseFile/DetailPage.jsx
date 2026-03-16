import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PurchaseFileService, DocumentService } from "@/service/ApiService";
import { ArrowLeft, Upload, FileText, Clock } from "lucide-react";

const STATUS_COLOR = {
  DRAFT: "bg-yellow-100 text-yellow-800",
  SUBMITTED: "bg-blue-100 text-blue-800",
  ARCHIVED: "bg-green-100 text-green-800",
  RETURNED: "bg-red-100 text-red-800",
};

export default function PurchaseFileDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      PurchaseFileService.get(id),
      DocumentService.list({ purchase_file: id }),
    ])
      .then(([fileRes, docRes]) => {
        setFile(fileRes.data.data || fileRes.data);
        setDocs(docRes.data.results || docRes.data.data || docRes.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-10 text-center text-muted-foreground">Loading…</div>;
  if (!file) return <div className="p-10 text-center text-muted-foreground">Purchase file not found.</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="page-title font-mono">{file.file_number}</h1>
          <p className="text-muted-foreground text-sm">{file.title}</p>
        </div>
        <span className={`ml-auto status-badge ${STATUS_COLOR[file.status] || "bg-gray-100 text-gray-700"}`}>
          {file.status?.replace(/_/g, " ")}
        </span>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Current Stage", value: file.current_stage || "Not started" },
          { label: "Department", value: file.originating_department },
          { label: "Category", value: file.item_category || "—" },
          { label: "Created", value: file.created_at ? new Date(file.created_at).toLocaleDateString("en-IN") : "—" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border p-4" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
            <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
            <div className="font-semibold text-sm">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Workflow Timeline */}
      <div className="rounded-xl border shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        <div className="px-5 py-4 border-b flex items-center gap-2" style={{ borderColor: "hsl(var(--border))" }}>
          <Clock size={16} className="text-muted-foreground" />
          <span className="font-semibold text-sm">Workflow Timeline</span>
        </div>
        <div className="p-5 text-sm text-muted-foreground">
          Stage-wise workflow timeline is available in the Workflow section. Current stage: <strong>{file.current_stage || "MPR"}</strong>
        </div>
      </div>

      {/* Documents */}
      <div className="rounded-xl border shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "hsl(var(--border))" }}>
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-muted-foreground" />
            <span className="font-semibold text-sm">Documents ({docs.length})</span>
          </div>
          <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg hover:opacity-90" style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}>
            <Upload size={12} /> Upload
          </button>
        </div>
        {docs.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground text-sm">No documents uploaded yet.</div>
        ) : (
          <div className="divide-y" style={{ borderColor: "hsl(var(--border))" }}>
            {docs.map((d) => (
              <div key={d.id} className="px-5 py-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{d.title}</div>
                  <div className="text-xs text-muted-foreground">{d.document_type} · v{d.version_no} · {d.stage_code}</div>
                </div>
                {d.file_path && (
                  <a href={d.file_path} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
                    Download →
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
