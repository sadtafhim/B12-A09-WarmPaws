import React from "react";
import { useLoaderData } from "react-router";
import BestChoiceCard from "../../Components/BestChoiceCard/BestChoiceCard";

const Services = () => {
  const data = useLoaderData();

  return (
    <div>
      <div className="w-full h-24 bg-[#FAD4C0] flex items-center justify-center shadow-sm my-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4C3A32] text-center">
          All Our Services
        </h1>
      </div>
      <div>
        <div className="w-11/12 text-center mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {data.map((dt) => (
            <BestChoiceCard dt={dt}></BestChoiceCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
