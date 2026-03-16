import { useEffect, useState } from "react";
import { UserService } from "@/service/ApiService";
import { Users, Edit } from "lucide-react";

const ROLE_LABELS = {
  super_admin: "Super Admin",
  records_admin: "Records Admin",
  user_dept_maker: "User Dept Maker",
  user_dept_approver: "User Dept Approver",
  finance_reviewer: "Finance Reviewer",
  finance_approver: "Finance Approver",
  purchase_officer: "Purchase Officer",
  purchase_approver: "Purchase Approver",
  tec_member: "TEC Member",
  tec_chair: "TEC Chair",
  dpc_member: "DPC Member",
  dpc_chair: "DPC Chair",
  cfa_approver: "CFA Approver",
  viewer: "Viewer / Auditor",
};

export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    UserService.list()
      .then((res) => setUsers(res.data.results || res.data.data || res.data || []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="page-title">User Management</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users size={16} />
          {users.length} users
        </div>
      </div>

      <div className="rounded-xl border overflow-hidden shadow-sm" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        {loading ? (
          <div className="p-10 text-center text-muted-foreground text-sm">Loading users…</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b" style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--muted))" }}>
              <tr>
                {["Name", "PB No.", "Email", "Department", "Role", "Active", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "hsl(var(--border))" }}>
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3 font-mono text-xs">{u.pb_number || "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{u.email}</td>
                  <td className="px-4 py-3">{u.department || "—"}</td>
                  <td className="px-4 py-3">
                    <span className="status-badge text-xs bg-blue-50 text-blue-700">{ROLE_LABELS[u.role] || u.role}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`status-badge text-xs ${u.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {u.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                      <Edit size={14} />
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
