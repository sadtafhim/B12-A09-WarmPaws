import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

const Register = () => {
  const { createUser, setUser, userUpdate } = use(AuthContext);
  const navigate = useNavigate();
  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;

    if (name.length < 5) {
      toast.error("Name should be at least 5 characters long");
      return;
    }

    if (password.length < 6) {
      toast.error("Password should be at least 6 characters long");
      return;
    } else if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter");
      return;
    }

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        userUpdate({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
          })
          .catch((error) => {
            toast.error(error.message);
            setUser(user);
          });
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#fad4c0]">
      <div className="w-[420px] bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-[#4C3A32]">Create an Account</h1>
        <p className="text-[#B09E99] text-sm text-center">
          Join our warm community and give your pets the love they deserve 🐾
        </p>

        <form
          onSubmit={handleRegister}
          className="w-full flex flex-col gap-4 mt-4"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-[#4C3A32] font-semibold mb-2"
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Enter your full name"
              className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FAD4C0]"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-[#4C3A32] font-semibold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FAD4C0]"
              required
            />
          </div>

          <div>
            <label
              htmlFor="photo"
              className="block text-[#4C3A32] font-semibold mb-2"
            >
              Photo URL
            </label>
            <input
              type="text"
              name="photo"
              id="photo"
              placeholder="Enter your photo URL"
              className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FAD4C0]"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[#4C3A32] font-semibold mb-2"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FAD4C0]"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-[#FAD4C0] hover:bg-[#FEE9E1] text-[#4C3A32] font-bold py-3 rounded-xl transition-all duration-300"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-[#B09E99]">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-[#4C3A32] font-semibold hover:underline cursor-pointer"
          >
            Login
          </Link>
        </p>
      </div>
      <Toaster />
    </div>
  );
};

export default Register;
