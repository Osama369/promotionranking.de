import React, { useEffect, useState } from "react";
import { useSlideContext } from "../context/SlideContext";

export default function SlideExact() {
  const { validateSlide4Ref, getDataSlide4, AllData } = useSlideContext();

  // ✅ Correct key
  const SlideData = AllData.slide4;

  // Initialize state with saved context data
  const [care, setCare] = useState(SlideData?.care || "");
  const [researchTopic, setResearchTopic] = useState(SlideData?.researchTopic || "");
  const [workingGroup, setWorkingGroup] = useState(SlideData?.workingGroup || "");
  const [dissertationGrade, setDissertationGrade] = useState(SlideData?.dissertationGrade || "");
  const [name, setName] = useState(SlideData?.name || "");
  const [gender, setGender] = useState(SlideData?.gender || "");
  const [email, setEmail] = useState(SlideData?.email || "");
  const [anonymousContact, setAnonymousContact] = useState(SlideData?.anonymousContact || false);

  const [errors, setErrors] = useState({});

  // Auto-save data to context on any change
  useEffect(() => {
    const data = {
      care,
      researchTopic,
      workingGroup,
      dissertationGrade,
      name,
      gender,
      email,
      anonymousContact,
    };
    getDataSlide4(data);
  }, [care, researchTopic, workingGroup, dissertationGrade, name, gender, email, anonymousContact]);

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    if (!care.trim()) newErrors.care = "Care field is required.";
    if (!researchTopic.trim()) newErrors.researchTopic = "Research topic is required.";
    if (!workingGroup.trim()) newErrors.workingGroup = "Working group is required.";
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!gender) newErrors.gender = "Gender is required.";
    if (!email.trim()) newErrors.email = "Email is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Attach validator to context
  useEffect(() => {
    validateSlide4Ref.current = validateForm;
  }, [care, researchTopic, workingGroup, dissertationGrade, name, gender, email, anonymousContact]);

  return (
    <div className="w-full space-y-6 max-w-screen">
      {/* Care Field */}
      <label className="block font-medium text-gray-700">
        Care:
        <textarea
          cols={10}
          value={care}
          onChange={(e) => setCare(e.target.value)}
          className="w-full p-4 rounded-[10px] h-[13rem] border border-gray-300 mt-1"
          placeholder="care"
        />
        {errors.care && <p className="text-red-500 text-sm">{errors.care}</p>}
      </label>

      {/* Research Topic Field */}
      <label className="block font-medium text-gray-700">
        Research topic:
        <textarea
          value={researchTopic}
          onChange={(e) => setResearchTopic(e.target.value)}
          className="w-full p-3 rounded-[10px] h-[13rem] border border-gray-300 mt-1"
          placeholder="research topic"
        />
        {errors.researchTopic && (
          <p className="text-red-500 text-sm">{errors.researchTopic}</p>
        )}
      </label>

      {/* Working Group Field */}
      <label className="block font-medium text-gray-700">
        Working group / Chair:
        <textarea
          value={workingGroup}
          onChange={(e) => setWorkingGroup(e.target.value)}
          className="w-full p-3 rounded-[10px] h-[13rem] border border-gray-300 mt-1"
          placeholder="working group / chair"
        />
        {errors.workingGroup && (
          <p className="text-red-500 text-sm">{errors.workingGroup}</p>
        )}
      </label>

      <p className="text-sm text-gray-700">
        ① The following information will not be displayed publicly and is for
        internal administration purposes only.
      </p>

      {/* Name & Gender */}
      <div className="flex items-center justify-between gap-16">
        <label className="font-medium text-gray-700 flex-1">
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-[10px] border border-gray-300 mt-1"
            placeholder="name"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </label>

        <label className="font-medium text-gray-700 flex-1">
          Gender:
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full p-3 rounded-[10px] border border-gray-300 mt-1"
          >
            <option value="" disabled></option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
          {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
        </label>
      </div>

      {/* Email */}
      <label className="font-medium text-gray-700 flex-1">
        Email:
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-[10px] border border-gray-300 mt-1 mb-4"
          placeholder="email"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </label>

      {/* Anonymous Contact Checkbox */}
      <label className="font-medium text-gray-700 flex items-center gap-2">
        <input
          type="checkbox"
          checked={anonymousContact}
          onChange={(e) => setAnonymousContact(e.target.checked)}
          className="w-4 h-4"
        />
        Show anonymous contact form under my report
      </label>
    </div>
  );
}
