import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReviewCard from "../components/Reviewcard";
import FilterSort from "../components/FilterSort";
import countryCityData from "../MockData/MockData.json";



// Fetch department list



const ReviewsPage = () => {
  const [data, setData] = useState(null);
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    university: "",
    country: "",
    city: "",
    department: "",
    remuneration: "",
    workMode: "",
    compulsorySemester: "",
    overallGrade: "",
    testimonialDate: "",
  });

  

  const [sortOption, setSortOption] = useState("projectStartDesc");
const [availableDept, setAvailableDept] = useState([]);
  // **Get all countries safely**
  const countries = countryCityData?.countries?.map((c) => c.name) || [];

  // **Get cities of selected country**
  const cities = filters.country
    ? countryCityData.countries
        .find((c) => c.name === filters.country)
        ?.cities.map((city) => city.name) || []
    : [];

    useEffect(() => {
  const getDepts = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}api/dept/Departments`);
      const results = await response.json();
     setAvailableDept((results.Data || []).map(dept => dept.Name));


    } catch (err) {
      console.log("Err:", err);
    }
  };

  getDepts();
}, []);
  // Fetch data
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}api/Testimonials/get`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await res.json();
      const filteredData =
        role === "admin"
          ? result.data
          : result.data.filter((d) => d.approved === true);

      setData(filteredData);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "country" ? { city: "" } : {}), // Reset city if country changes
    }));
  };

  const handleSortChange = (value) => {
    setSortOption(value);
  };

  const filteredAndSortedData = data
    ? data
        .filter((review) => {
          const { universityDetails, projectDetails, evaluation, createdAt } =
            review;

          const matchesUniversity = filters.university
            ? universityDetails.selectedUniversity
                ?.toLowerCase()
                .includes(filters.university.toLowerCase())
            : true;

          const matchesCountry = filters.country
            ? universityDetails.selectedCountry === filters.country
            : true;

          const matchesCity = filters.city
            ? universityDetails.selectedCity === filters.city
            : true;

          const matchesDepartment = filters.department
            ? universityDetails.department
                ?.toLowerCase()
                .includes(filters.department.toLowerCase())
            : true;

          const matchesRemuneration = filters.remuneration
            ? projectDetails.remuneration === filters.remuneration
            : true;

          const matchesWorkMode = filters.workMode
            ? projectDetails.workMode === filters.workMode
            : true;

          const matchesCompulsorySemester = filters.compulsorySemester
            ? projectDetails.freeSemesters === filters.compulsorySemester
            : true;

          let matchesOverallGrade = true;
          if (filters.overallGrade) {
            const grade = parseFloat(evaluation.overallGrade);
            if (filters.overallGrade === "best") {
              matchesOverallGrade = grade >= 1 && grade <= 2;
            } else if (filters.overallGrade === "good") {
              matchesOverallGrade = grade >= 3 && grade <= 4;
            } else if (filters.overallGrade === "worst") {
              matchesOverallGrade = grade >= 5 && grade <= 6;
            }
          }

          const matchesTestimonialDate = filters.testimonialDate
            ? new Date(createdAt).toLocaleDateString("en-CA") ===
              filters.testimonialDate
            : true;

          return (
            matchesUniversity &&
            matchesCountry &&
            matchesCity &&
            matchesDepartment &&
            matchesRemuneration &&
            matchesWorkMode &&
            matchesCompulsorySemester &&
            matchesOverallGrade &&
            matchesTestimonialDate
          );
        })
        .sort((a, b) => {
          if (sortOption === "projectStartDesc") {
            return new Date(b.projectStart) - new Date(a.projectStart);
          } else if (sortOption === "projectStartAsc") {
            return new Date(a.projectStart) - new Date(b.projectStart);
          }
          return 0;
        })
    : null;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">All reviews</h1>

        <FilterSort
          filters={filters}
          countries={countries}
          cities={cities}
          departments={availableDept} // ✅ Pass it here
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
        />

        <div className="space-y-4">
          {loading ? (
            <p className="text-gray-500">Loading reviews...</p>
          ) : error ? (
            <p className="text-red-500">Error: {error.message}</p>
          ) : filteredAndSortedData === null ||
            filteredAndSortedData.length === 0 ? (
            <p>No available reviews.</p>
          ) : (
            filteredAndSortedData.map((review) => (
              <ReviewCard key={review._id} review={review} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
