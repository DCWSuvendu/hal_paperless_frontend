import { useState, useLayoutEffect } from "react";
import Header from "./Header";
import { AppSidebar } from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function AppLayout({ title, children }) {
  const [collapsed, setCollapsed] = useState(false);

  useLayoutEffect(() => {
    document.title = title ? `HAL Procurement — ${title}` : "HAL Paperless Purchase";
  });

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <AppSidebar collapsed={collapsed} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />
        <main className="flex-1 overflow-auto bg-muted/20">
          <div className="p-6 min-h-full">
            {children || <Outlet />}
          </div>
        </main>
        <footer className="text-center text-xs text-muted-foreground px-4 py-2 border-t">
          © {new Date().getFullYear()} HAL Paperless Purchase DBMS. For internal use only.
        </footer>
      </div>
    </div>
  );
}
