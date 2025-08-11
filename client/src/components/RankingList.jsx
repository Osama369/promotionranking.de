import { useNavigate } from "react-router-dom";

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const RankingList = ({ items }) => {
  const navigate = useNavigate();

  // Sort by Overall Grade ascending (1 = best)
  const sortedItems = items
    ?.filter((item) => item?.evaluation?.overallGrade) // ignore missing grades
    .sort(
      (a, b) =>
        parseFloat(a.evaluation.overallGrade) -
        parseFloat(b.evaluation.overallGrade)
    );

  return (
    <div className="space-y-4">
      {sortedItems?.map((item, index) => {
        const { universityDetails, projectDetails, evaluation, createdAt } =
          item;

        return (
          <div
            key={item._id}
            onClick={() => navigate(`/testimonial/${item._id}`)}
            className="bg-white rounded-lg shadow-md p-4 border border-gray-200 flex justify-between items-center cursor-pointer hover:shadow-lg transition-shadow"
          >
            {/* Rank Number */}
            <div className="text-xl font-bold text-gray-800 w-10 text-center">
              {index + 1}
            </div>

            {/* Main Info: Dissertation Title + Department */}
            <div className="flex-1 px-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {projectDetails?.dissertationTitle || "Untitled Dissertation"}
              </h3>
              <p className="text-sm text-gray-600">
                Department: {universityDetails?.department || "N/A"}
              </p>
            </div>

            {/* Grade & Date */}
            <div className="text-right">
              <p className="text-lg font-medium text-gray-700">
                Grade: {evaluation?.overallGrade || "N/A"}
              </p>
              <p className="text-sm text-gray-500">
                Written on: {createdAt ? formatDate(createdAt) : "N/A"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RankingList;
