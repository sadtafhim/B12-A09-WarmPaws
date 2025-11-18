import React from "react";

const Tips = () => {
  return (
    <div className="bg-white">
      <div className="w-full h-24 bg-[#FAD4C0] flex items-center justify-center shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4C3A32] text-center">
          Tips to Keep Your Best Friend Happy!
        </h1>
      </div>

      <div className="flex flex-col md:flex-row justify-around items-center gap-10 mt-16 w-11/12 mx-auto pb-20">
        <div className="w-[320px] h-[340px] bg-[#C0FDFB] rounded-2xl flex flex-col justify-center items-center gap-5 shadow-md hover:shadow-lg transition">
          <h1 className="text-[#64B6AC] font-bold text-2xl">1</h1>
          <h4 className="w-[250px] font-bold text-center text-[#4C3A32] text-2xl">
            Keep Them Warm
          </h4>
          <p className="w-[250px] text-center text-[#4C3A32] text-sm">
            Make sure your pet has cozy blankets and a warm sleeping area away
            from cold drafts — they feel the chill just like we do.
          </p>
        </div>

        <div className="w-[320px] h-[340px] bg-[#FEE9E1] rounded-2xl flex flex-col justify-center items-center gap-5 shadow-md hover:shadow-lg transition">
          <h1 className="text-[#B09E99] font-bold text-2xl">2</h1>
          <h4 className="w-[250px] font-bold text-center text-[#4C3A32] text-2xl">
            Provide Nutritious Meals
          </h4>
          <p className="w-[250px] text-center text-[#4C3A32] text-sm">
            Feed your pet well-balanced, hearty meals to help them maintain
            energy and body heat during colder days.
          </p>
        </div>

        <div className="w-[320px] h-[340px] bg-[#64B6AC] rounded-2xl flex flex-col justify-center items-center gap-5 shadow-md hover:shadow-lg transition">
          <h1 className="text-[#C0FDFB] font-bold text-2xl">3</h1>
          <h4 className="w-[250px] font-bold text-center text-white text-2xl">
            Protect Their Paws
          </h4>
          <p className="w-[250px] text-center text-white text-sm">
            Snow, ice, and salt can hurt your pet’s paws — wipe them after walks
            and consider using pet-safe paw balm for extra protection.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Tips;
