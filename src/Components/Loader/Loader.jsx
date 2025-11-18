import React from "react";
import { ClipLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="flex justify-center">
      <ClipLoader
        size={150}
        aria-label="Loading Spinner"
        data-testid="loader"
        className="text-blue"
      />
    </div>
  );
};

export default Loader;
