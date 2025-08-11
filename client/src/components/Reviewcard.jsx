import { useNavigate } from "react-router-dom";

const ReviewCard = ({ review }) => {
  const nav = useNavigate();

  const { universityDetails, projectDetails, evaluation, feedback, createdAt } =
    review;

  // FIX: Pass object (not array) to match SlideContext structure
  const ViewData = {
    universityDetails,
    projectDetails,
    evaluation,
    feedback,
  };

  const onView = () => {
    nav("/Evaluation", { state: { formData: ViewData, Tag: "user" } });
  };

  // Format date for display (German format: dd.mm.yyyy with two digits)
  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "Unknown";

  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onView}
    >
      {/* Header with University + Country/City badges */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-800">
          {universityDetails.selectedUniversity}
        </h3>

        {/* Country and City badges */}
        <div className="flex gap-2">
          {universityDetails.selectedCity && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
              {universityDetails.selectedCity}
            </span>
          )}
          {universityDetails.selectedCountry && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
              {universityDetails.selectedCountry}
            </span>
          )}
        </div>
      </div>

      {/* Department and Specialization */}
      <div className="text-gray-700 mb-4">
        <p className="text-base">
          <strong>Department:</strong> {universityDetails.department || "N/A"}
        </p>
        <p className="text-base">
          <strong>Specialization:</strong> {universityDetails.speciality || "N/A"}
        </p>
      </div>

      {/* Details Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 px-4 font-medium text-gray-600">
                Country
              </th>
              <th className="text-left py-2 px-4 font-medium text-gray-600">
                Remuneration
              </th>
              <th className="text-left py-2 px-4 font-medium text-gray-600">
                Overall Grade
              </th>
              <th className="text-left py-2 px-4 font-medium text-gray-600">
                Written On
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {/* Country Column */}
              <td className="py-2 px-4 text-gray-700">
                {universityDetails.selectedCountry || "N/A"}
              </td>

              {/* Remuneration Column */}
              <td className="py-2 px-4 text-gray-700">
                {projectDetails.remuneration === "yes"
                  ? projectDetails.remunerationAmount
                    ? `${projectDetails.remunerationAmount}`
                    : "Amount not specified"
                  : projectDetails.remuneration || "N/A"}
              </td>

              {/* Overall Grade Column */}
              <td className="py-2 px-4 text-gray-700">
                {evaluation.overallGrade || "N/A"}
              </td>

              {/* Written On Column */}
              <td className="py-2 px-4 text-gray-700">{formattedDate}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReviewCard;
