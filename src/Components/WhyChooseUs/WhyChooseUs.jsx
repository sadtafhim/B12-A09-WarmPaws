import React from "react";
import {
  FaPaw,
  FaHandHoldingHeart,
  FaStoreAlt,
  FaDollarSign,
  FaUsers,
} from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <div>
      <div className="w-full h-24 bg-[#FAD4C0] flex items-center justify-center shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4C3A32] text-center">
          Why Choose Us
        </h1>
      </div>
      <section className=" py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#B09E99] max-w-2xl mx-auto mb-10">
            We're more than just a pet service — we’re your trusted companions
            in making sure every furry friend feels loved, safe, and cared for.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-[#FEE9E1] border border-[#FAD4C0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <FaHandHoldingHeart className="text-[#4C3A32] text-3xl shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-[#4C3A32] mb-1">
                  Caring & Trained Staff
                </h3>
                <p className="text-[#B09E99]">
                  Our experienced team ensures your pets are treated with love
                  and gentle hands every step of the way.
                </p>
              </div>
            </div>

            <div className="bg-[#FEE9E1] border border-[#FAD4C0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <FaStoreAlt className="text-[#4C3A32] text-3xl shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-[#4C3A32] mb-1">
                  Trusted Brands
                </h3>
                <p className="text-[#B09E99]">
                  We only use high-quality, vet-approved products that keep your
                  pets healthy and happy.
                </p>
              </div>
            </div>

            <div className="bg-[#FEE9E1] border border-[#FAD4C0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <FaDollarSign className="text-[#4C3A32] text-3xl shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-[#4C3A32] mb-1">
                  Affordable & Transparent
                </h3>
                <p className="text-[#B09E99]">
                  Quality care doesn’t have to break the bank — we keep pricing
                  fair and service transparent.
                </p>
              </div>
            </div>

            <div className="bg-[#FEE9E1] border border-[#FAD4C0] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <FaUsers className="text-[#4C3A32] text-3xl shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-[#4C3A32] mb-1">
                  Community & Compassion
                </h3>
                <p className="text-[#B09E99]">
                  We believe in adopting, rescuing, and spreading kindness —
                  because every pet deserves a loving home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyChooseUs;
