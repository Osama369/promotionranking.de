import { useEffect, useState } from "react";
import RankingList from "../components/RankingList";

const RankingPage = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [availableDept, setAvailableDept] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch departments
  useEffect(() => {
    const getDepts = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}api/dept/Departments`
        );
        const results = await response.json();
        setAvailableDept(results.Data || []);
      } catch (err) {
        console.log("Department fetch error:", err);
      }
    };
    getDepts();
  }, []);

  // Fetch testimonials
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
      const approved = result.data.filter((item) => item.approved === true);
      setData(approved);
      setFilteredData(approved);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter by department
  const handleFilterChange = (e) => {
    const value = e.target.value;
    setDepartmentFilter(value);

    if (!value) {
      setFilteredData(data);
      return;
    }

    const filtered = data.filter((item) => {
      const deptName =
        typeof item.universityDetails.department === "object"
          ? item.universityDetails.department?.Name
          : item.universityDetails.department;

      return deptName === value;
    });

    setFilteredData(filtered);
  };

  // Sort by grade
  const sortedData = filteredData.sort((a, b) => {
    const gradeA = parseFloat(a.evaluation?.overallGrade) || 6;
    const gradeB = parseFloat(b.evaluation?.overallGrade) || 6;
    return gradeA - gradeB;
  });

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Ranking</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Testimonials
        </h2>

        {/* Department Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Filter by Department
          </label>
          <select
            value={departmentFilter}
            onChange={handleFilterChange}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
          >
            <option value="">All Departments</option>
            {availableDept.map((dept) => (
              <option key={dept._id} value={dept.Name}>
                {dept.Name}
              </option>
            ))}
          </select>
        </div>

        {/* Results */}
        {loading ? (
          <p className="text-gray-500">Loading rankings...</p>
        ) : error ? (
          <p className="text-red-500">Error: {error.message}</p>
        ) : sortedData.length === 0 ? (
          <p>No testimonials available.</p>
        ) : (
          <RankingList items={sortedData} />
        )}
      </div>
    </div>
  );
};

export default RankingPage;
