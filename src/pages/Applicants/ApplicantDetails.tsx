import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../Components/layout/DashboardLayout";
import { getApplicant, updateApplicantStatus } from "../../services/applicant";

export default function ApplicantDetails() {
  const { id } = useParams();
  const [applicant, setApplicant] = useState<any>(null);

  useEffect(() => {
    if (id) {
      loadApplicant();
    }
  }, [id]);

  const loadApplicant = async () => {
    try {
      const data = await getApplicant(id!);
      setApplicant(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatusUpdate = async (newStatus: string) => {
  if (!applicant) return;

  console.log("Updating status to:", newStatus);

  try {
    const response = await updateApplicantStatus(
      applicant.id,
      newStatus
    );

    console.log("API Response:", response);

    setApplicant({
      ...applicant,
      status: newStatus,
    });
  } catch (error) {
    console.error("Update error:", error);
  }
};

  if (!applicant) {
    return (
      <DashboardLayout>
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        {applicant.fullName}
      </h1>

      <div className="bg-white rounded-2xl shadow p-4 md:p-8 space-y-4">
        <p><strong>Email:</strong> {applicant.email}</p>
        <p><strong>Phone:</strong> {applicant.phoneNumber}</p>
        <p><strong>Country:</strong> {applicant.country}</p>
        <p><strong>Track:</strong> {applicant.track}</p>
        <p><strong>Experience:</strong> {applicant.experienceLevel}</p>
        <div>
          <strong>Status:</strong>{" "}
          <span
            className={`px-3 py-1 rounded-full text-white ${
              applicant.status === "accepted"
                ? "bg-green-600"
                : applicant.status === "rejected"
                ? "bg-red-600"
                : "bg-yellow-500"
            }`}
          >
            {applicant.status}
          </span>
        </div>

       <p className="break-all">
  <strong>Portfolio:</strong> {applicant.portfolioUrl}
</p>

<p className="break-all">
  <strong>GitHub:</strong> {applicant.githubUrl}
</p>

<p className="break-all">
  <strong>LinkedIn:</strong> {applicant.linkedInUrl}
</p>

        <div>
          <strong>Skills:</strong>
          <ul className="list-disc ml-6 mt-2">
            {applicant.skills?.map((skill: string) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>

        <div>
          <strong>Motivation:</strong>
          <p className="mt-2">{applicant.motivation}</p>
        </div>

        <div>
          <strong>Notes:</strong>
          <p className="mt-2">{applicant.notes || "No notes yet."}</p>
        </div>

       <div className="flex gap-4 pt-6">
  <button
    onClick={() => handleStatusUpdate("pending")}
    className="bg-yellow-500 text-white px-6 py-2 rounded-lg"
  >
    Pending
  </button>

  <button
    onClick={() => handleStatusUpdate("accepted")}
    className="bg-green-600 text-white px-6 py-2 rounded-lg"
  >
    Accept
  </button>

  <button
    onClick={() => {
  const confirmed = window.confirm(
    "Are you sure you want to reject this applicant?"
  );

  if (confirmed) {
    handleStatusUpdate("rejected");
  }
}}
    className="bg-red-600 text-white px-6 py-2 rounded-lg"
  >
    Reject
  </button>
</div>
      </div>
    </DashboardLayout>
  );
}