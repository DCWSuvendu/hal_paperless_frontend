import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { PurchaseFileService } from "@/service/ApiService";
import {
  FolderOpen,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

const STATUS_COLOR = {
  DRAFT: "bg-yellow-100 text-yellow-800",
  SUBMITTED: "bg-blue-100 text-blue-800",
  UNDER_FINANCE_REVIEW: "bg-purple-100 text-purple-800",
  UNDER_TEC_REVIEW: "bg-indigo-100 text-indigo-800",
  ARCHIVED: "bg-green-100 text-green-800",
  RETURNED: "bg-red-100 text-red-800",
};

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div
      className="rounded-xl p-5 flex items-center gap-4 border shadow-sm hover:shadow-md transition-shadow"
      style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
    >
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={22} />
      </div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useSelector((s) => s.user);
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PurchaseFileService.list()
      .then((res) => setFiles(res.data.results || res.data.data || res.data || []))
      .catch(() => setFiles([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: files.length,
    draft: files.filter((f) => f.status === "DRAFT").length,
    inProgress: files.filter(
      (f) =>
        f.status !== "DRAFT" &&
        f.status !== "ARCHIVED" &&
        f.status !== "CLOSED"
    ).length,
    archived: files.filter((f) => f.status === "ARCHIVED").length,
  };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">
          Welcome, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {user?.role?.replace(/_/g, " ")} · {user?.department} · {user?.pb_number}
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={FolderOpen}
          label="Total Files"
          value={stats.total}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={Clock}
          label="Drafts"
          value={stats.draft}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          icon={TrendingUp}
          label="In Progress"
          value={stats.inProgress}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          icon={CheckCircle2}
          label="Archived"
          value={stats.archived}
          color="bg-green-50 text-green-600"
        />
      </div>

      {/* Recent files */}
      <div
        className="rounded-xl border shadow-sm"
        style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}
      >
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <h2 className="font-semibold text-sm">Recent Purchase Files</h2>
          <button
            className="text-xs text-primary hover:underline"
            onClick={() => navigate("/purchase-files")}
          >
            View all →
          </button>
        </div>
        {loading ? (
          <div className="p-8 text-center text-muted-foreground text-sm">
            Loading…
          </div>
        ) : files.length === 0 ? (
          <div className="p-8 text-center">
            <AlertCircle size={36} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-muted-foreground text-sm">
              No purchase files yet.{" "}
              <button
                className="text-primary hover:underline"
                onClick={() => navigate("/purchase-files/new")}
              >
                Create one
              </button>
            </p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: "hsl(var(--border))" }}>
            {files.slice(0, 8).map((f) => (
              <div
                key={f.id}
                className="px-5 py-3 flex items-center justify-between hover:bg-muted/30 cursor-pointer transition-colors"
                onClick={() => navigate(`/purchase-files/${f.id}`)}
              >
                <div>
                  <div className="text-sm font-medium">{f.file_number}</div>
                  <div className="text-xs text-muted-foreground truncate max-w-xs">
                    {f.title}
                  </div>
                </div>
                <span
                  className={`status-badge text-xs ${
                    STATUS_COLOR[f.status] || "bg-gray-100 text-gray-700"
                  }`}
                >
                  {f.status?.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
