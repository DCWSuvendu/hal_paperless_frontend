import { useNavigate } from "react-router-dom";
import { AlertTriangle, Home } from "lucide-react";

export default function ErrorPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "hsl(var(--background))" }}>
      <div className="text-center">
        <AlertTriangle size={64} className="mx-auto text-yellow-500 mb-4" />
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <p className="text-muted-foreground mb-6">The page you are looking for does not exist.</p>
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 mx-auto px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90"
          style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
        >
          <Home size={16} /> Go to Dashboard
        </button>
      </div>
    </div>
  );
}
