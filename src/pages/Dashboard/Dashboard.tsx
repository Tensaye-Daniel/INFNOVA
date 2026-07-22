import { useEffect, useState } from "react";
import DashboardLayout from "../../Components/layout/DashboardLayout";
import StatsCard from "../../Components/dashboard/StatsCard";
import { getApplicants } from "../../services/applicants";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Clock3,
  XCircle,
  BadgeCheck,
} from "lucide-react";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
   const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0,
  });
    
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getApplicants();
      const applicants = response.data;

      setStats({
        total: applicants.length,

        pending: applicants.filter(
          (app: any) => app.status === "pending"
        ).length,

        accepted: applicants.filter(
          (app: any) => app.status === "accepted"
        ).length,

        rejected: applicants.filter(
          (app: any) => app.status === "rejected"
        ).length,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold">
        Welcome back, {user.fullName} 👋
      </h1>

      <p className="text-slate-500 mt-2 mb-8">
        Here's an overview of the internship applications.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatsCard
          title="Total Applicants"
          value={stats.total}
          icon={Users}
          color="bg-blue-600"
          onClick={() => navigate("/applicants")}
        />

        <StatsCard
  title="Pending"
  value={stats.pending}
  icon={Clock3}
  color="bg-yellow-500"
  onClick={() => navigate("/applicants?status=pending")}
/>

        <StatsCard
          title="Accepted"
          value={stats.accepted}
          icon={BadgeCheck}
          color="bg-green-600"
          onClick={() => navigate("/applicants?status=accepted")}
        />

        <StatsCard
          title="Rejected"
          value={stats.rejected}
          icon={XCircle}
          color="bg-red-600"
          onClick={() => navigate("/applicants?status=rejected")}
        />
      </div>
    </DashboardLayout>
  );
}