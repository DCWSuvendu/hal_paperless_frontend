import { useEffect, useState } from "react";
import { AuditService } from "@/service/ApiService";
import { ClipboardList } from "lucide-react";

export default function AuditLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AuditService.logs()
      .then((res) => setLogs(res.data.data || []))
      .catch(() => setLogs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <ClipboardList size={22} className="text-muted-foreground" />
        <h1 className="page-title">Audit Log</h1>
      </div>
      <div className="rounded-xl border overflow-hidden shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        {loading ? (
          <div className="p-10 text-center text-muted-foreground text-sm">Loading audit log…</div>
        ) : logs.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground text-sm">No audit events recorded yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b" style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--muted))" }}>
              <tr>
                {["Actor", "Entity", "Action", "Date/Time"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "hsl(var(--border))" }}>
              {logs.map((l) => (
                <tr key={l.id} className="hover:bg-muted/30">
                  <td className="px-4 py-2.5">{l.actor_name || "System"}</td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">{l.entity_type} / {l.entity_id}</td>
                  <td className="px-4 py-2.5">
                    <span className="status-badge text-xs bg-purple-100 text-purple-700">{l.action}</span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">
                    {l.created_at ? new Date(l.created_at).toLocaleString("en-IN") : "—"}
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
