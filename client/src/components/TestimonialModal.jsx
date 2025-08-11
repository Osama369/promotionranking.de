const TestimonialModal = ({ isOpen, onClose, review }) => {
  if (!isOpen || !review) return null;

  const { universityDetails, projectDetails, evaluation, feedback, createdAt } = review;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center  bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Testimonial Details
        </h2>

        {/* University Section */} 
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            1. University Details
          </h3>
          <p><strong>Country:</strong> {universityDetails?.selectedCountry || "N/A"}</p>
          <p><strong>City:</strong> {universityDetails?.selectedCity || "N/A"}</p>
          <p><strong>University:</strong> {universityDetails?.selectedUniversity || "N/A"}</p>
          <p><strong>Department:</strong> {universityDetails?.department || "N/A"}</p>
          <p><strong>Specialization:</strong> {universityDetails?.speciality || "N/A"}</p>
          <p><strong>Working Group / Chair:</strong> {universityDetails?.workingGroup || "N/A"}</p>
        </div>

        {/* Project Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            2. Project Details
          </h3>
          <p><strong>Title:</strong> {projectDetails?.dissertationTitle || "N/A"}</p>
          <p><strong>Status:</strong> {projectDetails?.status || "N/A"}</p>
          <p><strong>Start Date:</strong> {projectDetails?.timeframe?.startDate ? new Date(projectDetails.timeframe.startDate).toLocaleDateString() : "N/A"}</p>
          <p><strong>End Date:</strong> {projectDetails?.timeframe?.endDate ? new Date(projectDetails.timeframe.endDate).toLocaleDateString() : "N/A"}</p>
          <p><strong>Research Methodology:</strong> 
            {projectDetails?.researchMethodology === "other"
              ? projectDetails?.MethodOtherSpecify
              : projectDetails?.researchMethodology || "N/A"}
          </p>
          <p><strong>Form:</strong> 
            {projectDetails?.dissertationFormat === "other"
              ? projectDetails?.formOtherSpecify
              : projectDetails?.dissertationFormat || "N/A"}
          </p>
          <p><strong>Publications:</strong> {projectDetails?.researchPublication || "No"}</p>
          <p><strong>Doctoral Contract:</strong> {projectDetails?.contract || "No"}</p>
          <p><strong>Remuneration:</strong> 
            {projectDetails?.remuneration === "yes"
              ? `${projectDetails?.remuneration} (${projectDetails?.remunerationAmount || "Amount not specified"})`
              : projectDetails?.remuneration || "No"}
          </p>
          <p><strong>Work Mode:</strong> {projectDetails?.workMode || "No"}</p>
          <p><strong>Compulsory Free Semesters:</strong> {projectDetails?.freeSemesters || "No"}</p>
        </div>

        {/* Evaluation Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            3. Evaluation
          </h3>
          <p><strong>Communication / Availability:</strong> {evaluation?.communication || "-"}</p>
          <p><strong>Working Group / Team:</strong> {evaluation?.workingGroup || "-"}</p>
          <p><strong>Structure / Planning / Implementation:</strong> {evaluation?.structurePlanning || "-"}</p>
          <p><strong>Scope of Work:</strong> {evaluation?.scopeOfWork || "-"}</p>
          <p><strong>Overall Grade:</strong> {evaluation?.overallGrade || "-"}</p>
        </div>

        {/* Feedback Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            4. Feedback
          </h3>
          <p><strong>Care:</strong> {feedback?.care || "No comments"}</p>
          <p><strong>Research Topic:</strong> {feedback?.researchTopic || "No comments"}</p>
          <p><strong>Working Group / Chair:</strong> {feedback?.workingGroup || "No comments"}</p>

          {/* User Info (only if anonymousContact is true) */}
          {feedback?.anonymousContact && (
            <>
              <p><strong>Name:</strong> {feedback?.name || "-"}</p>
              <p><strong>Email:</strong> {feedback?.email || "-"}</p>
            </>
          )}
        </div>

        {/* Date */}
        <div className="text-sm text-gray-500 mt-4">
          Written on: {formatDate(createdAt)}
        </div>
      </div>
    </div>
  );
};

export default TestimonialModal;
