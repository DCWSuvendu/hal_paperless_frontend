import { useNavigate } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function UnAuthorizedPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "hsl(var(--background))" }}>
      <div className="text-center">
        <ShieldAlert size={64} className="mx-auto text-red-500 mb-4" />
        <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
        <p className="text-muted-foreground mb-6">You do not have permission to access this page.</p>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mx-auto px-5 py-2.5 rounded-lg text-sm font-medium border hover:bg-muted transition-colors"
        >
          <ArrowLeft size={16} /> Go Back
        </button>
      </div>
    </div>
  );
}
