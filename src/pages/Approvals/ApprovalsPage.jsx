import { useEffect, useState } from "react";
import { ApprovalService } from "@/service/ApiService";
import { CheckCircle2, XCircle } from "lucide-react";

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ApprovalService.list()
      .then((res) => {
        const data = res.data?.results || res.data?.data || res.data;
        setApprovals(Array.isArray(data) ? data : []);
      })
      .catch(() => setApprovals([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <h1 className="page-title">Approvals</h1>

      <div className="rounded-xl border overflow-hidden shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>

        {loading ? (
          <div className="p-10 text-center text-muted-foreground text-sm">
            Loading approvals…
          </div>

        ) : approvals.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground text-sm">
            No approval events yet.
          </div>

        ) : (
          <table className="w-full text-sm">
            <thead className="border-b" style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--muted))" }}>
              <tr>
                {["Signer", "PB No.", "Stage", "Action", "Status", "Date", "QR Verify"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y" style={{ borderColor: "hsl(var(--border))" }}>
              {approvals.map((a) => (
                <tr key={a.id} className="hover:bg-muted/30">

                  <td className="px-4 py-3">{a.signer_name_snapshot}</td>

                  <td className="px-4 py-3 font-mono text-xs">
                    {a.signer_pb_number_snapshot}
                  </td>

                  <td className="px-4 py-3 text-muted-foreground">
                    {a.stage_code}
                  </td>

                  <td className="px-4 py-3 capitalize">
                    {a.action_type}
                  </td>

                  <td className="px-4 py-3">
                    {a.approval_status === "valid" ? (
                      <span className="flex items-center gap-1 text-green-600 text-xs">
                        <CheckCircle2 size={12} /> Valid
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-red-500 text-xs">
                        <XCircle size={12} /> {a.approval_status}
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {a.approved_at
                      ? new Date(a.approved_at).toLocaleDateString("en-IN")
                      : "—"}
                  </td>

                  <td className="px-4 py-3">
                    <a
                      href={`/verify/${a.verification_token}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline"
                    >
                      Verify →
                    </a>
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