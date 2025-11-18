import React, { use, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { logIn, googleLoginHandle, passwordReset } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const emailRef = useRef();

  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    logIn(email, password)
      .then(() => {
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const googleLogin = () => {
    googleLoginHandle().then(() => {
      navigate(from, { replace: true });
    });
  };

  const forgetPassword = () => {
    const email = emailRef.current.value;
    passwordReset(email)
      .then(() => {
        toast.error("Reset Mail Send");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#fad4c0]">
      <div className="w-[400px] bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-[#4C3A32]">Welcome Back!</h1>
        <p className="text-[#B09E99] text-sm text-center">
          Login to continue your warm and loving pet journey
        </p>

        <form
          onSubmit={handleLogin}
          className="w-full flex flex-col gap-4 mt-4"
        >
          <div>
            <label
              htmlFor="email"
              className="block text-[#4C3A32] font-semibold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              ref={emailRef}
              placeholder="Enter your email"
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
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FAD4C0]"
                required
              />
              <button
                type="button"
                onClick={() => {
                  setShowPassword(!showPassword);
                }}
                className="absolute top-4 right-3"
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#FAD4C0] hover:bg-[#FEE9E1] text-[#4C3A32] font-bold py-3 rounded-xl transition-all duration-300"
          >
            Login
          </button>
          <button
            onClick={() => {
              forgetPassword();
            }}
            className="hover:cursor-pointer text-blue-400 underline w-full text-left mt-2"
          >
            {" "}
            Forgot Password?
          </button>
        </form>
        <button
          onClick={() => {
            googleLogin();
          }}
          className="w-full flex items-center justify-center gap-2 border border-[#4C3A32] text-[#4C3A32] bg-[#FFF8F6] hover:bg-[#FAD4C0] font-semibold py-2.5 rounded-xl transition-all duration-300 shadow-sm"
        >
          <FcGoogle className="text-xl" />
          <span>Log In with Google</span>
        </button>

        <p className="text-sm text-[#B09E99]">
          Don't have an account?{" "}
          <Link
            to="/auth/register"
            className="text-[#4C3A32] font-semibold hover:underline cursor-pointer"
          >
            Sign up
          </Link>
        </p>
      </div>
      <Toaster />
    </div>
  );
};

export default Login;
