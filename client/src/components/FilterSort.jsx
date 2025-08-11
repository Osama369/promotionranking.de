import { useEffect, useState } from "react";
import mockData from "../MockData/MockData.json"; // Ensure correct path

const FilterSort = ({ filters, countries, cities,  departments,  onFilterChange, onSortChange }) => {
  const remunerationOptions = ["yes", "no", "n/a"];
  const workModes = ["remote", "on site", "hybrid"];
  const compulsorySemesterOptions = ["yes", "no", "n/a"];

   const overallGradeOptions = [
    { label: "Best (1–2)", value: "best" },
    { label: "Good (3–4)", value: "good" },
    { label: "Worst (5–6)", value: "worst" },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Filter and sort</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* Institution / University Filter */}
        <div>
          <label
            htmlFor="university"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Institution (University)
          </label>
          <input
            id="university"
            value={filters.university}
            onChange={(e) => onFilterChange("university", e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
            placeholder="Enter university name"
          />
        </div>

        {/* Country Filter */}
        <div>
          <label
            htmlFor="country"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Country
          </label>
          <select
            id="country"
            value={filters.country}
            onChange={(e) => {
              onFilterChange("country", e.target.value);
              onFilterChange("city", ""); // Reset city when country changes
            }}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
          >
            <option value="">All</option>
            {countries.map((name, i) => (
              <option key={i} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* City Filter */}
        <div>
          <label
            htmlFor="city"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            City
          </label>
          <select
            id="city"
            value={filters.city || ""}
            onChange={(e) => onFilterChange("city", e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
            disabled={!filters.country}
          >
            <option value="">All</option>
            {cities.map((city, i) => (
              <option key={i} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Department Filter */}
       {/* Department Filter */}
<div>
  <label
    htmlFor="department"
    className="block text-sm font-medium text-gray-700 mb-1"
  >
    Department
  </label>
  <select
    id="department"
    value={filters.department}
    onChange={(e) => onFilterChange("department", e.target.value)}
    className="border border-gray-300 rounded-md px-3 py-2 w-full"
  >
    <option value="">All</option>
    {departments?.map((dept, i) => (
      <option key={i} value={dept}>
        {dept}
      </option>
    ))}
  </select>
</div>


        {/* Remuneration Filter */}
        <div>
          <label
            htmlFor="remuneration"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Remuneration
          </label>
          <select
            id="remuneration"
            value={filters.remuneration}
            onChange={(e) => onFilterChange("remuneration", e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
          >
            <option value="">All</option>
            {remunerationOptions.map((opt, i) => (
              <option key={i} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Work Mode Filter */}
        <div>
          <label
            htmlFor="workMode"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Work Mode
          </label>
          <select
            id="workMode"
            value={filters.workMode}
            onChange={(e) => onFilterChange("workMode", e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
          >
            <option value="">All</option>
            {workModes.map((mode, i) => (
              <option key={i} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        {/* Compulsory Semester Filter */}
        <div>
          <label
            htmlFor="compulsorySemester"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Compulsory Semester
          </label>
          <select
            id="compulsorySemester"
            value={filters.compulsorySemester}
            onChange={(e) =>
              onFilterChange("compulsorySemester", e.target.value)
            }
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
          >
            <option value="">All</option>
            {compulsorySemesterOptions.map((opt, i) => (
              <option key={i} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Overall Grade Filter */}
       {/* Overall Grade Filter */}
{/* Overall Grade */}
        <div>
          <label htmlFor="overallGrade" className="block text-sm font-medium text-gray-700 mb-1">
            Overall Grade
          </label>
          <select
            id="overallGrade"
            value={filters.overallGrade}
            onChange={(e) => onFilterChange("overallGrade", e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
          >
            <option value="">All</option>
            {overallGradeOptions.map((opt, i) => (
              <option key={i} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>


        {/* Testimonial Date Filter */}
        <div>
          <label
            htmlFor="testimonialDate"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Testimonial Date
          </label>
          <input
            type="date"
            id="testimonialDate"
            value={filters.testimonialDate}
            onChange={(e) => onFilterChange("testimonialDate", e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterSort;

