import { useEffect, useState } from "react";
import axios from "axios";

// Skeleton loader
const Skeleton = ({ className }) => (
  <div className={`bg-gray-300 animate-pulse rounded ${className}`}></div>
);

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/dashboard/exams`,
          { withCredentials: true }
        );
        setExams(res.data);
      } catch (err) {
        console.error("Failed to fetch exams:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Current Exams</h3>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : exams.length ? (
        <div className="space-y-3">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
            >
              <span className="text-gray-700">{exam.exam_name}</span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  exam.status === "current"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {exam.status === "current" ? "Active" : "Completed"}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p>No exams found.</p>
      )}
    </div>
  );
};

export default Exams;
