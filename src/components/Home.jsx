import { useEffect, useState } from "react";
import axios from "axios";

import StudentProfile from "./StudentProfile";
import Statistics from "./Statistics";
import Exams from "./Exams";
import CompletedExams from "./CompletedExams";
import Support from "./Support";
import PracticeExams from "./PracticeExams";
import TestScores from "./TestScores";
import Help from "./Help";
import ProfileEditor from "./ProfileEditor"

// Shimmer components
const ShimmerText = ({ width = "100%", height = "1rem" }) => (
  <div 
    className="shimmer-bg rounded-full mb-2"
    style={{ width, height }}
  ></div>
);

const ShimmerCard = () => (
  <div className="bg-white p-4 rounded-lg shadow-sm">
    <ShimmerText width="60%" height="1.5rem" />
    <ShimmerText width="80%" />
    <ShimmerText width="90%" />
    <ShimmerText width="70%" />
    <div className="mt-4 pt-4 border-t border-gray-100">
      <ShimmerText width="40%" height="2rem" />
    </div>
  </div>
);

const ShimmerProfile = () => (
  <div className="bg-white p-4 rounded-lg shadow-sm">
    <div className="flex items-center mb-4">
      <div className="shimmer-bg rounded-full w-16 h-16 mr-4"></div>
      <div className="flex-1">
        <ShimmerText width="60%" height="1.5rem" />
        <ShimmerText width="40%" />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2">
      <ShimmerText width="80%" />
      <ShimmerText width="80%" />
      <ShimmerText width="70%" />
      <ShimmerText width="70%" />
    </div>
  </div>
);

const Home = () => {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            {profile 
              ? `Welcome back, ${profile.first_name}!` 
              : <ShimmerText width="300px" height="2rem" />
            }
          </h1>
          <p className="text-gray-600 mb-8">
            Here's your study overview for today
          </p>

          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <ShimmerProfile />
                <ShimmerCard />
                <ShimmerCard />
                <ShimmerCard />
              </div>
              <div className="space-y-6">
                <ShimmerCard />
                <ShimmerCard />
                <ShimmerCard />
                <ShimmerCard />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <StudentProfile />
                <CompletedExams />
                <Statistics />
                <Support />
              </div>
              <div className="space-y-6">
                <Exams />
                <PracticeExams />
                <TestScores />
                {/* <Help /> */}                
              </div>
            </div>
          )}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -468px 0;
          }
          100% {
            background-position: 468px 0;
          }
        }
        
        .shimmer-bg {
          animation: shimmer 1.5s infinite;
          background: linear-gradient(to right, #f0f0f0 8%, #e0e0e0 18%, #f0f0f0 33%);
          background-size: 800px 104px;
          position: relative;
        }
      `}</style>
    </div>
  );
};

export default Home;