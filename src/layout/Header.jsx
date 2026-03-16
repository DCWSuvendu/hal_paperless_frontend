import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "@/store/AuthSlice";
import { logoutApi } from "@/service/AuthService";
import { Bell, Menu, LogOut, User, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function Header({ collapsed, setCollapsed, setSheetOpen }) {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutApi();
    } catch (_) {}
    dispatch(logout());
    navigate("/");
  };

  return (
    <header
      className="flex items-center justify-between px-4 py-3 border-b"
      style={{
        background: "hsl(var(--background))",
        borderColor: "hsl(var(--border))",
        minHeight: "56px",
      }}
    >
      {/* Left: hamburger */}
      <button
        className="p-2 rounded-lg hover:bg-muted transition-colors"
        onClick={() => setCollapsed && setCollapsed((c) => !c)}
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <button
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications placeholder */}
        <button className="p-2 rounded-lg hover:bg-muted transition-colors relative" aria-label="Notifications">
          <Bell size={18} />
        </button>

        {/* User info */}
        {user && (
          <div className="flex items-center gap-2 pl-2 border-l" style={{ borderColor: "hsl(var(--border))" }}>
            <div className="text-right hidden sm:block">
              <div className="text-sm font-medium leading-tight">{user.name}</div>
              <div className="text-xs text-muted-foreground">{user.pb_number || user.role?.replace(/_/g, " ")}</div>
            </div>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold"
              style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
            >
              {user.name?.[0]?.toUpperCase()}
            </div>
          </div>
        )}

        {/* Logout */}
        <button
          className="p-2 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors"
          onClick={handleLogout}
          disabled={loggingOut}
          aria-label="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
