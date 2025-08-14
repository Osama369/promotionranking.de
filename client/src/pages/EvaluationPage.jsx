import { useLocation, useNavigate } from "react-router-dom";
import ContactAuthorForm from "../components/ContactAuthorForm";

export default function EvaluationPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { formData } = location.state || {};

  // Normalize data whether it's array or object
  let raw = null;
  if (Array.isArray(formData)) {
    // Array format: [universityDetails, projectDetails, evaluation, feedback]
    raw = {
      slide1: formData[0] || {},
      slide2: formData[1] || {},
      slide3: formData[2] || {},
      slide4: formData[3] || {},
      projectStatus: formData[4] || "-", // optional
    };
  } else if (formData && typeof formData === "object") {
    // Object format
    raw = {
      slide1: formData.slide1 || formData.universityDetails || {},
      slide2: formData.slide2 || formData.projectDetails || {},
      slide3: formData.slide3 || formData.evaluation || {},
      slide4: formData.slide4 || formData.feedback || {},
      projectStatus: formData.projectStatus || formData.status || "-",
    };
  }

  if (!raw)
    return (
      <p className="text-center mt-10 text-gray-600">
        No evaluation data available.
      </p>
    );

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="my-10 max-w-7xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-blue-700">Evaluation Overview</h2>
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:underline font-medium"
          >
            ← Back
          </button>
        </div>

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
                  ? new Date(raw.slide2.timeframe.startDate).toLocaleDateString()
                  : "-",
            },
            {
              label: "End Date",
              value:
                raw.slide2?.timeframe?.endDate
                  ? new Date(raw.slide2.timeframe.endDate).toLocaleDateString()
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
      </div>
    </div>
  );
}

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