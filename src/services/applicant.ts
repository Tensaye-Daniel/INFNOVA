import api from "./api";

export const getApplicant = async (id: string) => {
  const response = await api.get(`/applicants/${id}`);
  return response.data;
};
export const updateApplicantStatus = async (
  id: string,
  status: string
) => {
  const response = await api.patch(`/applicants/${id}/status`, {
    status,
  });

  return response.data;
};