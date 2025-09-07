import { useEffect, useState } from "react";
import axios from "axios";

// Simple shimmer/skeleton component
const Skeleton = ({ className }) => (
  <div className={`bg-gray-300 animate-pulse rounded ${className}`}></div>
);

const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/dashboard/profile`,
          { withCredentials: true }
        );
        setProfile(res.data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    // Shimmer skeleton UI while loading
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row items-center md:items-start">
          <Skeleton className="w-24 h-24 rounded-full mb-4 md:mb-0 md:mr-6" />
          <div className="flex-1 space-y-2 w-full text-center md:text-left">
            <Skeleton className="h-6 w-32 rounded" />
            <Skeleton className="h-4 w-48 rounded" />
            <Skeleton className="h-4 w-32 rounded" />
            <Skeleton className="h-8 w-24 rounded mt-2" />
          </div>
        </div>
      </div>
    );
  }

  if (!profile) return <p className="text-red-500">Failed to load profile</p>;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex flex-col md:flex-row items-center md:items-start">
        <div className="w-24 h-24 rounded-full overflow-hidden mb-4 md:mb-0 md:mr-6">
          <img
            src={profile.photo_url}
            alt={`${profile.first_name} ${profile.last_name}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-gray-800">
            {profile.first_name} {profile.last_name}
          </h2>
          <p className="text-gray-600 mt-1">
            {profile.email} | {profile.phone}
          </p>
          <p className="text-gray-600 mt-1">
            {profile.city}, {profile.state} | {profile.country}
          </p>
          <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
