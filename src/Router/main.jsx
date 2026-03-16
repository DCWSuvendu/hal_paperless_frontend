import { useSelector } from "react-redux";
import { Routes, Route, Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

import LoginPage from "@/auth/LoginPage";
import AppLayout from "@/layout/AppLayout";
import Dashboard from "@/pages/Dashboard/main";
import PurchaseFileList from "@/pages/PurchaseFile/ListPage";
import PurchaseFileCreate from "@/pages/PurchaseFile/CreatePage";
import PurchaseFileDetail from "@/pages/PurchaseFile/DetailPage";
import TimelinePage from "@/pages/Workflow/TimelinePage";
import DocumentIndexPage from "@/pages/Workflow/DocumentIndexPage";
import ApprovalsPage from "@/pages/Approvals/ApprovalsPage";
import QRVerifyPage from "@/pages/Approvals/QRVerifyPage";
import SearchPage from "@/pages/Archive/SearchPage";
import ArchiveDetailPage from "@/pages/Archive/ArchiveDetailPage";
import AuditLogPage from "@/pages/Audit/AuditLogPage";
import UserManagementPage from "@/pages/Admin/UserManagementPage";
import ErrorPage from "@/ErrorPage/main";
import UnAuthorizedPage from "@/UnAuthorizedPage/main";

function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loader } = useSelector((state) => state.user);

  if (loader) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return <Navigate to="/" replace />;

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

const ADMIN_ROLES = ["super_admin", "records_admin"];

export default function Router() {
  const { user, loader } = useSelector((state) => state.user);

  if (loader) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Routes>
      {/* Public */}
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />
      <Route path="/verify/:token" element={<QRVerifyPage />} />
      <Route path="/unauthorized" element={<UnAuthorizedPage />} />

      {/* Protected — inside AppLayout */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Routes>
                <Route path="dashboard" element={<Dashboard />} />

                {/* Purchase Files */}
                <Route path="purchase-files" element={<PurchaseFileList />} />
                <Route path="purchase-files/new" element={<PurchaseFileCreate />} />
                <Route path="purchase-files/:id" element={<PurchaseFileDetail />} />

                {/* Workflow */}
                <Route path="workflow/timeline" element={<TimelinePage />} />
                <Route path="workflow/documents" element={<DocumentIndexPage />} />

                {/* Approvals */}
                <Route path="approvals" element={<ApprovalsPage />} />

                {/* Archive */}
                <Route path="archive/search" element={<SearchPage />} />
                <Route path="archive" element={<ArchiveDetailPage />} />

                {/* Audit */}
                <Route
                  path="audit"
                  element={
                    <ProtectedRoute allowedRoles={ADMIN_ROLES}>
                      <AuditLogPage />
                    </ProtectedRoute>
                  }
                />

                {/* Admin */}
                <Route
                  path="admin/users"
                  element={
                    <ProtectedRoute allowedRoles={ADMIN_ROLES}>
                      <UserManagementPage />
                    </ProtectedRoute>
                  }
                />

                {/* Fallback */}
                <Route path="*" element={<ErrorPage />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
