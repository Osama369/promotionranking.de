import { useNavigate } from "react-router-dom";
import { useSlideContext } from "../context/SlideContext";

export default function SlideThankYou() {
  const nav = useNavigate();
  const { AllData } = useSlideContext();

  async function addDissertation() {
    // Prepare slides array in correct order
    const slidesArray = [
      AllData.slide1,
      AllData.slide2,
      AllData.slide3,
      AllData.slide4,
    ];

    // Validate: Must be 4 valid objects
    if (!slidesArray.every((slide) => slide && typeof slide === "object")) {
      alert("Please complete all slides before submitting.");
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}api/Testimonials/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(slidesArray), // send array only
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add dissertation");

      // Redirect after success
      nav("/ThankYou");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  return (
    <div className="w-full bg-transparent text-center py-12 space-y-6">
      <p className="text-gray-700 text-lg max-w-xl mx-auto">
        Your review has been registered. We urge you to check your provided information by clicking
        "See your review" before submitting.
      </p>

      <div className="flex justify-center items-center gap-3">
        <button
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-[10px] hover:bg-blue-700 transition"
          onClick={() => {
            nav("/Evaluation", { state: { formData: AllData } });
          }}
        >
          See Your Review
        </button>

        <button
          onClick={addDissertation}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-[10px] hover:bg-blue-700 transition"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}
