import { useEffect, useState } from "react";
import DashboardLayout from "../../Components/layout/DashboardLayout";
import { getApplicants } from "../../services/applicants";
import { useNavigate } from "react-router-dom";

export default function Applicants() {
  const [applicants, setApplicants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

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
    } finally {
      setLoading(false);
    }
  };

 const filteredApplicants = applicants.filter((app: any) => {
  const matchesStatus =
    statusFilter === "all" || app.status === statusFilter;

  const matchesSearch =
    app.fullName.toLowerCase().includes(search.toLowerCase()) ||
    app.email.toLowerCase().includes(search.toLowerCase());

  return matchesStatus && matchesSearch;
});
  return (
    <DashboardLayout>
      <h1 className="text-2xl md:text-3xl font-bold mb-4">
        Applicants
      </h1>
       <input
  type="text"
  placeholder="Search Applicants ..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="w-full mb-3 p-2.5 border rounded-lg text-sm"
/>
      <div className="flex gap-3 mb-6">
        {["all", "pending", "accepted", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className="px-3 py-1.5 text-sm rounded-lg capitalize border transition hover:bg-slate-100"
          >
            {status}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading applicants...</p>
      ) : (
        <div className="bg-white rounded-xl shadow border overflow-x-auto">
  <table className="w-full min-w-[7px]">
            <thead className="bg-slate-100">
              <tr>
                <th className="text-left p-2 md:p-4">Name</th>
                <th className="hidden md:table-cell text-left p-4">
  Email
</th>
                <th className="text-left p-2 md:p-4">Track</th>
                <th className="text-left p-2 md:p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplicants.map((app: any) => (
                <tr
                  key={app.id}
                  onClick={() => navigate(`/applicants/${app.id}`)}
                  className="border-t hover:bg-slate-50 cursor-pointer"
                >
                  <td className="p-2 md:p-4">{app.fullName}</td>
                  <td className="hidden md:table-cell p-4">
  {app.email}
</td>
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
      )}
    </DashboardLayout>
  );
}