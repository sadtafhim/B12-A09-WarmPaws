import React from "react";
import { Link } from "react-router";
import { FaStar } from "react-icons/fa6";

const BestChoiceCard = ({ dt }) => {
  const { image, serviceName, rating, price, serviceId } = dt;

  return (
    <div className="mx-auto my-20 bg-[#E0FEFF] h-[350px] w-[350px] rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
      <img
        src={image}
        alt={serviceName}
        className="w-24 h-24 object-cover rounded-full mb-4"
      />
      <h2 className="text-xl font-bold text-gray-800 mb-2">{serviceName}</h2>
      <p className=" font-semibold mb-2 flex items-center gap-2">
        Rating: {rating}
        <FaStar className="text-yellow-400" />
      </p>
      <p className="text-gray-700 font-medium mb-4">Price: ${price}</p>
      <Link
        to={`/productdetail/${serviceId}`}
        className="bg-[#4C3A32] text-white px-4 py-2 rounded hover:bg-[#3a2b27]"
      >
        View Details
      </Link>
    </div>
  );
};
export default BestChoiceCard;
