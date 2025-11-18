import React from "react";
import BestChoiceCard from "../BestChoiceCard/BestChoiceCard";
import sorter from "../../utilities/sorter";

const BestChoices = ({ data }) => {
  const newData = sorter(data);
  return (
    <div>
      <div className="w-full h-24 bg-[#FAD4C0] flex items-center justify-center shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4C3A32] text-center">
          Top Rated Services
        </h1>
      </div>
      <div className="w-11/12 text-center mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {newData.map((dt) => (
          <BestChoiceCard dt={dt}></BestChoiceCard>
        ))}
      </div>
    </div>
  );
};

export default BestChoices;
