import api from "./api";

export const getApplicants = async (
  page = 1,
  limit = 10,
  search?: string,
  status?: string,
  sortOrder = "desc"
) => {
  const params: any = {
    page,
    limit,
    sortOrder,
  };

  if (search) params.search = search;
  if (status) params.status = status;

  const response = await api.get("/applicants", { params });

  return response.data;
};