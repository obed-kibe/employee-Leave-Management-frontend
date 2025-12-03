import api from "./axios";

export const applyLeave = (data: any) => api.post("/leave", data);
export const getLeaveHistory = () => api.get("/leave/history");
export const approveLeave = (id: number) => api.put(`/leave/${id}/approve`);
