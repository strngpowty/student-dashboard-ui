import { useEffect, useState } from "react";
import axios from "axios";

// Skeleton loader
const Skeleton = ({ className }) => (
  <div className={`bg-gray-300 animate-pulse rounded ${className}`}></div>
);

const CompletedExams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/dashboard/exams`,
          { withCredentials: true }
        );
        setExams(res.data.filter((exam) => exam.status === "completed"));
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
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Completed Exams</h3>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : exams.length ? (
        <div className="space-y-4">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border-b"
            >
              <div>
                <h4 className="font-medium text-gray-800">{exam.exam_name}</h4>
                <p className="text-sm text-gray-600">
                  Completed: {new Date(exam.taken_at).toLocaleDateString()}
                </p>
              </div>
              <button className="mt-2 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm">
                Review
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No completed exams found.</p>
      )}
    </div>
  );
};

export default CompletedExams;
