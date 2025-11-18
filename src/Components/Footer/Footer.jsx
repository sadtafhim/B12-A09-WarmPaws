import React from "react";
import logo from "../../assets/logo.png";
import {
  FaYoutube,
  FaFacebook,
  FaInstagram,
  FaAddressBook,
} from "react-icons/fa";
import { IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#FEE9E1] text-[#403f3f] py-12 px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Logo + Info */}
        <aside>
          <img
            className="w-28 mx-auto md:mx-0 mb-4"
            src={logo}
            alt="WarmPaws logo"
          />
          <h2 className="text-2xl font-bold text-[#64B6AC]">
            WarmPaws Petcare
          </h2>
          <p className="text-sm text-[#706f6f]">
            For your Pets, Always, since 1999
          </p>
        </aside>

        {/* Social Links */}
        <nav>
          <h6 className="text-lg font-semibold text-[#64B6AC] mb-3">
            Follow Us
          </h6>
          <div className="flex justify-center md:justify-start gap-5">
            <Link
              to="https://www.youtube.com"
              target="_blank"
              className="hover:text-[#FAD4C0] transition"
            >
              <FaYoutube size={28} />
            </Link>
            <Link
              to="https://www.instagram.com"
              target="_blank"
              className="hover:text-[#FAD4C0] transition"
            >
              <FaInstagram size={28} />
            </Link>
            <Link
              to="https://www.facebook.com"
              target="_blank"
              className="hover:text-[#FAD4C0] transition"
            >
              <FaFacebook size={28} />
            </Link>
          </div>
        </nav>

        {/* Contact Info */}
        <nav>
          <h6 className="text-lg font-semibold text-[#64B6AC] mb-3">
            Contact Us
          </h6>
          <ul className="space-y-2 text-sm text-[#403f3f]">
            <li className="flex justify-center md:justify-start items-center gap-2">
              <FaAddressBook />
              <span>123 Pet Care Street, Animal City, AC 12345</span>
            </li>
            <li className="flex justify-center md:justify-start items-center gap-2">
              <IoMdCall />
              <span>(555) 123-PAWS</span>
            </li>
            <li className="flex justify-center md:justify-start items-center gap-2">
              <MdAlternateEmail />
              <span>info@warmpawspetcare.com</span>
            </li>
          </ul>
        </nav>
      </div>

      {/* Divider + Copyright */}
      <div className="border-t border-[#B09E99]/30 mt-10 pt-6 text-center text-sm text-[#706f6f]">
        © {new Date().getFullYear()} WarmPaws Petcare. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
