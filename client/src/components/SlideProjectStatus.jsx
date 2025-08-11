import { useEffect, useState } from "react";
import { useSlideContext } from "../context/SlideContext";

export default function SlideProjectStatus({ setCurrentSlide }) {
  const { AllData, getDataSlideProjectStatus, resetAllData } = useSlideContext();
  const [status, setStatus] = useState(AllData.projectStatus || "");

  // Update context whenever status changes
  useEffect(() => {
    getDataSlideProjectStatus(status);
  }, [status]);

  // Handle selection (aborted resets)
  const handleSelect = (key) => {
    setStatus(key);

    if (key === "quit") {
      resetAllData();
      setCurrentSlide(0); // go back to first slide
    }
  };

  const statuses = [
    { key: "finish", label: "Finished", color: "bg-green-100 border-green-500" },
    { key: "quit", label: "Quit", color: "bg-red-100 border-red-500" },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Project Status</h3>
      <p className="text-gray-600 mb-6">Select the current status of your project.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {statuses.map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => handleSelect(key)}
            className={`p-4 rounded-lg border-2 transition ${
              status === key ? `${color} border-4` : "border-gray-300 hover:border-blue-400"
            }`}
          >
            <span className="text-lg font-medium">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
