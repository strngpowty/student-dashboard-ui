import { useEffect, useState } from "react";
import axios from "axios";

// Simple shimmer/skeleton component
const Skeleton = ({ className }) => (
  <div className={`bg-gray-300 animate-pulse rounded ${className}`}></div>
);

const ProfileEditor = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    city: "",
    state: "",
    country: "",
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [updatingPhoto, setUpdatingPhoto] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/dashboard/profile`,
          { withCredentials: true }
        );
        setProfile(res.data);
        setFormData({
          first_name: res.data.first_name,
          last_name: res.data.last_name,
          phone: res.data.phone,
          city: res.data.city,
          state: res.data.state,
          country: res.data.country,
        });
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/dashboard/profile`,
        formData,
        { withCredentials: true }
      );
      setProfile(res.data);
      setEditing(false);
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  const handlePhotoUpload = async () => {
    if (!photoFile) return;
    setUpdatingPhoto(true);
    const data = new FormData();
    data.append("photo", photoFile);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/dashboard/profile/photo`,
        data,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setProfile(res.data);
      setPhotoFile(null);
    } catch (err) {
      console.error("Failed to upload photo:", err);
    } finally {
      setUpdatingPhoto(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg">
          <div className="flex flex-col items-center">
            <Skeleton className="w-28 h-28 rounded-full mb-4" />
            <Skeleton className="h-6 w-36 rounded mb-2" />
            <Skeleton className="h-4 w-52 rounded mb-2" />
            <Skeleton className="h-4 w-40 rounded mb-2" />
            <Skeleton className="h-8 w-28 rounded mt-2" />
          </div>
        </div>
      </div>
    );
  }

  if (!profile)
    return (
      <p className="text-red-500 text-center mt-10">Failed to load profile</p>
    );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-auto">
            <div className="flex flex-col items-center text-center">
              {/* Profile Image */}
              <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-blue-500 mb-4">
                <img
                  src={
                    profile.photo_url ||
                    "https://res.cloudinary.com/dwfok9izt/image/upload/v1757205870/profile_gqppcp.svg"
                  }
                  alt={`${profile.first_name} ${profile.last_name}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {editing ? (
                // Edit Form
                <div className="space-y-3 w-full">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="first_name"
                      value={formData.first_name}
                      onChange={handleChange}
                      placeholder="First Name"
                      className="border px-3 py-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                      type="text"
                      name="last_name"
                      value={formData.last_name}
                      onChange={handleChange}
                      placeholder="Last Name"
                      className="border px-3 py-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    className="border px-3 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="border px-3 py-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="State"
                      className="border px-3 py-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Country"
                    className="border px-3 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <div className="flex gap-2 mt-2 justify-center">
                    <button
                      onClick={handleSave}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // View Mode
                <>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {profile.first_name} {profile.last_name}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    {profile.email} | {profile.phone}
                  </p>
                  <p className="text-gray-600 mt-1">
                    {profile.city}, {profile.state} | {profile.country}
                  </p>
                  <div className="flex gap-2 mt-4 justify-center">
                    <button
                      onClick={() => setEditing(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
                    >
                      Edit Profile
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEditor;
