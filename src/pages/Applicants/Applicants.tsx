import { useEffect, useState } from "react";
import DashboardLayout from "../../Components/layout/DashboardLayout";
import { getApplicants } from "../../services/applicants";
import { useNavigate } from "react-router-dom";

export default function Applicants() {
  const [applicants, setApplicants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const navigate = useNavigate();

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const data = await getApplicants();
      console.log("Response:", data);
      setApplicants(data.data);
    } catch (error) {
  console.error(error);
  setError("Failed to load applicants. Please try again.");
     }
 
    finally {
      setLoading(false);
    }
  };

  const filteredApplicants = applicants.filter((app: any) => {
    const matchesStatus =
      statusFilter === "all" || app.status === statusFilter;

    const matchesSearch =
      app.fullName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      app.email
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });
  const sortedApplicants = [...filteredApplicants].sort(
  (a: any, b: any) => {
    if (sortOrder === "asc") {
      return a.fullName.localeCompare(b.fullName);
    }

    return b.fullName.localeCompare(a.fullName);
  }
);
  const totalPages = Math.ceil(
    filteredApplicants.length / itemsPerPage
  );

  const paginatedApplicants = sortedApplicants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <DashboardLayout>
      <h1 className="text-2xl md:text-3xl font-bold mb-4">Applicants</h1>

      <input
        type="text"
        placeholder="Search Applicants..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        className="w-full mb-3 p-2.5 border rounded-lg text-sm"
      />

      <div className="flex gap-3 mb-6 flex-wrap">
        {[
          "all",
          "pending",
          "accepted",
          "rejected",
        ].map((status) => (
          <button
            key={status}
            onClick={() => {
              setStatusFilter(status);
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 text-sm rounded-lg capitalize border transition ${
              statusFilter === status
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-100"
            }`}
          >
            {status}
          </button>
        ))}

        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setCurrentPage(1);
          }}
          className="px-3 py-1.5 rounded-lg border text-sm"
        >
          <option value="asc">Name A-Z</option>
          <option value="desc">Name Z-A</option>
        </select>
      </div>

      {loading ? (
        <p>Loading applicants...</p>
      ) : error ? (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg">{error}</div>
      ) : filteredApplicants.length === 0 ? (
        <p className="text-slate-500">No applicants found.</p>
      ) : (
        <>
          <div className="hidden md:block bg-white rounded-xl shadow border overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="text-left p-2 md:p-4">Name</th>
                  <th className="hidden md:table-cell text-left p-4">Email</th>
                  <th className="text-left p-2 md:p-4">Track</th>
                  <th className="text-left p-2 md:p-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {paginatedApplicants.map((app: any) => (
                  <tr
                    key={app.id}
                    onClick={() => navigate(`/applicants/${app.id}`)}
                    className="border-t hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="p-2 md:p-4">{app.fullName}</td>
                    <td className="hidden md:table-cell p-4">{app.email}</td>
                    <td className="p-2 md:p-4">{app.track}</td>
                    <td className="p-2 md:p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm capitalize ${
                          app.status === "accepted"
                            ? "bg-green-600"
                            : app.status === "rejected"
                              ? "bg-red-600"
                              : "bg-yellow-500"
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4">
            {paginatedApplicants.map((app: any) => (
              <div
                key={app.id}
                onClick={() => navigate(`/applicants/${app.id}`)}
                className="bg-white rounded-xl shadow border p-4 cursor-pointer"
              >
                <h2 className="font-bold text-lg">{app.fullName}</h2>
                <p className="text-sm text-slate-500">{app.email}</p>
                <p className="mt-2">
                  <strong>Track:</strong> {app.track}
                </p>
                <span
                  className={`inline-block mt-3 px-3 py-1 rounded-full text-white text-sm capitalize ${
                    app.status === "accepted"
                      ? "bg-green-600"
                      : app.status === "rejected"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                  }`}
                >
                  {app.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-4 py-2 rounded-lg border disabled:opacity-50"
            >
              Previous
            </button>

            <span className="text-sm">
              Page {currentPage} of {totalPages || 1}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-4 py-2 rounded-lg border disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}