import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loader from "../Loader/Loader";
import toast, { Toaster } from "react-hot-toast";
import { FaStar } from "react-icons/fa6";

const ProductDetail = () => {
  const { serviceId } = useParams();
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [newData, setNewData] = useState([]);

  useEffect(() => {
    setLoading(true);
    const loadData = fetch("/serviceinfo.json")
      .then((res) => res.json())
      .then((dt) => {
        setData(dt);
        const newDt = dt.find((dat) => dat.serviceId === parseInt(serviceId));
        setNewData(newDt);
      })
      .catch((error) => alert(error))
      .finally(() => setLoading(false));
  }, []);

  const bookingFunc = (e) => {
    e.preventDefault();
    setName("");
    setEmail("");
    toast.success("Booking Complete");
  };

  return (
    <div className="my-20">
      {loading & (newData.length === 0) ? (
        <Loader />
      ) : (
        <div className="min-h-screen bg-[#FFF9F7] py-16 px-6 md:px-20">
          {/* Main Section */}
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center bg-[#FFEDE3] p-8 rounded-2xl shadow-md">
            <img
              src={newData.image}
              alt={newData.serviceName}
              className="w-full h-[400px] object-contain rounded-xl"
            />
            <div className="text-[#4C3A32] space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold">
                {newData.serviceName}
              </h1>
              <p className="text-[#6B5B54] leading-relaxed">
                {newData.description}
              </p>

              <div className="space-y-2 pt-4">
                <p>
                  <span className="font-semibold">Price:</span> ${newData.price}
                </p>
                <p className="flex gap-2 items-center">
                  <span className="font-semibold">Rating:</span>{" "}
                  {newData.rating}
                  <FaStar className="text-yellow-400" />
                </p>
                <p>
                  <span className="font-semibold">Available Slots:</span>{" "}
                  {newData.slotsAvailable}
                </p>
                <p>
                  <span className="font-semibold">Category:</span>{" "}
                  {newData.category}
                </p>
                <p>
                  <span className="font-semibold">Provided by:</span>{" "}
                  {newData.providerName}
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  <a
                    href={`mailto:${newData.providerEmail}`}
                    className="text-[#B09E99] hover:underline"
                  >
                    {newData.providerEmail}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="max-w-3xl mx-auto mt-12 bg-[#FFF1EB] p-8 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold text-[#4C3A32] mb-6">
              Book Consultation
            </h2>
            <form onSubmit={bookingFunc} className="space-y-4">
              <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
                placeholder="Your Name"
                className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:ring-2 focus:ring-[#FAD4C0] outline-none"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:ring-2 focus:ring-[#FAD4C0] outline-none"
                required
              />
              <button
                type="submit"
                className="w-full bg-[#4C3A32] text-white py-3 rounded-xl hover:bg-[#3a2b27] transition-all duration-300 font-semibold"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      )}
      <Toaster />
    </div>
  );
};

export default ProductDetail;
