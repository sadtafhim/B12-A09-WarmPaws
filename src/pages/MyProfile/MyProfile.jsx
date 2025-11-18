import React, { use } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

const MyProfile = () => {
  const { user, userUpdate, logOut, setUser } = use(AuthContext);
  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logout Successful");
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    if (name.length < 5) {
      toast.error("Name should be at least 5 characters long");
      return;
    }
    userUpdate({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
      })
      .catch((error) => {
        toast.error(error.message);
        setUser(user);
      });
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#fad4c0] p-6">
      <div className="w-[400px] bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-5 border border-[#FEE9E1]">
        <img
          src={user.photoURL}
          alt="user avatar"
          className="w-24 h-24 rounded-full object-cover border-4 border-[#FAD4C0] shadow-md"
        />

        <h2 className="text-2xl font-bold text-[#4C3A32]">
          {user.displayName || "User Name"}
        </h2>
        <p className="text-[#B09E99] text-sm">{user.email}</p>

        <h3 className="text-lg font-semibold text-[#4C3A32]">Update Profile</h3>

        <form
          onSubmit={handleUpdate}
          className="w-full flex flex-col gap-4 bg-[#FFF8F6] p-4 rounded-xl border border-[#FAD4C0]"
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
              id="name"
              name="name"
              defaultValue={user.displayName}
              placeholder="Enter your name"
              className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FAD4C0] bg-white text-[#4C3A32]"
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
              id="photo"
              name="photo"
              defaultValue={user.photoURL}
              placeholder="Enter photo URL"
              className="w-full p-3 border border-[#FAD4C0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FAD4C0] bg-white text-[#4C3A32]"
            />
          </div>

          <button
            type="submit"
            className="bg-[#FAD4C0] hover:bg-[#FEE9E1] text-[#4C3A32] font-bold py-3 rounded-xl transition-all duration-300"
          >
            Update Profile
          </button>
        </form>

        <button
          onClick={handleLogout}
          className="border border-[#E94F37] text-[#E94F37] hover:bg-[#FAD4C0] hover:text-[#4C3A32] font-semibold py-2 px-6 rounded-xl transition-all duration-300"
        >
          Sign Out
        </button>
      </div>

      <Toaster />
    </div>
  );
};

export default MyProfile;
