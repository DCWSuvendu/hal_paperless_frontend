import axiosInstance from "./AxiosInstance";

export const PurchaseFileService = {
  list: (params = {}) =>
    axiosInstance.get("api/purchase-files/", { params }),

  get: (id) => axiosInstance.get(`api/purchase-files/${id}/`),

  create: (data) => axiosInstance.post("api/purchase-files/", data),

  update: (id, data) => axiosInstance.patch(`api/purchase-files/${id}/`, data),

  delete: (id) => axiosInstance.delete(`api/purchase-files/${id}/`),
};

export const DocumentService = {
  list: (params = {}) =>
    axiosInstance.get("api/documents/", { params }),

  upload: (formData) =>
    axiosInstance.post("api/documents/", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

export const WorkflowService = {
  stageList: () => axiosInstance.get("api/workflow/stages/"),
  actionList: (params = {}) =>
    axiosInstance.get("api/workflow/actions/", { params }),
  doAction: (data) => axiosInstance.post("api/workflow/actions/", data),
};

export const ApprovalService = {
  list: (params = {}) => axiosInstance.get("api/approvals/", { params }),
  verify: (token) => axiosInstance.get(`api/approvals/verify/${token}/`),
};

export const SearchService = {
  search: (params = {}) => axiosInstance.get("api/search/", { params }),
};

export const AuditService = {
  logs: (params = {}) => axiosInstance.get("api/audit/logs/", { params }),
};

export const UserService = {
  list: (params = {}) => axiosInstance.get("api/users/", { params }),
  create: (data) => axiosInstance.post("api/users/", data),
  update: (id, data) => axiosInstance.patch(`api/users/${id}/`, data),
  delete: (id) => axiosInstance.delete(`api/users/${id}/`),
  profile: () => axiosInstance.get("api/auth/profile/"),
  updateProfile: (data) => axiosInstance.patch("api/auth/profile/", data),
};
