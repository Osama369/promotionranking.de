
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ContactAuthorForm from "../components/ContactAuthorForm";

const TestimonialDetailsPage = () => {
  const { id } = useParams();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}api/Testimonials/${id}`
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
    return new Date(dateString).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (loading) return <p className="text-center py-8">Loading...</p>;
  if (!review) return <p className="text-center py-8">Testimonial not found.</p>;

  // Normalize data to match EvaluationPage structure
  const raw = {
    slide1: review.universityDetails || {},
    slide2: review.projectDetails || {},
    slide3: review.evaluation || {},
    slide4: review.feedback || {},
    projectStatus: review.status || "-",
    createdAt: review.createdAt,
  };

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="my-10 max-w-7xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">Testimonial Details</h2>

        {/* Slide 1 */}
        <Section
          title="1. Dissertation project"
          data={[
            { label: "Country", value: raw.slide1?.selectedCountry },
            { label: "City", value: raw.slide1?.selectedCity || "-" },
            { label: "University", value: raw.slide1?.selectedUniversity },
            { label: "Department", value: raw.slide1?.department || "-" },
            { label: "Specialization", value: raw.slide1?.speciality },
            {
              label: "Working group / Chair",
              value: raw.slide1?.workingGroup || "-",
            },
          ]}
        />

        {/* Slide 2 */}
        <Section
          title="2. Details"
          data={[
            { label: "Title", value: raw.slide2?.dissertationTitle },
            { label: "Status", value: raw.slide2?.status || "-" },
            {
              label: "Start Date",
              value:
                raw.slide2?.timeframe?.startDate
                  ? formatDate(raw.slide2.timeframe.startDate)
                  : "-",
            },
            {
              label: "End Date",
              value:
                raw.slide2?.timeframe?.endDate
                  ? formatDate(raw.slide2.timeframe.endDate)
                  : "-",
            },
            {
              label: "Research method",
              value:
                raw.slide2?.researchMethodology === "other"
                  ? `other${raw.slide2?.MethodOtherSpecify ? ` (${raw.slide2.MethodOtherSpecify})` : ""}`
                  : raw.slide2?.researchMethodology,
            },
            {
              label: "Form",
              value:
                raw.slide2?.dissertationFormat === "other"
                  ? `other${raw.slide2?.formOtherSpecify ? ` (${raw.slide2.formOtherSpecify})` : ""}`
                  : raw.slide2?.dissertationFormat,
            },
            {
              label: "Publications",
              value: raw.slide2?.researchPublication || "No",
            },
            { label: "Doctoral contract", value: raw.slide2?.contract || "No" },
            {
              label: "Remuneration",
              value:
                raw.slide2?.remuneration === "yes"
                  ? `${raw.slide2?.remuneration} (${raw.slide2?.remunerationAmount || "Amount not specified"})`
                  : raw.slide2?.remuneration || "No",
            },
            { label: "Work mode", value: raw.slide2?.workMode || "No" },
            {
              label: "Compulsory free semesters",
              value: raw.slide2?.freeSemesters || "No",
            },
          ]}
        />

        {/* Slide 3 */}
        <Section
          title="3. Ratings"
          data={[
            {
              label: "Communication / Availability",
              value: raw.slide3?.communication || "-",
            },
            {
              label: "Working group / team",
              value: raw.slide3?.workingGroup || "-",
            },
            {
              label: "Structure / Planning / Implementation",
              value: raw.slide3?.structurePlanning || "-",
            },
            { label: "Scope of work", value: raw.slide3?.scopeOfWork || "-" },
            { label: "Overall grade", value: raw.slide3?.overallGrade || "-" },
          ]}
        />

        {/* Slide 4 Comments */}
        <div className="mt-10 mb-8 bg-white shadow-lg rounded-lg p-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            4. Comments
          </h3>
          <Comment title="Care" value={raw.slide4?.care} />
          <Comment title="Research topic" value={raw.slide4?.researchTopic} />
          <Comment title="Working group / Chair" value={raw.slide4?.workingGroup} />
        </div>

        {/* User info if anonymousContact checked */}
        {raw.slide4?.anonymousContact && raw.slide4?.email && (
          <div className="mt-10">
            <ContactAuthorForm authorEmail={raw.slide4.email} />
          </div>
        )}

        <div className="text-sm text-gray-500 text-center mt-6">
          Written on: {formatDate(raw.createdAt)}
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, data }) => (
  <div className="mb-8 bg-white shadow-lg rounded-lg p-10">
    <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
    <table className="w-full border-collapse">
      <tbody>
        {data.map(({ label, value }) => (
          <tr key={label} className="border-b border-gray-200">
            <td className="py-2 px-4 font-medium text-gray-600 w-1/3">{label}</td>
            <td className="py-2 px-4 text-gray-700">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Comment = ({ title, value }) => (
  <div className="mb-4">
    <h4 className="font-semibold text-gray-700 mb-1">{title}</h4>
    <p className="text-gray-600">{value || "No comments"}</p>
  </div>
);

export default TestimonialDetailsPage;
