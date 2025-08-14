import { useEffect, useState } from "react";
import { useSlideContext } from "../context/SlideContext";

export default function SlideTwo() {
  const { validateSlide2Ref, getDataSlide2, AllData } = useSlideContext();

  // ✅ FIX: Use slide2 (not projectDetails)
  const SlideData = AllData.slide2;

  // Initialize state with saved data or defaults
  const [dissertationTitle, setDissertationTitle] = useState(
    SlideData?.dissertationTitle || ""
  );
  const [researchMethodology, setResearchMethodology] = useState(
    SlideData?.researchMethodology || ""
  );
  // New fields for status and timeframe
  const [status, setStatus] = useState(SlideData?.status || "inprocess");
  const [startDate, setStartDate] = useState(SlideData?.timeframe?.startDate || "");
  const [endDate, setEndDate] = useState(SlideData?.timeframe?.endDate || "");
  const [MethodOtherSpecify, setMethodOtherSpecify] = useState(
    SlideData?.MethodOtherSpecify || ""
  );
  const [dissertationFormat, setDissertationFormat] = useState(
    SlideData?.dissertationFormat || ""
  );
  const [formOtherSpecify, setFormOtherSpecify] = useState(
    SlideData?.formOtherSpecify || ""
  );
  const [researchPublication, setResearchPublication] = useState(
    SlideData?.researchPublication || ""
  );
  const [contract, setContract] = useState(SlideData?.contract || "");
  const [workMode, setWorkMode] = useState(SlideData?.workMode || "");
  const [remuneration, setRemuneration] = useState(SlideData?.remuneration || "");
  const [remunerationAmount, setRemunerationAmount] = useState(
    SlideData?.remunerationAmount || ""
  );
  const [freeSemesters, setFreeSemesters] = useState(
    SlideData?.freeSemesters || ""
  );

  const [errors, setErrors] = useState({});

  // Persist to context whenever state changes
  useEffect(() => {
    const data = {
      dissertationTitle,
      status,
      timeframe: {
        startDate,
        endDate,
      },
      researchMethodology,
      MethodOtherSpecify,
      dissertationFormat,
      formOtherSpecify,
      researchPublication,
      contract,
      workMode,
      remuneration,
      remunerationAmount,
      freeSemesters,
    };
    getDataSlide2(data);
  }, [
    dissertationTitle,
    status,
    startDate,
    endDate,
    researchMethodology,
    MethodOtherSpecify,
    dissertationFormat,
    formOtherSpecify,
    researchPublication,
    contract,
    workMode,
    remuneration,
    remunerationAmount,
    freeSemesters,
  ]);

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!dissertationTitle.trim())
      newErrors.dissertationTitle = "Dissertation title is required.";

    // Validate status
    if (!status) newErrors.status = "Status is required.";
    if (!startDate) newErrors.startDate = "Start date is required.";
    if ((status === "finish" || status === "aborted") && !endDate)
      newErrors.endDate = "End date is required for this status.";

    if (!researchMethodology)
      newErrors.researchMethodology = "Research methodology is required.";

    if (!dissertationFormat)
      newErrors.dissertationFormat = "Dissertation format is required.";

    if (dissertationFormat === "other" && !formOtherSpecify.trim())
      newErrors.formOtherSpecify = "Please specify the dissertation format.";

    if (!researchPublication)
      newErrors.researchPublication = "Research publication status is required.";

    if (!contract) newErrors.contract = "Doctoral contract info is required.";
    if (!workMode) newErrors.workMode = "Work mode is required.";

    if (!remuneration)
      newErrors.remuneration = "Remuneration info is required.";

    if (remuneration === "yes" && !remunerationAmount.trim())
      newErrors.remunerationAmount = "Please specify the remuneration amount.";

    if (!freeSemesters)
      newErrors.freeSemesters = "Compulsory free semesters info is required.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Attach validator to context ref
  useEffect(() => {
    validateSlide2Ref.current = validateForm;
  }, [
    dissertationTitle,
    researchMethodology,
    dissertationFormat,
    formOtherSpecify,
    researchPublication,
    contract,
    workMode,
    remuneration,
    remunerationAmount,
    freeSemesters,
  ]);


  return (
    <div className="w-full space-y-6">
      {/* Dissertation Title */}
      <div>
        <label className="block mb-2 font-medium text-gray-700">
          Dissertation Title
        </label>
        <textarea
          className="w-full p-3 rounded-[10px] border border-gray-300"
          rows={3}
          placeholder="Enter the full title of the dissertation"
          value={dissertationTitle}
          onChange={(e) => setDissertationTitle(e.target.value)}
        />
        {errors.dissertationTitle && (
          <p className="text-red-500 text-sm">{errors.dissertationTitle}</p>
        )}
      </div>

      {/* Status and Timeframe */}
      <div>
        <label className="block mb-2 font-medium text-gray-700">Status</label>
        <div className="flex gap-4">
          {["inprocess", "finish", "aborted"].map((val) => (
            <label key={val} className="flex items-center gap-2">
              <input
                type="radio"
                name="status"
                value={val}
                checked={status === val}
                onChange={(e) => {
                  setStatus(e.target.value);
                  // Reset dates if status changes
                  setStartDate("");
                  setEndDate("");
                }}
              />
              <span className="capitalize">{val}</span>
            </label>
          ))}
        </div>
        {errors.status && <p className="text-red-500 text-sm">{errors.status}</p>}

        {/* Timeframe fields */}
        <div className="mt-4 flex gap-4 flex-wrap">
          <div>
            <label className="block mb-2 text-gray-700">Start Date</label>
            <input
              type="date"
              className="p-2 border rounded"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            {errors.startDate && <p className="text-red-500 text-sm">{errors.startDate}</p>}
          </div>
          {(status === "finish" || status === "aborted") && (
            <div>
              <label className="block mb-2 text-gray-700">End Date</label>
              <input
                type="date"
                className="p-2 border rounded"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              {errors.endDate && <p className="text-red-500 text-sm">{errors.endDate}</p>}
            </div>
          )}
        </div>
      </div>

      {/* Research Methodology */}
      <div>
        <label className="block mb-2 font-medium text-gray-700">
          Research Methodology
        </label>
        <div className="flex gap-4 flex-wrap">
          {["experimental", "statistical", "clinical", "other"].map((method) => (
            <label key={method} className="flex items-center gap-2">
              <input
                type="radio"
                name="research_methodology"
                value={method}
                checked={researchMethodology === method}
                onChange={(e) => setResearchMethodology(e.target.value)}
              />
              <span className="capitalize">{method}</span>
            </label>
          ))}
        </div>

        {researchMethodology === "other" && (
          <input
            type="text"
            className="w-full p-3 rounded-[10px] border border-gray-300 mt-2"
            placeholder="If other, please specify"
            value={MethodOtherSpecify}
            onChange={(e) => setMethodOtherSpecify(e.target.value)}
          />
        )}

        {errors.researchMethodology && (
          <p className="text-red-500 text-sm">{errors.researchMethodology}</p>
        )}
      </div>

      {/* Dissertation Format */}
      <div>
        <label className="block mb-2 font-medium text-gray-700">
          Dissertation Format
        </label>
        <div className="flex gap-6 mb-2 flex-wrap">
          {["paper", "cumulative", "monograph", "other"].map((type) => (
            <label key={type} className="flex items-center gap-2">
              <input
                type="radio"
                name="dissertation_format"
                value={type}
                checked={dissertationFormat === type}
                onChange={(e) => setDissertationFormat(e.target.value)}
              />
              <span className="capitalize">{type}</span>
            </label>
          ))}
        </div>
        {dissertationFormat === "other" && (
          <input
            type="text"
            className="w-full p-3 rounded-[10px] border border-gray-300"
            placeholder="If other, please specify"
            value={formOtherSpecify}
            onChange={(e) => setFormOtherSpecify(e.target.value)}
          />
        )}
        {errors.dissertationFormat && (
          <p className="text-red-500 text-sm">{errors.dissertationFormat}</p>
        )}
        {errors.formOtherSpecify && (
          <p className="text-red-500 text-sm">{errors.formOtherSpecify}</p>
        )}
      </div>

      {/* Research Publication */}
      <div>
        <label className="block mb-2 font-medium text-gray-700">
          Is there a publication based on this research?
        </label>
        <div className="flex gap-4">
          {["yes", "no", "n/a"].map((val) => (
            <label key={val} className="flex items-center gap-2">
              <input
                type="radio"
                name="research_publication"
                value={val}
                checked={researchPublication === val}
                onChange={(e) => setResearchPublication(e.target.value)}
              />
              <span className="capitalize">{val}</span>
            </label>
          ))}
        </div>
        {errors.researchPublication && (
          <p className="text-red-500 text-sm">{errors.researchPublication}</p>
        )}
      </div>

      {/* Working Conditions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Doctoral Contract
          </label>
          <div className="flex gap-4">
            {["yes", "no", "n/a"].map((val) => (
              <label key={val} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="contract"
                  value={val}
                  checked={contract === val}
                  onChange={(e) => setContract(e.target.value)}
                />
                <span className="capitalize">{val}</span>
              </label>
            ))}
          </div>
          {errors.contract && (
            <p className="text-red-500 text-sm">{errors.contract}</p>
          )}
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Work Mode
          </label>
          <div className="flex gap-4">
            {["remote", "on site", "hybrid"].map((val) => (
              <label key={val} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="work_mode"
                  value={val}
                  checked={workMode === val}
                  onChange={(e) => setWorkMode(e.target.value)}
                />
                <span className="capitalize">{val}</span>
              </label>
            ))}
          </div>
          {errors.workMode && (
            <p className="text-red-500 text-sm">{errors.workMode}</p>
          )}
        </div>
      </div>

      {/* Miscellaneous */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Remuneration */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Remuneration
          </label>
          <div className="flex gap-4">
            {["yes", "no", "n/a"].map((val) => (
              <label key={val} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="remuneration"
                  value={val}
                  checked={remuneration === val}
                  onChange={(e) => {
                    setRemuneration(e.target.value);
                    if (e.target.value !== "yes") setRemunerationAmount("");
                  }}
                />
                <span className="capitalize">{val}</span>
              </label>
            ))}
          </div>
          {errors.remuneration && (
            <p className="text-red-500 text-sm">{errors.remuneration}</p>
          )}

          {/* Input if "yes" */}
          {remuneration === "yes" && (
            <input
              type="text"
              className="w-full p-3 rounded-[10px] border border-gray-300 mt-2"
              placeholder="Enter remuneration amount"
              value={remunerationAmount}
              onChange={(e) => setRemunerationAmount(e.target.value)}
            />
          )}
          {errors.remunerationAmount && (
            <p className="text-red-500 text-sm">{errors.remunerationAmount}</p>
          )}
        </div>

        {/* Compulsory Free Semesters */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Compulsory Free Semesters
          </label>
          <div className="flex gap-4">
            {["yes", "no", "n/a"].map((val) => (
              <label key={val} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="free_semesters"
                  value={val}
                  checked={freeSemesters === val}
                  onChange={(e) => setFreeSemesters(e.target.value)}
                />
                <span className="capitalize">{val}</span>
              </label>
            ))}
          </div>
          {errors.freeSemesters && (
            <p className="text-red-500 text-sm">{errors.freeSemesters}</p>
          )}
        </div>
      </div>
    </div>
  );
}
