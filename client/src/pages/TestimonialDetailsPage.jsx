import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const TestimonialDetailsPage = () => {
  const { id } = useParams();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}api/Testimonials/${id}` // keep your exact working URL
        );
        const data = await res.json();
        setReview(data);
      } catch (err) {
        console.error("Error fetching testimonial:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReview();
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) return <p className="text-center py-8">Loading...</p>;
  if (!review) return <p className="text-center py-8">Testimonial not found.</p>;

  const { universityDetails, projectDetails, evaluation, feedback, createdAt } =
    review;

  const Card = ({ title, children }) => (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 border-b pb-2">{title}</h2>
      <div className="space-y-2">{children}</div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Testimonial Details
      </h1>

      <Card title="1. University Details">
        <p><strong>Country:</strong> {universityDetails?.selectedCountry || "N/A"}</p>
        <p><strong>City:</strong> {universityDetails?.selectedCity || "N/A"}</p>
        <p><strong>University:</strong> {universityDetails?.selectedUniversity || "N/A"}</p>
        <p><strong>Department:</strong> {universityDetails?.department || "N/A"}</p>
        <p><strong>Specialization:</strong> {universityDetails?.speciality || "N/A"}</p>
        <p><strong>Working Group / Chair:</strong> {universityDetails?.workingGroup || "N/A"}</p>
      </Card>

      <Card title="2. Project Details">
        <p><strong>Title:</strong> {projectDetails?.dissertationTitle || "N/A"}</p>
        <p><strong>Status:</strong> {projectDetails?.status || "N/A"}</p>
        <p><strong>Start Date:</strong> {projectDetails?.timeframe?.startDate ? new Date(projectDetails.timeframe.startDate).toLocaleDateString() : "N/A"}</p>
        <p><strong>End Date:</strong> {projectDetails?.timeframe?.endDate ? new Date(projectDetails.timeframe.endDate).toLocaleDateString() : "N/A"}</p>
        <p><strong>Research Methodology:</strong> {projectDetails?.researchMethodology || "N/A"}</p>
        <p><strong>Form:</strong> {projectDetails?.dissertationFormat || "N/A"}</p>
      </Card>

      <Card title="3. Evaluation">
        <p><strong>Communication / Availability:</strong> {evaluation?.communication || "-"}</p>
        <p><strong>Working Group / Team:</strong> {evaluation?.workingGroup || "-"}</p>
        <p><strong>Overall Grade:</strong> {evaluation?.overallGrade || "-"}</p>
      </Card>

      <Card title="4. Feedback">
         <p><strong>Care:</strong> {feedback?.care || "No comments"}</p>
          <p><strong>Research Topic:</strong> {feedback?.researchTopic || "No comments"}</p>
          <p><strong>Working Group / Chair:</strong> {feedback?.workingGroup || "No comments"}</p>
      </Card>

      <div className="text-sm text-gray-500 text-center mt-6">
        Written on: {formatDate(createdAt)}
      </div>
    </div>
  );
};

export default TestimonialDetailsPage;
