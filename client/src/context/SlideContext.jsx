import React, { createContext, useContext, useRef, useState } from "react";

const SlideContext = createContext();

export function SlideProvider({ children }) {
  // Unified AllData object
  const [AllData, setAllData] = useState({
    slide1: null,
    slide2: null,
    slide3: null,
    slide4: null,
    projectStatus: "", // moved inside AllData
  });

  // Reset all data (e.g., on "Aborted")
  const resetAllData = () => {
    setAllData({
      slide1: null,
      slide2: null,
      slide3: null,
      slide4: null,
      projectStatus: "",
    });
  };

  // Validation refs
  const validateSlide1Ref = useRef(null);
  const validateSlide2Ref = useRef(null);
  const validateSlide3Ref = useRef(null);
  const validateSlide4Ref = useRef(null);

  // Functions to update each slide
  const getDataSlide1 = (data) => setAllData((prev) => ({ ...prev, slide1: data }));
  const getDataSlide2 = (data) => setAllData((prev) => ({ ...prev, slide2: data }));
  const getDataSlide3 = (data) => setAllData((prev) => ({ ...prev, slide3: data }));
  const getDataSlide4 = (data) => setAllData((prev) => ({ ...prev, slide4: data }));

  // Update project status
  const getDataSlideProjectStatus = (status) =>
    setAllData((prev) => ({ ...prev, projectStatus: status }));

  return (
    <SlideContext.Provider
      value={{
        AllData,
        setAllData, // in case you need full replace
        validateSlide1Ref,
        validateSlide2Ref,
        validateSlide3Ref,
        validateSlide4Ref,
        getDataSlide1,
        getDataSlide2,
        getDataSlide3,
        getDataSlide4,
        getDataSlideProjectStatus,
        resetAllData,
      }}
    >
      {children}
    </SlideContext.Provider>
  );
}

export function useSlideContext() {
  return useContext(SlideContext);
}
