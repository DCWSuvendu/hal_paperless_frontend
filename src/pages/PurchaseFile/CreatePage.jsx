import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PurchaseFileService } from "@/service/ApiService";
import { toast } from "react-toastify";
import { ArrowLeft, Loader2 } from "lucide-react";

const DEPARTMENTS = ["USER", "FIN", "PUR", "TEC", "DPC", "CFA", "STORE"];
const CATEGORIES = ["Equipment", "Stores", "Services", "Works", "IT", "Other"];

export default function PurchaseFileCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    file_number: "",
    title: "",
    item_category: "",
    originating_department: "USER",
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.file_number || !form.title) {
      toast.error("File number and title are required.");
      return;
    }
    setSaving(true);
    try {
      const res = await PurchaseFileService.create(form);
      toast.success("Purchase file created.");
      navigate(`/purchase-files/${res.data.data?.id || res.data.id}`);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create file.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-lg hover:bg-muted transition-colors">
          <ArrowLeft size={18} />
        </button>
        <h1 className="page-title">Create Purchase File</h1>
      </div>

      <div className="rounded-xl border p-6 shadow-sm space-y-4" style={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))" }}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* File Number */}
          <div>
            <label className="block text-sm font-medium mb-1">File Number *</label>
            <input
              type="text"
              name="file_number"
              value={form.file_number}
              onChange={handleChange}
              placeholder="e.g. PUR/2025-26/001"
              className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2"
              style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--background))" }}
            />
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1">Title / Description *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Brief description of the procurement item"
              className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2"
              style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--background))" }}
            />
          </div>

          {/* Item Category & Department */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Item Category</label>
              <select
                name="item_category"
                value={form.item_category}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border text-sm outline-none"
                style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--background))" }}
              >
                <option value="">Select…</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Originating Dept.</label>
              <select
                name="originating_department"
                value={form.originating_department}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border text-sm outline-none"
                style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--background))" }}
              >
                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 rounded-lg border text-sm hover:bg-muted transition-colors">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-60"
              style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {saving ? "Creating…" : "Create File"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
